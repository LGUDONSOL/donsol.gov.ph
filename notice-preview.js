const exampleTabs = document.querySelector("[data-notice-tabs]");

if (exampleTabs) {
  const tabs = [...exampleTabs.querySelectorAll("button")];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  function selectExample(activeTab) {
    tabs.forEach((tab, index) => {
      const selected = tab === activeTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
      panels[index].tabIndex = selected ? 0 : -1;
    });
  }

  exampleTabs.setAttribute("role", "tablist");
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", () => selectExample(tab));
    tab.addEventListener("keydown", (event) => {
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      const nextTab = tabs[destinations[event.key]];
      selectExample(nextTab);
      nextTab.focus();
    });
  });
  selectExample(tabs[0]);
  exampleTabs.hidden = false;
}

const preview = document.querySelector("[data-document-preview]");

if (preview) {
  const lastPage = Number(preview.dataset.pageCount);
  const controls = [...preview.querySelectorAll("[data-page-step]")];
  const status = preview.querySelector("[data-page-status]");
  const image = preview.querySelector("img");
  const coverAlt = image.alt;
  let page = 1;

  function updateControls() {
    controls[0].setAttribute("aria-disabled", String(page === 1));
    controls[1].setAttribute("aria-disabled", String(page === lastPage));
  }

  controls.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      page += Number(button.dataset.pageStep);
      image.src = `./assets/smv-preview/page-${page}.webp`;
      image.alt = page === 1 ? coverAlt : `Scanned page ${page} of the proposed schedule of market values`;
      status.textContent = `Page ${page} of ${lastPage}`;
      updateControls();
    });
    button.hidden = false;
  });
  updateControls();
}
