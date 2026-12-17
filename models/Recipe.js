const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    servings: {
        type: Number,
        required: true,
        min: 1
    },
    description: {
        type: String,
        default: ""
    },
    ingredients: {
        type: [String],
        default: []
    }
    
}, {
        timestamps: true
    }
);

const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;