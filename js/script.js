// ===================================
// Dropdown Component Functionality
// ===================================
function initDropdown(wrapperId) {
  const wrapper = document.getElementById(wrapperId);
  if (!wrapper) return;

  const toggle = wrapper.querySelector(".dropdown__toggle");
  const dropdown = wrapper.querySelector(".dropdown");
  const items = dropdown.querySelectorAll(".dropdown__item");

  // Toggle dropdown
  toggle.addEventListener("click", function (event) {
    event.stopPropagation();
    wrapper.classList.toggle("is-open");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function (event) {
    if (!wrapper.contains(event.target)) {
      wrapper.classList.remove("is-open");
    }
  });

  // Handle item clicks
  items.forEach(function (item) {
    item.addEventListener("click", function (event) {
      event.stopPropagation();

      const action = this.getAttribute("data-action");
      const sectionId = this.getAttribute("data-section");

      if (action === "close" || sectionId) {
        wrapper.classList.remove("is-open");
      }

      if (sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
}

// ===================================
// Tab Menu Component Functionality
// ===================================
function initTabMenu(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const buttons = Array.from(
    section.querySelectorAll(".tab-menu__button")
  );
  const panels = Array.from(section.querySelectorAll(".tab-panel"));

  function activateTab(tabId) {
    // دکمه‌ها
    buttons.forEach((btn) => {
      const isActive = btn.getAttribute("data-tab") === tabId;
      btn.classList.toggle("tab-menu__button--active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    // پنل‌ها
    panels.forEach((panel) => {
      const isActive = panel.getAttribute("data-tab") === tabId;
      panel.classList.toggle("tab-panel--active", isActive);
    });
  }

  // کلیک روی تب‌ها
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");
      activateTab(tabId);
    });
  });

  // حالت اولیه: تب اول
  if (buttons[0]) {
    const firstTabId = buttons[0].getAttribute("data-tab");
    activateTab(firstTabId);
  }
}

// ===================================
// Init on DOM ready
// ===================================
document.addEventListener("DOMContentLoaded", function () {
  initDropdown("taskDropdown");
  initTabMenu("tab-menu-section");
});
