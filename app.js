// Sample recipe data
const recipes = [
  { name: "Pasta Primavera", difficulty: "easy", time: 25 },
  { name: "Beef Wellington", difficulty: "hard", time: 120 },
  { name: "Chicken Curry", difficulty: "medium", time: 45 },
  { name: "Avocado Toast", difficulty: "easy", time: 10 },
  { name: "Stir Fry Veggies", difficulty: "quick", time: 20 }
];

let currentFilter = "all";
let currentSort = "none";

// Render recipes
function renderRecipes() {
  let filtered = recipes.filter(recipe => {
    if (currentFilter === "all") return true;
    if (currentFilter === "quick") return recipe.time < 30;
    return recipe.difficulty === currentFilter;
  });

  if (currentSort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentSort === "time") {
    filtered.sort((a, b) => a.time - b.time);
  }

  const container = document.getElementById("recipe-container");
  container.innerHTML = "";

  filtered.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p>Difficulty: ${recipe.difficulty}</p>
      <p>Time: ${recipe.time} min</p>
    `;
    container.appendChild(card);
  });
}

// Handle filter buttons
document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderRecipes();
  });
});

// Handle sort buttons
document.querySelectorAll(".sorts button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".sorts .active").classList.remove("active");
    button.classList.add("active");
    currentSort = button.dataset.sort;
    renderRecipes();
  });
});

// Initial render
renderRecipes();