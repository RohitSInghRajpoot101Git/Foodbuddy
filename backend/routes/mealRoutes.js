const express = require('express');
const router = express.Router();
const { getMeals, getRecommendations, createMeal } = require('../controllers/mealController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getMeals).post(createMeal);
router.route('/recommendations').get(protect, getRecommendations);

module.exports = router;
