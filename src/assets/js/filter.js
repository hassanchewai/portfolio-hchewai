let projectCards = [];

const projectsGrid = document.querySelector("#projects-grid");

export function init(initialCategory) {
  projectCards = document.querySelectorAll(".filterable-project");

  setCategory(initialCategory);
}

export function setCategory(category) {
  const isFiltered = category !== "*";

  // Filter individual projects
  projectCards.forEach((card) => {
    const matchesCategory =
      category === "*" || card.dataset.category === category;

    card.hidden = !matchesCategory;
  });

  // Switch between featured and filtered layouts
  projectsGrid.classList.toggle("is-filtered", isFiltered);
}
