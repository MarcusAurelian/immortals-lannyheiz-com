import {
  enablePreviewControls,
  mountSite,
  readPlan,
  planUrl,
  updatePlanLinks,
  writePriceFields,
  readDemo,
  saveDemo,
} from "./common.js?v=3";
import { initMenu, showSample } from "./menu.js?v=5";

mountSite();
const form = document.querySelector("#plan-form");
let plan = readPlan();
function restore() {
  plan = readPlan();
  saveDemo({ chosenPlan: plan });
  for (const [field, value] of Object.entries(plan)) form.elements[field].value = String(value);
  const demo = readDemo();
  for (const name of ["ingredientReview", "nutritionist"])
    form.elements[name].checked = demo[name] === true;
  writePriceFields(plan);
  updatePlanLinks(plan);
}
initMenu(plan.variant);
restore();
const sticky = document.querySelector(".sticky-price");
const checkoutButton = document.querySelector(".next-cta");
const inlineVisibility = new IntersectionObserver(
  ([entry]) => {
    sticky.hidden = entry.intersectionRatio >= 0.98;
  },
  { threshold: [0, 0.98, 1], rootMargin: "-75px 0px -74px 0px" },
);
inlineVisibility.observe(checkoutButton);
form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("change", (event) => {
  const { name, checked } = event.target;
  if (name === "ingredientReview" || name === "nutritionist") {
    saveDemo({ [name]: checked });
    return;
  }
  plan = {
    variant: form.elements.variant.value,
    days: Number(form.elements.days.value),
    weeks: Number(form.elements.weeks.value),
  };
  saveDemo({ chosenPlan: plan });
  history.replaceState(null, "", planUrl("blueprint-protocol/", plan, location.hash));
  writePriceFields(plan);
  updatePlanLinks(plan);
  if (name === "variant") showSample(plan.variant);
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    restore();
    showSample(plan.variant);
  }
});

enablePreviewControls();
document.querySelector("#loading-plan").hidden = true;

function revealDeliveryPackaging() {
  if (location.hash !== "#delivery-packaging") return;
  const answer = document.getElementById("delivery-packaging");
  const faq = answer.closest("details");
  if (!faq.open) {
    faq.open = true;
    faq.scrollIntoView({ block: "start" });
  }
}

window.addEventListener("hashchange", revealDeliveryPackaging);
revealDeliveryPackaging();
