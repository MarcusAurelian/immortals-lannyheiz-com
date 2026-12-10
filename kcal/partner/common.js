const kcalRoot = new URL("../", import.meta.url);
export const media = new URL("partner/media/", kcalRoot);
export const variants = {
  protein: { name: "Fully protein-based", calories: 1537, protein: 116, carbs: 103, fat: 79 },
  mixed: { name: "Veg & protein mix", calories: 1533, protein: 95, carbs: 131, fat: 76 },
};
export const defaultPlan = { variant: "protein", days: 5, weeks: 4 };
export const mealsPerDay = 4;

// Review model only: the four-week Wellness example costs AED 3,675 for 20 delivery days.
// No Blueprint rate card or longer-plan discounts have been supplied.
const dailyRateFils = 367500 / 20;
export function prices(plan) {
  const deliveries = plan.days * plan.weeks;
  const meals = deliveries * mealsPerDay;
  const total = deliveries * dailyRateFils;
  return { deliveries, meals, weekly: plan.days * dailyRateFils, total, unit: total / meals };
}
export function aed(fils, unit = false) {
  const dirhams = fils / 100;
  return (
    "AED " +
    dirhams.toLocaleString("en-AE", {
      minimumFractionDigits: unit || !Number.isInteger(dirhams) ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}
export function readPlan(url = new URL(location.href)) {
  const value = url.searchParams;
  const days = Number(value.get("days")),
    weeks = Number(value.get("weeks"));
  return {
    variant: value.get("variant") === "mixed" ? "mixed" : "protein",
    days: [5, 6, 7].includes(days) ? days : defaultPlan.days,
    weeks: [4, 8, 12].includes(weeks) ? weeks : defaultPlan.weeks,
  };
}
export function planUrl(path, plan, hash = "") {
  const url = new URL(path, kcalRoot);
  if (plan) {
    url.searchParams.set("variant", plan.variant);
    url.searchParams.set("days", plan.days);
    url.searchParams.set("weeks", plan.weeks);
  }
  url.hash = hash;
  return url;
}
export function writePriceFields(plan, scope = document) {
  const price = prices(plan);
  Object.entries(price).forEach(([key, value]) => {
    scope.querySelectorAll('[data-price="' + key + '"]').forEach((el) => {
      el.textContent = ["meals", "deliveries"].includes(key) ? value : aed(value, key === "unit");
    });
  });
}
export function fillText(values) {
  for (const [key, value] of Object.entries(values)) {
    document.querySelectorAll('[data-value="' + key + '"]').forEach((el) => {
      el.textContent = value;
    });
  }
}
const demoKey = "kcal-partner-preview-v1";
export function readDemo() {
  try {
    return JSON.parse(sessionStorage.getItem(demoKey)) || {};
  } catch {
    return {};
  }
}
export function saveDemo(values) {
  try {
    sessionStorage.setItem(demoKey, JSON.stringify({ ...readDemo(), ...values }));
  } catch {
    /* Private mode can disable storage. */
  }
}
export function updatePlanLinks(plan) {
  document.querySelectorAll("[data-plan-link]").forEach((link) => {
    const url = planUrl(link.dataset.planLink, plan, link.dataset.anchor || "");
    if (link.dataset.planCategory) url.searchParams.set("category", link.dataset.planCategory);
    link.href = url.href;
  });
}
export function mountSite() {
  const page = document.body.dataset.page;
  const root = kcalRoot.href,
    plans = root + "meal-plans/",
    product = root + "blueprint-protocol/";
  const header = document.querySelector("[data-header]");
  header.innerHTML = `<div class="shell nav-inner"><a href="${plans}" class="kcal-home" aria-label="Kcal meal plans"><img src="${media}kcal.png" alt="Kcal" width="51" height="50"></a>
  <nav aria-label="Main navigation" class="main-nav"><details class="mega"><summary>Meal plans <i class="chevron"></i></summary><div class="mega-panel">
    <a href="${plans}">All meal plans</a><a class="mega-feature" href="${plans}?category=blueprint">Longevity by Bryan Johnson</a><a href="${plans}?category=balance">Balance</a><a href="${plans}?category=weight-loss">Weight loss</a>
  </div></details><a class="wide-nav" href="${product}#sample-week" data-plan-link="blueprint-protocol/" data-anchor="sample-week">Sample menu</a><a class="wide-nav" href="${product}#how-it-works" data-plan-link="blueprint-protocol/" data-anchor="how-it-works">How it works</a></nav>
  <a class="brand-return" href="${root}">About Blueprint <span aria-hidden="true">↗</span></a></div>`;
  const menu = header.querySelector("details");
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  const step = page === "overview" ? 1 : page === "product" ? 2 : 3;
  const trail = document.querySelector("[data-trail]");
  const steps = [
    ["Choose plan", plans],
    ["Customise", product + "#customise"],
    ["Checkout", root + "checkout/"],
  ];
  const crumb = {
    overview: "Meal plans",
    product: "Blueprint Protocol",
    checkout: "Checkout",
    confirmation: "Confirmation",
  }[page];
  trail.innerHTML = `<div class="bread"><a href="${plans}">Kcal</a><span aria-hidden="true">/</span>${step > 1 ? '<a href="' + plans + '">Meal plans</a><span aria-hidden="true">/</span>' : ""}<span>${crumb}</span></div>
    <ol class="steps" aria-label="Sign-up progress">${steps
      .map(([name, href], i) => {
        const number = i + 1,
          label = "<b>" + number + "</b> " + name;
        const link = number === 2 ? ' data-plan-link="blueprint-protocol/" data-anchor="customise"' : "";
        return (
          '<li class="' +
          (number === step ? "current" : number < step ? "done" : "") +
          '"' +
          (number === step ? ' aria-current="step"' : "") +
          ">" +
          (number < step
            ? '<a href="' + href + '"' + link + ">" + label + "</a>"
            : "<span>" + label + "</span>") +
          "</li>"
        );
      })
      .join("")}</ol>`;
  document.querySelector("[data-footer]").innerHTML =
    `<div class="shell foot-inner"><a class="footer-brand" href="${plans}"><img src="${media}kcal-light.png" width="43" height="43" alt="Kcal"><span aria-hidden="true">×</span><img src="${media}blueprint.svg" width="125" height="24" alt="Blueprint Bryan Johnson"></a><nav aria-label="Footer"><a href="${plans}">Meal plans</a><a href="${root}">Blueprint story</a><a href="https://kcallife.com/terms/">Kcal delivery terms</a></nav><span class="foot-note">Partner preview · UAE</span></div>`;
  // Returning to the overview carries the current plan even in a new tab.
  const overview = new URL(plans);
  for (const link of document.querySelectorAll("a[href]")) {
    const target = new URL(link.href);
    if (target.origin !== overview.origin || target.pathname !== overview.pathname) continue;
    link.dataset.planLink = "meal-plans/";
    if (target.searchParams.has("category"))
      link.dataset.planCategory = target.searchParams.get("category");
  }
}

export function enablePreviewControls() {
  for (const element of document.querySelectorAll("[data-await-controls]")) {
    element.inert = false;
    element.removeAttribute("aria-busy");
  }
}
