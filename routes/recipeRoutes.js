const express = require("express");
const router = express.Router();
const validateRecipe = require('../middleware/validateRecipe');
const validateRecipeId = require('../middleware/validateRecipeId');

const recipeController = require("../controllers/recipeController");


router.get('/test-error', (req, res, next) => {
    next(new Error("MealMate test error"));
});

// Task 2 — Get one recipe GET /api/v1/recipes/:recipeId
router.get('/:recipeId', validateRecipeId,
    recipeController.getRecipeById)

// Task 3 — Add a recipe POST /api/v1/recipes
router.post('/', validateRecipe, recipeController.postNewRecipe)

// Task 4 & 1 combined — Filter recipes
router.get('/', recipeController.getAllRecipes)

// Task 5 — Delete a recipe
router.delete('/:recipeId', validateRecipeId,
    recipeController.deleteRecipeById)


module.exports = router;