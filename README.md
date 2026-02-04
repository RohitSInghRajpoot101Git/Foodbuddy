# FoodBuddy 🥑

FoodBuddy is a full-stack Meal Recommendation Application built with the MERN stack (MongoDB, Express, React, Node.js). It offers personalized meal suggestions based on user dietary preferences (Vegan, Keto, Gluten-Free, etc.) and allergies.

## Features

- **User Authentication**: Secure Login/Register using JWT.
- **Profile Management**: Update dietary preferences and allergies.
- **Smart Recommendations**: Filtered meal suggestions based on user profile.
- **Premium UI**: Modern, responsive interface with glassmorphism design.

## Tech Stack

- **Frontend**: React (Vite), CSS Variables, Lucide Icons
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Auth**: JSON Web Tokens (JWT), Bcrypt

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### 1. Backend Setup

```bash
cd backend
npm install
npm run data:import # Optional: Seeds the database with sample meals
npm run server
```

The backend runs on `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Folder Structure

- `backend/models`: Mongoose schemas
- `backend/controllers`: Request handlers
- `backend/routes`: API endpoints
- `frontend/src/pages`: App views (Login, Dashboard, etc.)
- `frontend/src/context`: State management (Auth)

## API Endpoints

- `POST /api/auth/register`: Create account
- `POST /api/auth/login`: Login
- `GET /api/users/profile`: Get user details
- `PUT /api/users/profile`: Update details/preferences
- `GET /api/meals/recommendations`: Get personalized meals

## License

ISC
