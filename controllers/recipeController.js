const recipesData = [{
      "id": 1,
      "title": "Chicken",
      "description": "Easy dinner",
      "servings": 1
    }, {
      "id": 2,
      "title": "chicken and garlic",
      "description": "Easy dinner",
      "servings": 2
    }, {
      "id": 3,
      "title": "recipe 3",
      "description": "Easy dinner",
      "servings": 3
    }, {
      "id": 4,
      "title": "recipe 4",
      "description": "Easy dinner",
      "servings": 4
    }]


// Task 2 — Get one recipe GET /api/v1/recipes/:recipeId
exports.getRecipeById = (req, res) => {
    const recipeId = Number(req.params.recipeId);
    if(!Number.isInteger(recipeId) || recipeId <= 0) {
        return res.status(400).json({
            success: false,
            message: "recipe id is invalid"
        })
    }
    const data = recipesData.find(item => item.id === recipeId);
    if(!data) {
        return res.status(404).json({
            success: false,
            message: "no recipe found"
        });
    }
    res.status(200).json({
        success: true,
        data: data
    });
}

// Task 3 — Add a recipe POST /api/v1/recipes
exports.postNewRecipe = (req, res) => {
    const {title, description, servings} = req.body;
    if(!title || !Number.isInteger(servings) || servings <= 0) {
        return res.status(400).json({
            success: false,
            message: "Valid title and servings are required"
        });
        
    }
    const newRecipe = {
            id: Math.max(0, ...recipesData.map(recipe => recipe.id)) + 1,
            title,
            description,
            servings
    }
    recipesData.push(newRecipe)

    res.status(201).json({
        success: true,
        data: newRecipe
    })
}

// Task 4 & 1 combined — Filter recipes
exports.getAllRecipes = (req, res) => {
    const {search} = req.query;
    let results = recipesData;
    
    if (search) {
        const term = search.trim().toLowerCase();
        results = recipesData.filter(recipe => 
            recipe.title.toLowerCase().includes(term)
    );
    }
    res.status(200).json({
        success: true,
        data: results
    });
};

// Task 5 — Delete a recipe
exports.deleteRecipeById = (req, res) => {
    const recipeId = Number(req.params.recipeId);
    let index = recipesData.findIndex(item => item.id === recipeId)
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "no recipe found"
        });
    }
    const [deleted] = recipesData.splice(index, 1);

    res.status(204).send();
};

