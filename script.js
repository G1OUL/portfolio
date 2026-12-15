const select = (selector) => document.querySelector(selector);
const menu = select("#menu");
function toggleMenu(open) {
  select("nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (event) => {
  if (!event.target.closest("#menu")) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") toggleMenu(false);
});

const projects = [
  [
    "SmartLoan AI",
    "SmartLoan-AI-",
    "Web",
    "Compare bank offers by factoring in processing fees, insurance and eligibility requirements.",
  ],
  [
    "Recommendation engine",
    "recommendation-engine-project",
    "AI & ML",
    "Rank items by comparing their attributes with a user’s interests through set operations.",
  ],
  [
    "MASTERDB",
    "Bhiv-masterdb",
    "Data",
    "Clean and validate over a million online retail records and document their source for registration.",
  ],
  [
    "Iris classification",
    "data-classification-project",
    "AI & ML",
    "Train a model to identify iris species from flower measurements and test it on unseen samples.",
  ],
  [
    "Census income analysis",
    "week-1-r-data-cleaning-analysis",
    "Data",
    "Explore income patterns in UCI census data using R, charts, hypothesis tests and classification models.",
  ],
  [
    "Rule-based chatbot",
    "rule-based-chatbot",
    "Web",
    "Match commands to predefined responses using dictionary lookups in a browser or terminal.",
  ],
];
select("#cards").innerHTML = projects
  .map(
    ([name, repo, group, copy], i) =>
      `<a class="card" data-group="${group}" target="_blank" rel="noreferrer" href="https://github.com/G1OUL/${repo}">
<span>0${i + 1}</span><h3>${name}</h3><p>${copy}</p><svg><use href="#out"/></svg></a>`,
  )
  .join("");
const filters = document.querySelectorAll("#filters button");
for (const button of filters)
  button.onclick = () => {
    for (const filter of filters)
      filter.setAttribute("aria-pressed", filter === button);
    for (const card of document.querySelectorAll(".card")) {
      card.hidden =
        button.textContent !== "All" &&
        card.dataset.group !== button.textContent;
    }
  };

import("./stars.js").catch(() => {
  select("#motion").hidden = true;
});
