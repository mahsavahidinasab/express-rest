const Recipe = require('../models/Recipe')

// Get one recipe GET /api/v1/recipes/:recipeId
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

// Add a recipe POST /api/v1/recipes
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

// combined — Filter recipes
exports.getAllRecipes = async (req, res, next) => {
    try {
        // 1. Get query parameters
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = Math.min(
            Math.max(parseInt(req.query.limit, 10) || 10, 1), 50
        );

        const search = req.query.search?.trim();
        const sort = req.query.sort || "newest";

        // Filtering
        const filter = {};
        
        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Sorting
        let sortOptions = { createdAt: -1, _id: -1 };

        if(sort === "oldest") {
            sortOptions = {createdAt: 1, _id: 1}
        } else if (sort === "title") {
            sortOptions = {title: 1, _id: 1}
        }

        // Pagination
        const skip = (page - 1) * limit;

        // Get recipes and total count 
        const [recipes, totalRecipes] = await Promise.all([
            Recipe.find(filter)
            .sort(sortOptions)
            .skip(skip)
            .limit(limit),
        Recipe.countDocuments(filter)
        ]);

        // Send Response
        res.status(200).json({
            success: true,
            count: recipes.length,
            pagination : {
                currentPage: page,
                totlaPages: Math.ceil(totalRecipes / limit),
                totalRecipes,
                limit
            },
            data: recipes
        });

    } catch (error) {
        next(error);
    }
};

// Delete a recipe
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

// Update Recipe
exports.updateRecipe = async(req, res, next) => {
    try {
        // Clean up string before saving
        const updates = {...req.body};

        if(updates.title !== undefined) {
            updates.title = updates.title.trim();
        }

        if(updates.ingredients !== undefined) {
            updates.ingredients = updates.ingredients.map(item => item.trim());
        }

        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.recipeId,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedRecipe) {
            return res.status(404).json({
                success: false,
                message: "Recipe not found"
            });
        }

        res.status(200).json({
            success: true,
            data: updatedRecipe
        })
    } catch (error) {
        next(error);
    }
}

