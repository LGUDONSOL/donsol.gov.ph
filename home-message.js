(() => {
  const dialog = document.querySelector("#home-message");
  const reopenButton = document.querySelector("#home-message-reopen");
  const noticeList = document.querySelector("#current-notices");
  const emptyNotice = document.querySelector("#current-notices-empty");
  const welcomeMessage = document.querySelector("[data-welcome-message]");
  const noticeData = document.querySelector("#public-announcements");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const storagePrefix = "donsol-home-message:";
  const dateFormat = new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  function textElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function announcementTime(date) {
    const time = textElement("time", `${dateFormat.format(date)} PHT`);
    time.dateTime = new Date(date).toISOString();
    return time;
  }

  function readCurrentNotices() {
    const notices = JSON.parse(noticeData.textContent);
    if (!Array.isArray(notices)) throw new TypeError("Expected a list of announcements.");

    const now = Date.now();
    const hasText = (notice, fields) => fields.every((field) => typeof notice[field] === "string" && notice[field].trim());
    const isoWithOffset = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/;
    let nextChange = Infinity;

    const published = notices.flatMap((notice) => {
      if (!notice || !hasText(notice, ["id", "title", "summary"])) return [];
      if (notice.status !== "published" || !hasText(notice, ["issuer", "publishAt", "expiresAt"])) return [];
      if (!isoWithOffset.test(notice.publishAt) || !isoWithOffset.test(notice.expiresAt)) return [];

      const start = Date.parse(notice.publishAt);
      const end = Date.parse(notice.expiresAt);
      if (!(start < end) || end <= now) return [];
      nextChange = Math.min(nextChange, start > now ? start : end);
      if (start > now) return [];

      return [{ ...notice, start, end, urgent: notice.priority === "urgent" }];
    }).sort((first, second) => Number(second.urgent) - Number(first.urgent) || second.start - first.start);

    return { notices: published, nextChange };
  }

  function noticeLabel(notice) {
    return notice.urgent ? "Urgent advisory" : "Public announcement";
  }

  function publicNoticeId(index) {
    return `public-notice-${index + 1}`;
  }

  function noticeDetails(notice) {
    const details = document.createElement("div");
    const metadata = textElement("p", `${notice.issuer} · Posted `, "public-notice__meta");
    metadata.append(announcementTime(notice.start), " · In effect until ", announcementTime(notice.end));
    details.append(metadata, textElement("p", notice.summary, "public-notice__summary"));
    return details;
  }

  function renderNotices(notices) {
    noticeList.replaceChildren();
    emptyNotice.hidden = notices.length > 0;
    notices.forEach((notice, index) => {
      const article = document.createElement("article");
      article.className = "public-notice";
      article.id = publicNoticeId(index);
      article.tabIndex = -1;
      if (notice.urgent) article.append(textElement("p", noticeLabel(notice), "section-kicker"));
      article.append(textElement("h3", notice.title), noticeDetails(notice));
      noticeList.append(article);
    });
  }

  function setupAnnouncementStrip() {
    const strip = document.querySelector("#home-announcement-strip");
    const greeting = strip.dataset.seasonalGreeting?.trim();
    const label = document.querySelector("#home-announcement-label");
    const readable = document.querySelector("#home-announcement-readable");
    const lanes = strip.querySelectorAll(".home-announcement__lane");
    const link = document.querySelector("#home-announcement-link");
    const linkLabel = link.firstChild;
    const pause = document.querySelector("#home-announcement-pause");
    let paused = reducedMotion.matches;
    let canScroll = false;

    function updateScrollOffset() {
      document.documentElement.style.setProperty("--home-ticker-height", `${strip.getBoundingClientRect().height}px`);
    }

    function updatePlayback() {
      strip.classList.toggle("is-scrolling", canScroll && !paused);
      pause.hidden = !canScroll;
      pause.textContent = paused ? "Play" : "Pause";
      pause.setAttribute("aria-label", paused ? "Play scrolling updates" : "Pause scrolling updates");
      updateScrollOffset();
    }

    pause.addEventListener("click", () => {
      paused = !paused;
      updatePlayback();
    });
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) paused = true;
      updatePlayback();
    });
    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(updateScrollOffset);
      observer.observe(strip);
    }

    return (notices) => {
      const urgent = notices[0]?.urgent ? notices[0] : null;
      const headlines = urgent ? [urgent.title] : notices.map((notice) => notice.title);
      if (!urgent && greeting) headlines.push(greeting);

      strip.hidden = headlines.length === 0;
      strip.classList.toggle("home-announcement--urgent", Boolean(urgent));
      label.textContent = urgent ? "Urgent advisory" : notices.length ? "Municipal updates" : "Holiday greeting";
      readable.textContent = headlines.join(" • ");
      link.hidden = notices.length === 0;
      link.href = urgent ? `#${publicNoticeId(0)}` : "#notices";
      linkLabel.nodeValue = urgent ? "View advisory " : "View notices ";
      canScroll = !urgent && headlines.length > 0;

      const repeatedHeadlines = document.createDocumentFragment();
      if (canScroll) {
        const repeats = Math.max(1, Math.ceil(3 / headlines.length));
        for (let repeat = 0; repeat < repeats; repeat += 1) {
          headlines.forEach((headline) => repeatedHeadlines.append(textElement("span", headline)));
        }
      }
      lanes.forEach((lane) => lane.replaceChildren(repeatedHeadlines.cloneNode(true)));
      updatePlayback();
    };
  }

  function wasShown(key) {
    try {
      return sessionStorage.getItem(storagePrefix + key) === "shown";
    } catch {
      return false;
    }
  }

  function rememberShown(key) {
    try {
      sessionStorage.setItem(storagePrefix + key, "shown");
    } catch {
      // Storage may be unavailable in a private or restricted browser.
    }
  }

  const updateAnnouncementStrip = setupAnnouncementStrip();
  let noticeRefreshTimer;

  function refreshNotices() {
    window.clearTimeout(noticeRefreshTimer);
    try {
      const { notices, nextChange } = readCurrentNotices();
      renderNotices(notices);
      updateAnnouncementStrip(notices);
      if (reopenButton) updateReopenButton(notices[0]);
      if (Number.isFinite(nextChange)) {
        noticeRefreshTimer = window.setTimeout(refreshNotices, Math.min(2147483647, Math.max(0, nextChange - Date.now())));
      }
      return notices;
    } catch {
      updateAnnouncementStrip([]);
      emptyNotice.hidden = true;
      noticeList.textContent = "The announcement list is temporarily unavailable.";
      return null;
    }
  }

  const notices = refreshNotices();
  if (!notices || typeof dialog?.showModal !== "function" || !reopenButton) return;

  function messageKey(notice) {
    return notice ? `notice:${notice.id}:${notice.publishAt}` : "welcome-holiday-v1";
  }

  function updateReopenButton(notice) {
    reopenButton.textContent = notice ? "Announcement" : "Mayor’s message";
  }

  const startFadeAt = 24;
  const hideButtonAt = 300;
  let visibilityFrame = null;

  function updateReopenVisibility() {
    const scroll = window.scrollY;
    const faded = scroll >= hideButtonAt;
    const progress = Math.min(1, Math.max(0, (scroll - startFadeAt) / (hideButtonAt - startFadeAt)));
    const opacity = reducedMotion.matches ? Number(!faded) : 1 - progress;
    reopenButton.style.setProperty("--home-message-opacity", opacity.toString());
    reopenButton.disabled = faded && document.activeElement !== reopenButton;
  }

  function scheduleReopenVisibility() {
    if (visibilityFrame !== null) return;
    visibilityFrame = window.requestAnimationFrame(() => {
      visibilityFrame = null;
      updateReopenVisibility();
    });
  }

  const title = document.querySelector("#home-message-title");
  const kicker = document.querySelector("#home-message-kicker");
  const body = document.querySelector("#home-message-body");
  const noticeHeading = document.querySelector("#notices-title");
  let returnFocus;

  function openMessage(notice, opener) {
    if (dialog.open) return;
    returnFocus = opener === document.body ? document.querySelector("#hero-title") : opener;
    dialog.classList.toggle("home-message--urgent", Boolean(notice?.urgent));
    body.replaceChildren();

    if (notice) {
      kicker.textContent = noticeLabel(notice);
      title.textContent = notice.title;

      const noticeLink = textElement("a", "View public announcements", "button button--outline");
      noticeLink.href = "#notices";
      noticeLink.addEventListener("click", () => {
        returnFocus = noticeHeading;
        dialog.close();
      });
      body.append(noticeDetails(notice), noticeLink);
    } else {
      kicker.textContent = "Municipality of Donsol";
      title.textContent = "A holiday message from Mayor Chuck";
      const welcome = welcomeMessage.cloneNode(true);
      welcome.querySelector("img").loading = "eager";
      body.append(welcome);
    }

    dialog.showModal();
    dialog.scrollTop = 0;
    document.documentElement.classList.add("home-message-open");
    rememberShown(messageKey(notice));
  }

  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("home-message-open");
    returnFocus?.focus({ preventScroll: true });
  });

  reopenButton.addEventListener("click", () => {
    const currentNotices = refreshNotices();
    if (!currentNotices) return;

    openMessage(currentNotices[0], reopenButton);
  });

  const firstNotice = notices[0];
  updateReopenVisibility();
  window.addEventListener("scroll", scheduleReopenVisibility, { passive: true });
  reopenButton.addEventListener("blur", scheduleReopenVisibility);
  reducedMotion.addEventListener("change", scheduleReopenVisibility);
  reopenButton.hidden = false;
  if (!wasShown(messageKey(firstNotice))) openMessage(firstNotice, document.activeElement);
})();
