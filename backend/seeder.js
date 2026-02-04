const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Meal = require('./models/Meal');
const User = require('./models/User');

dotenv.config();

const meals = [
    {
        name: 'Quinoa Salad with Avocado',
        description: 'A refreshing salad with nutrient-rich quinoa, creamy avocado, and cherry tomatoes.',
        calories: 350,
        protein: 10,
        carbs: 45,
        fats: 15,
        dietaryTags: ['Vegan', 'Vegetarian', 'Gluten-Free', 'Healthy'],
        imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60'
    },
    {
        name: 'Grilled Chicken Breast with Steamed Veggies',
        description: 'Lean protein source seasoned with herbs, served with broccoli and carrots.',
        calories: 400,
        protein: 40,
        carbs: 10,
        fats: 8,
        dietaryTags: ['High-Protein', 'Low-Carb', 'Paleo', 'Keto', 'Gluten-Free'],
        imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500&auto=format&fit=crop&q=60'
    },
    {
        name: 'Vegetable Stir-Fry',
        description: 'Mixed vegetables stir-fried in a savory soy-ginger sauce with tofu.',
        calories: 300,
        protein: 15,
        carbs: 30,
        fats: 12,
        dietaryTags: ['Vegan', 'Vegetarian', 'Dairy-Free'],
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60'
    },
    {
        name: 'Keto Salmon with Asparagus',
        description: 'Baked salmon fillet with garlic butter and roasted asparagus.',
        calories: 500,
        protein: 35,
        carbs: 5,
        fats: 35,
        dietaryTags: ['Keto', 'Low-Carb', 'Gluten-Free', 'Pescatarian'],
        imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?w=500&auto=format&fit=crop&q=60'
    },
    {
        name: 'Classic Beef Burger (No Bun)',
        description: 'Juicy beef patty with lettuce wrap, tomato, and onion.',
        calories: 450,
        protein: 30,
        carbs: 2,
        fats: 30,
        dietaryTags: ['Keto', 'Low-Carb', 'Paleo', 'Gluten-Free'],
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60'
    },
    {
        name: 'Lentil Soup',
        description: 'Hearty warm soup made with lentils, carrots, and celery.',
        calories: 250,
        protein: 12,
        carbs: 40,
        fats: 4,
        dietaryTags: ['Vegan', 'Vegetarian', 'High-Fiber', 'Gluten-Free'],
        imageUrl: 'https://images.unsplash.com/photo-1547592166-23acbe346499?w=500&auto=format&fit=crop&q=60'
    }
];

const importData = async () => {
    try {
        await Meal.deleteMany();

        await Meal.insertMany(meals);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const runSeeder = async () => {
    try {
        await connectDB();

        if (process.argv[2] === '-d') {
            // destroyData();
        } else {
            await importData();
        }
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

runSeeder();
