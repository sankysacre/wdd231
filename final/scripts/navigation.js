export function initNavigation() {
  const toggleBtn = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const yearEl = document.querySelector("#copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const modifiedEl = document.querySelector("#last-modified");
  if (modifiedEl) {
    modifiedEl.textContent = document.lastModified;
  }
}

initNavigation();