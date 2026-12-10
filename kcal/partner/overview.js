import {
  enablePreviewControls,
  mountSite,
  readDemo,
  readPlan,
  planUrl,
  updatePlanLinks,
} from "./common.js?v=2";
mountSite();
const options = ["all", "blueprint", "balance", "weight-loss", "longevity"];
const buttons = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll("[data-category]")];
function showCategory() {
  const previous = readDemo().chosenPlan;
  if (new URL(location.href).searchParams.has("variant")) updatePlanLinks(readPlan());
  else if (previous) updatePlanLinks(readPlan(planUrl("blueprint-protocol/", previous)));
  const incoming = new URL(location.href).searchParams.get("category");
  const selected = options.includes(incoming) ? incoming : "all";
  buttons.forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.filter === selected)),
  );
  cards.forEach((card) => {
    card.hidden = selected !== "all" && card.dataset.category !== selected;
  });
  document.querySelector("#other-plans").hidden = !cards.some(
    (card) => card.matches(".plan-card") && !card.hidden,
  );
}
buttons.forEach((button) =>
  button.addEventListener("click", () => {
    const url = new URL(location.href);
    if (button.dataset.filter === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", button.dataset.filter);
    history.pushState(null, "", url);
    showCategory();
  }),
);
window.addEventListener("popstate", showCategory);
window.addEventListener("pageshow", showCategory);
showCategory();

enablePreviewControls();
