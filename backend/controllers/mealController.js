const Meal = require('../models/Meal');
const User = require('../models/User');

// @desc    Get all meals
// @route   GET /api/meals
// @access  Public
const getMeals = async (req, res) => {
    try {
        const meals = await Meal.find({});
        res.json(meals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get recommended meals based on user preferences
// @route   GET /api/meals/recommendations
// @access  Private
const getRecommendations = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Basic recommendation algorithm
        // 1. Filter by dietary preferences (e.g., if user is Vegan, meal must include 'Vegan' tag)
        // 2. Filter out allergies (e.g., if user has 'Peanut' allergy, exclude meals with 'Peanut' ingredient/tag - simplified here to Tags)

        // Note: In a real app, Allergies might check against an 'ingredients' array. 
        // Here we assume dietaryTags covers both inclusion (Vegan) and exclusion logic can be inferred or simple matches.

        const preferences = user.dietaryPreferences || [];
        const allergies = user.allergies || [];

        let query = {};

        if (preferences.length > 0) {
            // Meal must match ALL preferences? Or ANY? 
            // Usually "Vegan" is a strict constraint. "Keto" is a strict constraint.
            // Let's assume ANY for now for broader results, or ALL for strictness. 
            // Let's go with: Meal tags must include ALL user's dietary preferences (AND logic)
            query.dietaryTags = { $all: preferences };
        }

        // For allergies, we want to EXCLUDE meals that contain the allergy in their tags (assuming tags have allergens too, or we can add ingredients field later)
        // For this MVP, let's assume we filter out if ANY allergy matches a tag (e.g. 'Dairy' tag and user has 'Dairy' allergy)
        if (allergies.length > 0) {
            // This logic depends on schema. If we had ingredients, we'd do { ingredients: { $nin: allergies } }
            // Let's assume dietaryTags might contain allergens or we just skip this for now if tags are only "Positive" traits.
            // Let's implement a simple exclusion if tags overlap.
            query.dietaryTags = { ...query.dietaryTags, $nin: allergies };
        }

        const recommendedMeals = await Meal.find(query);

        // Dynamic Fallback if strict filtering returns nothing?
        // For now, return what matches.

        // If no preferences, maybe return all?
        if (preferences.length === 0 && allergies.length === 0) {
            const allMeals = await Meal.find({}).limit(10);
            return res.json(allMeals);
        }

        res.json(recommendedMeals);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    create a meal (for seeding/admin)
// @route   POST /api/meals
// @access  Private/Admin (Public for now)
const createMeal = async (req, res) => {
    try {
        const meal = await Meal.create(req.body);
        res.status(201).json(meal);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

module.exports = { getMeals, getRecommendations, createMeal };
