import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp, Monitor } from 'lucide-react';
import '../index.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '2rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 40, height: 40, borderRadius: 8, background: 'linear-gradient(135deg, #00F2FE, #B224EF)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap color="#fff" size={24} />
          </div>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }} className="text-gradient">DynamicExam</h2>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/login')}>Login</button>
          <button className="btn btn-primary" onClick={() => navigate('/register')}>Get Started</button>
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: 800 }}
        >
          <div style={{ display: 'inline-block', padding: '0.5rem 1rem', borderRadius: 20, background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.3)', color: '#00F2FE', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
            Next-Gen Assessment Platform
          </div>
          <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '2rem', textShadow: '0 0 40px rgba(0, 242, 254, 0.3)' }}>
            The Future of <span className="text-gradient">Online Examination</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: 600, margin: '0 auto 3rem auto' }}>
            A secure, scalable, and AI-powered platform for students, teachers, and administrators. Experience real-time analytics and proctoring.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }} onClick={() => navigate('/register')}>Start Free Trial</button>
            <button className="btn btn-secondary" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }} onClick={() => navigate('/login')}>View Demo</button>
          </div>
        </motion.div>

        <div style={{ display: 'flex', gap: '2rem', marginTop: '6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { icon: <Shield size={32} color="#00F2FE" />, title: 'AI Proctoring', desc: 'Advanced cheating detection with real-time monitoring.' },
            { icon: <Zap size={32} color="#B224EF" />, title: 'Dynamic Questions', desc: 'Randomized generation from extensive question banks.' },
            { icon: <TrendingUp size={32} color="#00F260" />, title: 'Instant Analytics', desc: 'Real-time performance graphs and downloadable reports.' },
            { icon: <Monitor size={32} color="#FF7B00" />, title: 'Multi-Device', desc: 'Responsive design that works flawlessly on any device.' }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + idx * 0.1 }}
              className="glass-panel"
              style={{ width: 280, padding: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
