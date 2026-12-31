// Menu category filter
const filterButtons = document.querySelectorAll(".filters button");
const menuCards = document.querySelectorAll("#menu article");

function filterMenu(category) {
  // Show a card only if it matches the chosen category
  menuCards.forEach((card) => {
    card.hidden = category !== "all" && card.dataset.category !== category;
  });

  // Highlight the selected button
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === category);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterMenu(button.dataset.filter));
});
