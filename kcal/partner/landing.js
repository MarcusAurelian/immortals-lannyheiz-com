import { defaultPlan, prices, aed } from "./common.js";
const price = prices(defaultPlan);
document.querySelector("[data-plan-unit]").textContent = aed(price.unit, true);
document.querySelector("[data-plan-total]").textContent = aed(price.total);
