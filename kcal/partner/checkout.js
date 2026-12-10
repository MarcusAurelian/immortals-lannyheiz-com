import {
  enablePreviewControls,
  mountSite,
  readPlan,
  variants,
  planUrl,
  writePriceFields,
  updatePlanLinks,
  fillText,
  readDemo,
  saveDemo,
} from "./common.js?v=2";

mountSite();
const plan = readPlan();
const areas = {
  dubai: "Dubai Marina, Dubai",
  abudhabi: "Al Reem Island, Abu Dhabi",
  sharjah: "Al Majaz, Sharjah",
  other: "Another UAE area",
};
const sampleWindows = { morning: "Morning", evening: "Evening" };
const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const dateLabel = (iso) => longDate.format(new Date(iso + "T12:00:00Z"));
const keyForPlan = () => [plan.variant, plan.days, plan.weeks].join("/");
function sampleDates() {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Dubai" }).format(new Date());
  const base = new Date(today + "T12:00:00Z");
  base.setUTCDate(base.getUTCDate() + 4);
  base.setUTCDate(base.getUTCDate() + ((8 - base.getUTCDay()) % 7));
  return Array.from({ length: 5 }, (_, i) =>
    new Date(base.getTime() + i * 7 * 86400000).toISOString().slice(0, 10),
  );
}
function fillPlan() {
  const demo = readDemo();
  const requests = [
    demo.ingredientReview && "Ingredient review",
    demo.nutritionist && "Nutritionist consultation",
  ].filter(Boolean);
  fillText({
    variant: variants[plan.variant].name,
    schedule: plan.days + " days/week · " + plan.weeks + " weeks",
    requests: requests.join(", "),
  });
  const row = document.querySelector("[data-request-row]");
  if (row) row.hidden = !requests.length;
  writePriceFields(plan);
  updatePlanLinks(plan);
}
function checkout() {
  const form = document.querySelector("#checkout-form");
  const { area, start, window: windowField } = form.elements;
  const draft = readDemo();
  const dates = sampleDates();
  dates.forEach((date) => start.add(new Option(dateLabel(date), date)));
  if (Object.hasOwn(areas, draft.area)) area.value = draft.area;
  if (dates.includes(draft.start)) start.value = draft.start;
  if (Object.hasOwn(sampleWindows, draft.window)) windowField.value = draft.window;
  function reflect() {
    const other = area.value === "other";
    document.querySelector("#coverage-note").hidden = !other;
    document.querySelector("#delivery-options").hidden = other;
    start.disabled = other;
    windowField.disabled = other;
    document.querySelector("#finish").textContent = other
      ? "Preview coverage request →"
      : "Complete preview →";
    saveDemo({ area: area.value, start: start.value, window: windowField.value });
  }
  form.addEventListener("change", reflect);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    reflect();
    const delivery =
      area.value === "other"
        ? "Coverage check requested in preview"
        : areas[area.value] + " · " + dateLabel(start.value) + " · " + sampleWindows[windowField.value];
    saveDemo({ receipt: { plan: keyForPlan(), delivery, other: area.value === "other" } });
    const url = planUrl("confirmation/", plan);
    url.searchParams.set("preview", "complete");
    location.assign(url);
  });
  reflect();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) fillPlan();
  });
}
function confirmation() {
  const receipt = readDemo().receipt;
  const completed = new URL(location.href).searchParams.get("preview") === "complete";
  const hasReceipt = completed && receipt?.plan === keyForPlan();
  const title = document.querySelector("#confirmation-title"),
    message = document.querySelector("#confirmation-message");
  if (completed) {
    title.textContent =
      hasReceipt && receipt.other ? "Coverage request preview complete" : "Your preview is complete";
    message.textContent = "This was a sample checkout. No order, payment or request was sent to Kcal.";
    document.querySelector("#confirmation-lines").hidden = false;
    fillText({ delivery: hasReceipt ? receipt.delivery : "Sample delivery" });
  } else {
    title.textContent = "Explore your Blueprint plan";
    message.textContent =
      "Customise your plan and try the sample checkout to see your delivery summary here.";
  }
}
fillPlan();
if (document.body.dataset.page === "checkout") checkout();
else confirmation();

enablePreviewControls();
