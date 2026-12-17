const express = require("express");
const router = express.Router();
const validateRecipe = require('../middleware/validateRecipe');
const validateRecipeId = require('../middleware/validateRecipeId');
const validateRecipeUpdate = require('../middleware/validateRecipeUpdate')

const recipeController = require("../controllers/recipeController");


// combined — Filter recipes
router.get('/', recipeController.getAllRecipes)

// Get one recipe GET /api/v1/recipes/:recipeId
router.get('/:recipeId', validateRecipeId,
    recipeController.getRecipeById)

// Add a recipe POST /api/v1/recipes
router.post('/', validateRecipe, recipeController.postNewRecipe)

// Delete a recipe
router.delete('/:recipeId', validateRecipeId,
    recipeController.deleteRecipeById)

// Update a recipe
router.patch('/:recipeId', 
    validateRecipeId,
    validateRecipeUpdate,
    recipeController.updateRecipe
);

module.exports = router;