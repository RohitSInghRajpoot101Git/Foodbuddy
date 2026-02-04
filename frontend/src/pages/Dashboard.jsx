import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Save } from 'lucide-react';

const Dashboard = () => {
    const { user, updateProfile } = useContext(AuthContext);

    // Initial state based on user data
    const [dietaryPreferences, setDietaryPreferences] = useState(user?.dietaryPreferences || []);
    const [allergies, setAllergies] = useState(user?.allergies || []);
    const [message, setMessage] = useState('');

    const availablePreferences = ['Vegan', 'Vegetarian', 'Keto', 'Gluten-Free', 'Paleo', 'Low-Carb'];
    const availableAllergies = ['Peanuts', 'Dairy', 'Gluten', 'Soy', 'Eggs', 'Shellfish'];

    const handlePreferenceToggle = (pref) => {
        if (dietaryPreferences.includes(pref)) {
            setDietaryPreferences(dietaryPreferences.filter(p => p !== pref));
        } else {
            setDietaryPreferences([...dietaryPreferences, pref]);
        }
    };

    const handleAllergyToggle = (allergy) => {
        if (allergies.includes(allergy)) {
            setAllergies(allergies.filter(a => a !== allergy));
        } else {
            setAllergies([...allergies, allergy]);
        }
    };

    const handleSave = async () => {
        try {
            await updateProfile({ dietaryPreferences, allergies });
            setMessage('Profile updated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Failed to update profile.');
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem' }}>User Dashboard</h1>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Profile Information</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                        <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Name</label>
                        <div style={{ fontSize: '1.2rem' }}>{user?.name}</div>
                    </div>
                    <div>
                        <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email</label>
                        <div style={{ fontSize: '1.2rem' }}>{user?.email}</div>
                    </div>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2>Dietary Preferences</h2>
                    <button onClick={handleSave} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Save size={18} /> Save Changes
                    </button>
                </div>

                {message && <div style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    background: message.includes('success') ? 'rgba(78, 205, 196, 0.2)' : 'rgba(255, 107, 107, 0.2)',
                    color: message.includes('success') ? '#4ecdc4' : '#ff6b6b',
                    marginBottom: '1.5rem'
                }}>{message}</div>}

                <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Diet Types</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {availablePreferences.map(pref => (
                            <button
                                key={pref}
                                onClick={() => handlePreferenceToggle(pref)}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '20px',
                                    border: '1px solid var(--primary-color)',
                                    background: dietaryPreferences.includes(pref) ? 'var(--primary-color)' : 'transparent',
                                    color: dietaryPreferences.includes(pref) ? 'white' : 'var(--primary-color)',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {pref}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Allergies</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {availableAllergies.map(allergy => (
                            <button
                                key={allergy}
                                onClick={() => handleAllergyToggle(allergy)}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '20px',
                                    border: '1px solid var(--secondary-color)',
                                    background: allergies.includes(allergy) ? 'var(--secondary-color)' : 'transparent',
                                    color: allergies.includes(allergy) ? 'white' : 'var(--secondary-color)',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {allergy}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
