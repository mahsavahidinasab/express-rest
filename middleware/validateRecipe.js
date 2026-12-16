const validateRecipe = (req, res, next) => {
    const { title, servings } = req.body;
    if(typeof title !== "string" ||
        !title.trim() ||
        !Number.isInteger(servings) ||
        servings <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid title or servings are required"
        })
    }
    next()
}

module.exports = validateRecipe;