const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsGrid = document.getElementById("results-grid");
const messageArea = document.getElementById("message-area");
const randomButton = document.getElementById("random-button");

const recipeModal = document.getElementById("recipe-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const recipeDetailsContent = document.getElementById("recipe-details-content");

// Fetch API from TheMealDB
const BASE_URL = "https://www.themealdb.com/api/json/v1/1/";

// Search recipes
searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = searchInput.value.trim();

  if (!query) {
    messageArea.textContent = "Please enter a recipe name.";
    return;
  }

  messageArea.textContent = `Searching for "${query}"...`;

  const response = await fetch(`${BASE_URL}search.php?s=${query}`);
  const data = await response.json();

  if (!data.meals) {
    messageArea.textContent = "No recipes found. Try another name!";
    resultsGrid.innerHTML = "";
    return;
  }

  messageArea.textContent = `Found ${data.meals.length} recipe(s).`;
  displayRecipes(data.meals);
});

// Random recipe
randomButton.addEventListener("click", async () => {
  messageArea.textContent = "Fetching a random recipe...";
  const response = await fetch(`${BASE_URL}random.php`);
  const data = await response.json();
  displayRecipes(data.meals);
});

// Display recipe cards
function displayRecipes(meals) {
  resultsGrid.innerHTML = "";
  meals.forEach((meal) => {
    const recipeCard = document.createElement("div");
    recipeCard.classList.add("recipe-card");
    recipeCard.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
    `;
    recipeCard.addEventListener("click", () => openRecipeModal(meal.idMeal));
    resultsGrid.appendChild(recipeCard);
  });
}

// Modal: open detailed recipe
async function openRecipeModal(id) {
  const response = await fetch(`${BASE_URL}lookup.php?i=${id}`);
  const data = await response.json();
  const meal = data.meals[0];
  recipeDetailsContent.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <h4>Category: ${meal.strCategory}</h4>
    <h4>Area: ${meal.strArea}</h4>
    <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
    <h4>Ingredients:</h4>
    <ul>
      ${getIngredientsList(meal)}
    </ul>
    <a href="${meal.strYoutube}" target="_blank" class="btn btn-primary">Watch Video Tutorial</a>
  `;
  recipeModal.classList.remove("hidden");
}

// Extract ingredients
function getIngredientsList(meal) {
  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`;
    }
  }
  return ingredients;
}

// Close modal
modalCloseBtn.addEventListener("click", () => {
  recipeModal.classList.add("hidden");
});
