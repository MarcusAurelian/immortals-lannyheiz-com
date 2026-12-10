import { media, variants } from "./common.js?v=3";
import { sampleMenus } from "./menu-data.js?v=4";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const courses = [
  { key: "breakfast", label: "Breakfast" },
  { key: "am", label: "AM snack" },
  { key: "lunch", label: "Lunch" },
  { key: "pm", label: "PM snack" },
  { key: "dinner", label: "Dinner" },
  { key: "drink", label: "Hydration" },
];
const featured = { protein: { week: 1, day: 1 }, mixed: { week: 0, day: 0 } };

// Kcal supplied photographs for these particular dishes.
const photos = {
  "Eggs and Toast with Sauteed Veggies": "eggs-toast.webp",
  "Strawberry, Blueberry and Orange": "fresh-fruit.webp",
  "Roasted Pumpkin Dip with Carrot Sticks": "pumpkin-dip.webp",
  "Chicken Quinoa Salad with Pistachios": "chicken-quinoa.webp",
  "Carrot, Coriander and Chicken Soup": "carrot-soup.webp",
  "Matcha Cookie": "matcha-cookie.webp",
  "Spiced Tilapia with Avo Cucumber Salsa": "tilapia.webp",
  "Mix Berry Chia Pudding": "berry-chia.webp",
};
const dayCards = document.querySelector("#day-cards");
const mobile = document.querySelector("#week-mobile");
const weekSelect = document.querySelector("#menu-week");
const dialog = document.querySelector("#dish-dialog");
const detail = document.querySelector("#dish-detail");
const number = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 1 });
const dateLabel = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
let activeVariant;
let weekIndex;
let dayIndex;

function shortDate(start, offset) {
  const date = new Date(start + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + offset);
  return dateLabel.format(date);
}
function weekLabel(week) {
  return shortDate(week.start, 0) + " to " + shortDate(week.start, 6);
}
function escapeText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function dishName(name) {
  return escapeText(name.replace(/^Hydration - /, ""));
}
function nutritionMarkup(n) {
  return `<b>${number.format(n.kcal)} kcal</b><span>${n.protein} g protein</span><span>${n.carbs} g carbs</span><span>${n.fat} g fat</span>`;
}
function coordinates(week, day, course, dish) {
  return `data-week="${week}" data-day="${day}" data-row="${course}" data-dish="${dish}"`;
}
function courseButtons(week, day, course) {
  return sampleMenus[activeVariant][week].days[day].courses[course]
    .map(
      (name, index) =>
        `<button type="button" ${coordinates(week, day, course, index)}>${dishName(name)}</button>`,
    )
    .join("");
}

function renderFeaturedDay() {
  const { week, day } = featured[activeVariant];
  const sample = sampleMenus[activeVariant][week];
  const { courses: menu, nutrition } = sample.days[day];
  document.querySelector("#day-label").textContent =
    variants[activeVariant].name + " · " + weekdays[day] + ", " + shortDate(sample.start, day);
  dayCards.dataset.variant = activeVariant;
  if (activeVariant === "protein") {
    // Both lunch dishes are pictured in Kcal’s original product page.
    const cards = [
      [0, 0],
      [1, 1],
      [2, 1],
      [2, 0],
      [3, 0],
      [4, 0],
    ];
    dayCards.innerHTML = cards
      .map(([row, item]) => {
        const name = menu[row][item];
        const paired = row === 1 ? menu[row][0] : row === 4 ? menu[row][1] : "";
        return `<button type="button" class="dish-card" ${coordinates(week, day, row, item)}>
        <span class="dish-image ${courses[row].key}"><img src="${media}${photos[name]}" alt="" loading="lazy"></span>
        <span class="dish-copy"><small>${courses[row].label}</small><strong>${dishName(name)}</strong>
        ${paired ? `<span class="card-extra">With ${dishName(paired)}</span>` : ""}<i aria-hidden="true">↗</i></span></button>`;
      })
      .join("");
  } else {
    const lunch = menu[2][0];
    dayCards.innerHTML = `<button class="featured-dish-photo" type="button" ${coordinates(week, day, 2, 0)}>
      <img src="${media}quinoa-plate.webp" alt="" loading="lazy">
      <span>${dishName(lunch)} <i aria-hidden="true">↗</i></span></button>
      <div class="featured-day-list">${courses
        .slice(0, 5)
        .map(
          (course, index) =>
            `<div><b>${course.label}</b><div>${courseButtons(week, day, index)}</div></div>`,
        )
        .join("")}</div>`;
  }
  document.querySelector("#day-nutrition").innerHTML =
    `<span>Full day</span>${nutritionMarkup(nutrition)}<span class="day-drink">${dishName(menu[5][0])} hydration</span>`;
}

