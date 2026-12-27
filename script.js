const list = document.getElementById("extensions");
const filters = document.getElementById("filters");
const template = document.getElementById("card-template");
const emptyMessage = document.getElementById("empty");
const statusMessage = document.getElementById("status");
const listTitle = document.getElementById("list-title");
const themeButton = document.getElementById("theme-button");

const EMPTY_TEXT = {
  all: "You have no extensions left.",
  active: "No active extensions.",
  inactive: "No inactive extensions.",
};

let currentFilter = "all";

/* ---------- Extension cards ---------- */

function createCard({ logo, name, description, isActive }) {
  const card = template.content.firstElementChild.cloneNode(true);
  const toggle = card.querySelector(".toggle");
  const removeButton = card.querySelector(".remove-button");

  card.querySelector(".card__logo").src = logo;
  card.querySelector(".card__name").textContent = name;
  card.querySelector(".card__description").textContent = description;
  toggle.checked = isActive;

  // Twelve buttons that all say "Remove" need the name for screen reader users
  toggle.setAttribute("aria-label", name);
  removeButton.setAttribute("aria-label", `Remove ${name}`);

  toggle.addEventListener("change", () => {
    const neighbour = findNeighbour(card);
    applyFilter();

    // With a filter on, switching an extension can make its card disappear
    if (card.hidden) {
      moveFocus(neighbour, ".toggle");
      announce(`${name} is now ${toggle.checked ? "active" : "inactive"}`);
    }
  });

  removeButton.addEventListener("click", () => {
    const neighbour = findNeighbour(card);
    card.remove();
    applyFilter();
    moveFocus(neighbour, ".remove-button");
    announce(`${name} removed`);
  });

  return card;
}

function matchesFilter(card) {
  if (currentFilter === "all") return true;
  const isActive = card.querySelector(".toggle").checked;
  return isActive === (currentFilter === "active");
}

function applyFilter() {
  const cards = [...list.children];
  cards.forEach((card) => {
    card.hidden = !matchesFilter(card);
  });

  const nothingToShow = cards.every((card) => card.hidden);
  emptyMessage.hidden = !nothingToShow;
  emptyMessage.textContent = EMPTY_TEXT[cards.length ? currentFilter : "all"];
}

/* ---------- Keyboard and screen reader help ---------- */

// The next visible card, or the previous one when this is the last
function findNeighbour(card) {
  const visible = [...list.children].filter((item) => !item.hidden);
  const index = visible.indexOf(card);
  return visible[index + 1] ?? visible[index - 1];
}

// Without this, keyboard users would be sent back to the top of the page
function moveFocus(card, selector) {
  const target = card ? card.querySelector(selector) : listTitle;
  target.focus();
}

function announce(message) {
  statusMessage.textContent = message;
}

/* ---------- Filters ---------- */

filters.addEventListener("click", (event) => {
  const clicked = event.target.closest("[data-filter]");
  if (!clicked) return;

  currentFilter = clicked.dataset.filter;
  filters.querySelectorAll("[data-filter]").forEach((button) => {
    button.setAttribute("aria-pressed", button === clicked);
  });
  applyFilter();
});

/* ---------- Theme ---------- */

function labelThemeButton() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  themeButton.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
}

themeButton.addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  labelThemeButton();

  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // The theme still changes, it just isn't remembered
  }
});

/* ---------- Start ---------- */

list.append(...extensions.map(createCard));
applyFilter();
labelThemeButton();
