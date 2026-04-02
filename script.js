const topbar = document.querySelector(".topbar");
const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle && topbar) {
  menuToggle.addEventListener("click", () => {
    const isOpen = topbar.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-tabs]").forEach((tabGroup) => {
  const tabs = tabGroup.querySelectorAll(".tab");
  const panels = tabGroup.querySelectorAll(".tab-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-tab-target");

      tabs.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });

      panels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.classList.toggle("is-active", isMatch);
        panel.hidden = !isMatch;
      });

      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
    });
  });
});

window.addEventListener("message", (event) => {
  if (typeof event.data !== "object" || event.data === null) {
    return;
  }

  if (event.data["datawrapper-height"]) {
    const heightData = event.data["datawrapper-height"];

    Object.keys(heightData).forEach((chartId) => {
      const iframe = document.querySelector(`iframe[src*="${chartId}"]`);
      if (iframe) {
        iframe.style.height = `${heightData[chartId]}px`;
      }
    });
  }
});
