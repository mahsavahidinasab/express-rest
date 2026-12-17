const mongoose = require('mongoose')

const validateRecipeId = (req, res, next) => {
    const recipeId = req.params.recipeId;
    if(!mongoose.isValidObjectId(recipeId)) {
        return res.status(400).json({
            success: false,
            message: "Valid id is required"
        })
    }
    next();
}

module.exports = validateRecipeId;