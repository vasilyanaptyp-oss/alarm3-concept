const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const backgroundRegions = [
  document.querySelector("main"),
  document.querySelector("footer"),
  document.querySelector(".mobile-actions"),
].filter(Boolean);
let menuCloseTimer;

function openMenu() {
  if (!menuToggle || !mobileMenu) return;
  clearTimeout(menuCloseTimer);
  mobileMenu.hidden = false;
  mobileMenu.inert = false;
  backgroundRegions.forEach((region) => {
    region.inert = true;
  });
  requestAnimationFrame(() => {
    mobileMenu.classList.add("is-open");
    window.setTimeout(() => mobileMenu.querySelector("a")?.focus(), 0);
  });
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Aizvērt izvēlni");
  document.body.classList.add("menu-open");
}

function closeMenu({ restoreFocus = true } = {}) {
  if (!menuToggle || !mobileMenu || mobileMenu.hidden) return;
  mobileMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Atvērt izvēlni");
  document.body.classList.remove("menu-open");
  mobileMenu.inert = true;
  backgroundRegions.forEach((region) => {
    region.inert = false;
  });
  clearTimeout(menuCloseTimer);
  menuCloseTimer = window.setTimeout(() => {
    if (menuToggle.getAttribute("aria-expanded") === "false") {
      mobileMenu.hidden = true;
    }
  }, 230);
  if (restoreFocus) menuToggle.focus();
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) closeMenu();
  else openMenu();
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu({ restoreFocus: false }));
});

document.addEventListener("keydown", (event) => {
  const menuIsOpen = menuToggle?.getAttribute("aria-expanded") === "true";
  if (event.key === "Escape" && menuIsOpen) {
    closeMenu();
  }
  if (event.key === "Tab" && menuIsOpen && mobileMenu) {
    const focusable = [menuToggle, ...mobileMenu.querySelectorAll("a")].filter(Boolean);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

const tabs = [...document.querySelectorAll("[data-tab]")];
const panels = [...document.querySelectorAll("[data-panel]")];

function activateTab(tab) {
  const target = tab.dataset.tab;
  tabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });
  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== target;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === index) return;
    event.preventDefault();
    activateTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});

const demoForm = document.querySelector("[data-demo-form]");
const formStatus = document.querySelector("[data-form-status]");

demoForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!demoForm.checkValidity()) {
    demoForm.reportValidity();
    return;
  }
  if (formStatus) {
    formStatus.hidden = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    formStatus.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }
});

const infoDialog = document.querySelector("[data-dialog]");
const dialogOpen = document.querySelector("[data-dialog-open]");
const dialogClose = document.querySelector("[data-dialog-close]");

dialogOpen?.addEventListener("click", () => infoDialog?.showModal());
dialogClose?.addEventListener("click", () => infoDialog?.close());
infoDialog?.addEventListener("click", (event) => {
  if (event.target === infoDialog) infoDialog.close();
});
