const validateRecipeUpdate = (req, res, next) => {
    const { title, description, servings, ingredients } = req.body;

    // Make sure at least one field is provided
    if(Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: "please provide at least one field"
        });
    }

    // Validate title if provided
    if(title !== undefined && (typeof title !== "string" || !title.trim())) {
        return res.status(400).json({
            success: false,
            message: "Title must be a non-empty string"
        });
    }

    // Validate if description is provided
    if(description !== undefined && typeof description !== "string") {
        return res.status(400).json({
            success: false,
            message: "Description must be a string"
        });
    };

    // Validate if servings is provided
    if(servings !== undefined && (!Number.isInteger(servings) || servings < 1)) {
        return res.status(400).json({
            success: false,
            message: "Servings must be a positive integer"
        });
    };

    // Validate if ingredients is provided
    if(ingredients !== undefined && 
        (!Array.isArray(ingredients) || !ingredients.every(item => typeof item === "string" && item.trim()))) {
            return res.status(400).json({
                success: false,
                message: "ingredients must be an array of non-empty strings"
            });
    };

    const allowedFields = ["title", "description", "ingredients", "servings"];

    const invalidFields = Object.keys(req.body).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: `invalid fields: ${invalidFields.join(", ")}` 
        })
    }
    next();

}

module.exports = validateRecipeUpdate;