import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Recommendations from './pages/Recommendations';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const Home = () => {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '3rem', background: 'var(--gradient-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' }}>
        Eat Smarter with FoodBuddy
      </h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
        Personalized meal recommendations based on your unique dietary preferences and health goals.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <a href="/register" className="btn-primary">Get Started</a>
        <a href="/login" style={{ padding: '10px 20px', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>Login</a>
      </div>

      <div style={{ marginTop: '4rem', display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <div className="glass-panel" style={{ padding: '2rem', width: '250px' }}>
          <h3>🥑 Personalized</h3>
          <p style={{ color: 'var(--text-muted)' }}>Meals tailored to your Keto, Vegan, or Paleo needs.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem', width: '250px' }}>
          <h3>🚫 Allergy Safe</h3>
          <p style={{ color: 'var(--text-muted)' }}>Automatic filtering of allergens like nuts, dairy, etc.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem', width: '250px' }}>
          <h3>⚡ Smart Algo</h3>
          <p style={{ color: 'var(--text-muted)' }}>Suggestions improve as you interact with the app.</p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/recommendations" element={
              <ProtectedRoute>
                <Recommendations />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