function renderMobile() {
  const week = sampleMenus[activeVariant][weekIndex];
  const day = week.days[dayIndex];
  const heading = `<h3>${weekdays[dayIndex]}, ${shortDate(week.start, dayIndex)}</h3>`;
  mobile.innerHTML = `<div class="day-picker" role="group" aria-label="Select a sample day">${weekdays
    .map(
      (name, i) =>
        `<button type="button" aria-label="${name}" aria-pressed="${i === dayIndex}" data-week-day="${i}">${name.slice(0, 3)}</button>`,
    )
    .join("")}</div><div class="mobile-day"><header>${heading}</header>${
    day
      ? courses
          .map(
            (course, i) =>
              `<div class="mobile-course"><span class="course-tag ${course.key}">${course.label}</span><div>${courseButtons(weekIndex, dayIndex, i)}</div></div>`,
          )
          .join("") + `<div class="mobile-day-total">${nutritionMarkup(day.nutrition)}</div>`
      : '<p class="no-delivery">No delivery</p>'
  }</div>`;
}
function renderWeek() {
  const week = sampleMenus[activeVariant][weekIndex];
  const bodyRows = courses
    .map((course, row) => {
      const cells = week.days
        .map((day, index) => {
          if (day) return `<td>${courseButtons(weekIndex, index, row)}</td>`;
          return row === 0
            ? `<td class="no-delivery" rowspan="${courses.length + 1}">No delivery</td>`
            : "";
        })
        .join("");
      return `<tr class="${course.key}"><th scope="row">${course.label}</th>${cells}</tr>`;
    })
    .join("");
  document.querySelector("#week-desktop").innerHTML =
    `<table class="week-table"><caption class="sr">${escapeText(variants[activeVariant].name)} · ${weekLabel(week)}</caption>
    <thead><tr><th scope="col">Meal</th>${weekdays.map((d) => `<th scope="col"><abbr title="${d}">${d.slice(0, 3)}</abbr></th>`).join("")}</tr></thead>
    <tbody>${bodyRows}<tr class="day-totals"><th scope="row">Day total</th>${week.days
      .map((day) => (day ? `<td>${nutritionMarkup(day.nutrition)}</td>` : ""))
      .join("")}</tr></tbody></table>`;
  renderMobile();
}

function openDish(button) {
  const { week, day, row, dish } = button.dataset;
  const sample = sampleMenus[activeVariant][week];
  const menu = sample.days[day];
  const dishes = menu.courses[row];
  const name = dishes[dish];
  const photo = photos[name];
  const related = dishes
    .map((other, i) =>
      i === Number(dish)
        ? ""
        : `<button class="text-link" type="button" ${coordinates(week, day, row, i)}>${dishName(other)}</button>`,
    )
    .join("");
  detail.innerHTML = `${photo ? `<div class="dialog-media food"><img src="${media}${photo}" alt="${dishName(name)}"></div>` : ""}
    <div class="dialog-copy"><p class="eyebrow">${weekdays[day]}, ${shortDate(sample.start, Number(day))} · ${courses[row].label}</p>
    <h2 id="dish-title">${dishName(name)}</h2>
    ${related ? `<div class="also"><span>Also in this meal slot</span>${related}</div>` : ""}
    <div class="detail-fact"><h3>Nutrition for the full day</h3><div class="dish-day-total">${nutritionMarkup(menu.nutrition)}</div></div>
    <div class="detail-fact"><h3>Ingredients and allergens</h3><p>Ask Kcal for the ingredient and allergen information for this dish when you customise your plan.</p></div></div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".dialog-close").focus({ preventScroll: true });
}
function handleDishClick(event) {
  const button = event.target.closest("button[data-dish]");
  if (button) openDish(button);
}

export function showSample(variant) {
  if (activeVariant === variant) return;
  activeVariant = variant;
  weekIndex = featured[variant].week;
  dayIndex = featured[variant].day;
  document
    .querySelectorAll("[data-sample]")
    .forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.sample === variant)));
  weekSelect.innerHTML = sampleMenus[variant]
    .map((week, i) => `<option value="${i}">${weekLabel(week)}</option>`)
    .join("");
  weekSelect.value = String(weekIndex);
  renderFeaturedDay();
  renderWeek();
}
export function initMenu(variant) {
  document.querySelector(".sample-filters").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-sample]");
    if (button) showSample(button.dataset.sample);
  });
  weekSelect.addEventListener("change", () => {
    weekIndex = Number(weekSelect.value);
    renderWeek();
  });
  mobile.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-week-day]");
    if (!button) return;
    dayIndex = Number(button.dataset.weekDay);
    renderMobile();
    mobile.querySelector(`[data-week-day="${dayIndex}"]`).focus({ preventScroll: true });
  });
  document.querySelector(".week-section").addEventListener("click", handleDishClick);
  dayCards.addEventListener("click", handleDishClick);
  detail.addEventListener("click", handleDishClick);
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  showSample(variant);
}
