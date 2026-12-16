const validateRecipeId = (req, res, next) => {
    const recipeId = Number(req.params.recipeId);
    if(recipeId <= 0 ||
        !Number.isInteger(recipeId)
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid id is required"
        })
    }
    next();
}

module.exports = validateRecipeId;