import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Loader } from 'lucide-react';

const Recommendations = () => {
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                const { data } = await api.get('/meals/recommendations');
                setMeals(data);
            } catch (error) {
                console.error("Error fetching meals", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchRecommendations();
        }
    }, [user]);

    if (loading) return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}><Loader className="animate-spin" /></div>;

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '1rem' }}>Recommended for You</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Based on your preferences: {user?.dietaryPreferences.join(', ') || 'No specific diet'}
                {user?.allergies.length > 0 && ` • Excluding: ${user.allergies.join(', ')}`}
            </p>

            {meals.length === 0 ? (
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h3>No meals found matching your exact criteria.</h3>
                    <p>Try adjusting your preferences in the Dashboard.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {meals.map(meal => (
                        <div key={meal._id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <img src={meal.imageUrl} alt={meal.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{meal.name}</h3>
                                    <span style={{ background: 'var(--surface-dark)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', color: '#4ecdc4' }}>{meal.calories} kcal</span>
                                </div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', flex: 1 }}>{meal.description}</p>

                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '1rem' }}>
                                    {meal.dietaryTags.map(tag => (
                                        <span key={tag} style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '10px', border: '1px solid var(--glass-border)', color: 'var(--text-light)' }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '5px', textAlign: 'center', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '8px' }}>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Protein</div>
                                        <div style={{ fontWeight: 'bold' }}>{meal.protein}g</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Carbs</div>
                                        <div style={{ fontWeight: 'bold' }}>{meal.carbs}g</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Fats</div>
                                        <div style={{ fontWeight: 'bold' }}>{meal.fats}g</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Recommendations;
