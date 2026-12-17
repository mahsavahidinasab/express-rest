const Recipe = require('../models/Recipe')

// Task 2 — Get one recipe GET /api/v1/recipes/:recipeId
exports.getRecipeById = async (req, res, next) => {
    try {
        const recipe = await Recipe.findById(req.params.recipeId);

        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: "Recipe not found"
            });
        }

        res.status(200).json({
            success: true,
            data: recipe
        });
    } catch (error) {
        next(error);
    }
}

// Task 3 — Add a recipe POST /api/v1/recipes
exports.postNewRecipe = async (req, res, next) => {
    try {
        const {title, description, servings, ingredients} = req.body;

        const newRecipe = await Recipe.create({
            title,
            description,
            servings,
            ingredients
        });

        res.status(201).json({
            success: true,
            data: newRecipe
        })
    } catch (error) {
        next(error);
    }
}

// Task 4 & 1 combined — Filter recipes
exports.getAllRecipes = async (req, res, next) => {
    try {
        const { search } = req.query;

        let filter = {};

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }
        const recipes = await Recipe.find(filter);

        res.status(200).json({
            success: true,
            count: recipes.length,
            data: recipes
        });
    } catch (error) {
        next(error);
    }
};

// Task 5 — Delete a recipe
exports.deleteRecipeById = async (req, res, next) => {
    try {
        const recipe = await Recipe.findByIdAndDelete(req.params.recipeId);
        
        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: "no recipe found"
            });
        }
        
        res.status(204).send();

    } catch (error) {
        next(error);
    }
    
};

