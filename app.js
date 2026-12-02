document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const officeNav = primaryNavigation?.querySelector(".office-nav");
const officeNavToggle = officeNav?.querySelector("summary");
const mobileNavigation = window.matchMedia("(max-width: 820px)");
const currentYear = document.querySelector("#current-year");
const siteHeader = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-to-top");
const pageNavLinks = Array.from(document.querySelectorAll(".primary-nav a[href^='#']"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (menuToggle && primaryNavigation) {
  function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.querySelector(".sr-only").textContent = open ? "Close navigation" : "Open navigation";
    primaryNavigation.classList.toggle("is-open", open);
    if (!open && officeNav) officeNav.open = false;
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  primaryNavigation.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    if (mobileNavigation.matches) {
      setMenuOpen(false);
    } else if (officeNav?.contains(link)) {
      officeNav.open = false;
    }
  });

  document.addEventListener("click", (event) => {
    if (officeNav?.open && !officeNav.contains(event.target)) officeNav.open = false;
  });

  officeNav?.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !officeNav.contains(event.relatedTarget)) officeNav.open = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;

    const menuIsOpen = menuToggle.getAttribute("aria-expanded") === "true";
    if (officeNav?.open && (!mobileNavigation.matches || menuIsOpen)) {
      officeNav.open = false;
      officeNavToggle?.focus();
    } else if (menuIsOpen && mobileNavigation.matches) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const projectFilters = document.querySelector("[data-project-filters]");

if (projectFilters) {
  const filterButtons = projectFilters.querySelectorAll("button[data-filter]");
  const projectList = document.querySelector("#project-list");
  const projectCards = projectList.querySelectorAll("[data-project-stage]");
  const resultCount = document.querySelector("#project-results");
  let filterAnimation;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;

      const stage = button.dataset.filter;
      let count = 0;

      filterButtons.forEach((filter) => {
        filter.setAttribute("aria-pressed", String(filter === button));
      });

      projectCards.forEach((card) => {
        const matches = stage === "all" || card.dataset.projectStage === stage;
        card.hidden = !matches;
        if (matches) {
          card.classList.add("is-revealed");
          count += 1;
        }
      });

      resultCount.textContent = `Showing ${count} of ${projectCards.length} sample projects`;

      filterAnimation?.cancel();
      if (!reduceMotion.matches && typeof projectList.animate === "function") {
        filterAnimation = projectList.animate(
          [{ opacity: 0.9 }, { opacity: 1 }],
          { duration: 200, easing: "ease-out" },
        );
      }
    });
  });

  projectFilters.hidden = false;
}

const projectImageViewer = document.querySelector("#project-image-viewer");

if (typeof projectImageViewer?.showModal === "function") {
  const viewerTitle = projectImageViewer.querySelector("#project-image-title");
  const viewerImage = new Image();
  let viewerOpener;
  let viewerThumbnail;

  projectImageViewer.querySelector(".project-image-viewer__stage").append(viewerImage);

  viewerImage.addEventListener("error", () => {
    if (viewerThumbnail && viewerImage.src !== viewerThumbnail) viewerImage.src = viewerThumbnail;
  });

  document.querySelectorAll(".project-card__image-link").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const thumbnail = link.querySelector("img");
      viewerOpener = link;
      viewerThumbnail = thumbnail.currentSrc || thumbnail.src;
      viewerTitle.textContent = link.closest(".project-card").querySelector("h3").textContent;
      viewerImage.alt = thumbnail.alt;
      viewerImage.src = link.href;
      projectImageViewer.showModal();
      document.documentElement.classList.add("project-image-viewer-open");
    });
  });

  projectImageViewer.addEventListener("close", () => {
    document.documentElement.classList.remove("project-image-viewer-open");
    viewerOpener?.focus({ preventScroll: true });
  });
}

let scrollUpdatePending = false;
function updateScrollChrome() {
  if (scrollUpdatePending) return;
  scrollUpdatePending = true;
  window.requestAnimationFrame(() => {
    const scrollPosition = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle("is-compact", scrollPosition > 56);
    if (backToTop) backToTop.hidden = scrollPosition < 560;
    scrollUpdatePending = false;
  });
}

window.addEventListener("scroll", updateScrollChrome, { passive: true });
updateScrollChrome();

const navSections = pageNavLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (navSections.length && "IntersectionObserver" in window) {
  const visibleSections = new Map();
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => visibleSections.set(entry.target, entry));
    const activeSection = Array.from(visibleSections.entries())
      .filter(([, entry]) => entry.isIntersecting)
      .sort(([, first], [, second]) => second.intersectionRatio - first.intersectionRatio)[0]?.[0];

    pageNavLinks.forEach((link) => {
      if (activeSection && link.hash === `#${activeSection.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }, { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.1, 0.25, 0.5] });

  navSections.forEach((section) => navObserver.observe(section));
}

const revealTargets = document.querySelectorAll(
  ".quick-links li, .service-feature, .service-list > a, .notice-section__intro, .notice-empty, .office-grid li, .transparency-list, .visit-panel, .feedback-section__inner, .accessibility-section__inner, .project-card, .project-records",
);

if (!reduceMotion.matches && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

  revealTargets.forEach((target) => {
    target.classList.add("scroll-reveal");
    revealObserver.observe(target);
  });
}
