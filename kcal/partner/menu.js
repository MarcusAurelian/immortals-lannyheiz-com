import { media } from "./common.js?v=2";
import { days, dailyNutrition, menuRows, tuesdayCards } from "./menu-data.js";

const dayCards = document.querySelector("#day-cards");
const dialog = document.querySelector("#dish-dialog");
const detail = document.querySelector("#dish-detail");
const dayView = document.querySelector("#week-mobile");
let selectedDay = 1;
const dayTotal = (day) =>
  dailyNutrition[day][0].toLocaleString("en-AE") + " kcal · " + dailyNutrition[day][1] + " g protein";

function rowEntry(row, day) {
  const name = menuRows[row].dishes[day];
  if (!name) return '<span class="unlisted">Unlisted</span>';
  return (
    '<button type="button" data-row="' +
    row +
    '" data-day="' +
    day +
    '">' +
    name.replaceAll("; ", " · ") +
    "</button>"
  );
}
function renderMobileDay() {
  dayView.innerHTML = `<div class="day-picker" role="group" aria-label="Select a sample day">${days.map((day, i) => '<button type="button" aria-label="' + day + '" aria-pressed="' + (i === selectedDay) + '" data-week-day="' + i + '">' + day.slice(0, 3) + "</button>").join("")}</div>
    <div class="mobile-day"><header><h3>${days[selectedDay]}</h3><span>${dayTotal(selectedDay)}</span></header>
    ${menuRows.map((row, i) => '<div class="mobile-course"><span class="course-tag ' + row.key + '">' + row.name + "</span>" + rowEntry(i, selectedDay) + "</div>").join("")}</div>`;
}
function openDish(rowIndex, day, side = false) {
  const row = menuRows[rowIndex];
  const card = day === 1 ? tuesdayCards.find((item) => item.row === rowIndex) : undefined;
  const item = side && card?.side ? card.side : card;
  const title = item?.name || row.dishes[day];
  if (!title) return;
  const related =
    !side && card?.side
      ? '<div class="also"><span>Also in this meal slot</span><button type="button" class="text-link" data-side="' +
        rowIndex +
        '">' +
        card.side.name +
        "</button></div>"
      : "";
  const sideDish = item?.accompaniment
    ? '<p class="meal-side">Served with ' + item.accompaniment.toLowerCase() + ".</p>"
    : "";
  detail.innerHTML = `<div class="dialog-media ${item?.image ? "food" : "packaging"}"><img src="${media}${item?.image || "labelled-meals.webp"}" alt="${item?.image ? title : "Example of Kcal's labelled meal packaging"}">${item?.image ? "" : "<span>Daily delivery packaging</span>"}</div>
    <div class="dialog-copy"><p class="eyebrow">${days[day]} · ${row.name}</p><h2 id="dish-title">${title.replaceAll("; ", " · ")}</h2>${sideDish}${related}
    <div class="detail-fact"><h3>Ingredients</h3><p>${item?.named ? "Named in the sample menu: " + item.named : "Kcal supplied the menu name. The complete recipe is awaiting confirmation."}</p></div>
    <div class="detail-fact"><h3>Nutrition</h3><p><b>${dayTotal(day)}</b> for the full day. Individual dish values are awaiting Kcal confirmation.</p></div>
    <div class="detail-fact"><h3>Allergens</h3><p>Allergen and cross-contact details for this dish need to be verified by Kcal before ordering.</p></div></div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".dialog-close").focus({ preventScroll: true });
}
export function showSample(variant) {
  document
    .querySelectorAll("[data-sample]")
    .forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.sample === variant)));
  document.querySelector("#protein-week").hidden = variant !== "protein";
  document.querySelector("#mixed-week").hidden = variant !== "mixed";
}
export function initMenu(variant) {
  dayCards.innerHTML = tuesdayCards
    .map(
      (item) => `<button type="button" class="dish-card" data-row="${item.row}" data-day="1">
    <span class="dish-image ${menuRows[item.row].key}"><img src="${media}${item.image}" alt="" loading="lazy"></span><span class="dish-copy"><small>${menuRows[item.row].name}</small><strong>${item.name}</strong>${item.side ? '<span class="card-extra">With ' + item.side.name.toLowerCase() + "</span>" : ""}<i aria-hidden="true">↗</i></span></button>`,
    )
    .join("");
  document.querySelector("#week-desktop").innerHTML =
    `<table class="week-table"><caption class="sr">Fully protein-based sample week</caption><thead><tr><th scope="col">Meal</th>${days.map((d) => '<th scope="col">' + d.slice(0, 3) + "</th>").join("")}</tr></thead>
    <tbody>${menuRows.map((row, i) => '<tr class="' + row.key + '"><th scope="row">' + row.name + "</th>" + days.map((_, day) => "<td>" + rowEntry(i, day) + "</td>").join("") + "</tr>").join("")}
    <tr class="day-totals"><th scope="row">Day total</th>${dailyNutrition.map(([cal, protein]) => "<td><strong>" + cal.toLocaleString("en-AE") + " kcal</strong><small>" + protein + " g protein</small></td>").join("")}</tr></tbody></table>`;
  renderMobileDay();
  document.querySelector(".week-section").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-week-day")) {
      selectedDay = Number(button.dataset.weekDay);
      renderMobileDay();
      dayView.querySelector('[data-week-day="' + selectedDay + '"]').focus({ preventScroll: true });
    } else if (button.dataset.sample) showSample(button.dataset.sample);
    else if (button.id === "see-protein") {
      showSample("protein");
      document.querySelector('[data-sample="protein"]').focus({ preventScroll: true });
    } else if (button.hasAttribute("data-row"))
      openDish(Number(button.dataset.row), Number(button.dataset.day));
  });
  dayCards.addEventListener("click", (event) => {
    const button = event.target.closest("[data-row]");
    if (button) openDish(Number(button.dataset.row), 1);
  });
  detail.addEventListener("click", (event) => {
    const button = event.target.closest("[data-side]");
    if (button) openDish(Number(button.dataset.side), 1, true);
  });
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  showSample(variant);
}
