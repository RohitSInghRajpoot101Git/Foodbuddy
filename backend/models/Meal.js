const mongoose = require('mongoose');

const mealSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        calories: {
            type: Number,
            required: true,
        },
        protein: {
            type: Number,
            required: true,
        },
        carbs: {
            type: Number,
            required: true,
        },
        fats: {
            type: Number,
            required: true,
        },
        dietaryTags: {
            type: [String], // e.g. 'Vegan', 'Keto', 'Gluten-Free'
            default: [],
        },
        imageUrl: {
            type: String,
            default: 'https://via.placeholder.com/150',
        },
    },
    {
        timestamps: true,
    }
);

const Meal = mongoose.model('Meal', mealSchema);

module.exports = Meal;
