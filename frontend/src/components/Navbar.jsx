import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, UtensilsCrossed } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            height: '60px',
            padding: '0 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--surface-dark)',
            borderBottom: '1px solid var(--glass-border)'
        }}>
            <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <UtensilsCrossed /> FoodBuddy
            </Link>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                {user ? (
                    <>
                        <Link to="/recommendations" style={{ color: 'var(--text-light)' }}>Meals</Link>
                        <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <User size={18} /> {user.name}
                        </Link>
                        <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                            <LogOut size={18} />
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register" className="btn-primary" style={{ padding: '5px 15px' }}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
