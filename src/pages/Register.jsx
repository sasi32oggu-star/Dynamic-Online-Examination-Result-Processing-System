import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap } from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', padding: '2rem' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel" 
        style={{ width: '100%', maxWidth: 450, padding: '3rem 2rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, #00F2FE, #B224EF)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap color="#fff" size={28} />
          </div>
          <h2 style={{ fontSize: '1.75rem', margin: 0 }} className="text-gradient">Create Account</h2>
        </div>

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>I am a</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['student', 'teacher'].map((r) => (
                <div
                  key={r}
                  onClick={() => setRole(r)}
                  style={{
                    flex: 1, textAlign: 'center', padding: '0.5rem', borderRadius: 8, cursor: 'pointer',
                    background: role === r ? 'rgba(0, 242, 254, 0.1)' : 'var(--bg-secondary)',
                    border: `1px solid ${role === r ? 'var(--accent-blue)' : 'var(--glass-border)'}`,
                    color: role === r ? 'var(--accent-blue)' : 'var(--text-primary)',
                    textTransform: 'capitalize'
                  }}
                >
                  {r}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Full Name</label>
            <input type="text" className="input-field" placeholder="Enter your name" required />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email Address</label>
            <input type="email" className="input-field" placeholder="Enter your email" required />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Password</label>
            <input type="password" className="input-field" placeholder="Create a password" required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
            Register Now
          </button>

          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '1rem' }}>
            Already have an account? <span style={{ color: 'var(--accent-blue)', cursor: 'pointer' }} onClick={() => navigate('/login')}>Login</span>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;
