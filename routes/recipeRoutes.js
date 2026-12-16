const express = require("express");
const router = express.Router();

const recipeController = require("../controllers/recipeController")



// Task 2 — Get one recipe GET /api/v1/recipes/:recipeId
router.get('/:recipeId', recipeController.getRecipeById)

// Task 3 — Add a recipe POST /api/v1/recipes
router.post('/', recipeController.postNewRecipe)

// Task 4 & 1 combined — Filter recipes
router.get('/', recipeController.getAllRecipes)

// Task 5 — Delete a recipe
router.delete('/:recipeId', recipeController.deleteRecipeById)

module.exports = router;