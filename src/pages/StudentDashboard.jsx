import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { PlayCircle, Clock, CheckCircle, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

const StudentDashboard = () => {
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Dashboard', path: '/student', icon: <BarChart2 size={20} /> },
    { label: 'My Exams', path: '/student/exams', icon: <PlayCircle size={20} /> },
    { label: 'Results', path: '/student/results', icon: <CheckCircle size={20} /> }
  ];

  const exams = [
    { id: 1, title: 'Advanced Algorithms', duration: '60 mins', date: 'Available Now', status: 'available' },
    { id: 2, title: 'Database Systems', duration: '90 mins', date: 'Available Now', status: 'available' },
    { id: 3, title: 'Machine Learning Basics', duration: '45 mins', date: 'Upcoming: Tomorrow', status: 'upcoming' }
  ];

  const results = [
    { id: 101, title: 'Data Structures', score: '85%', grade: 'A', status: 'Passed' },
    { id: 102, title: 'Operating Systems', score: '78%', grade: 'B', status: 'Passed' }
  ];

  return (
    <div className="app-layout">
      <Sidebar menuItems={menuItems} title="Student Portal" />
      <div className="main-content">
        <Header title="Overview" />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 500 }}>Active Exams</h3>
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-blue)' }}>2</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 500 }}>Completed Tests</h3>
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-green)' }}>14</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 500 }}>Average Score</h3>
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--accent-purple)' }}>82%</div>
          </motion.div>
        </div>

        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Available Exams</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
          {exams.map((exam, i) => (
            <motion.div 
              key={exam.id} 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }}
              className="glass-panel" 
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem' }}
            >
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{exam.title}</h3>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={16} /> {exam.duration}</span>
                  <span>• {exam.date}</span>
                </div>
              </div>
              <button 
                className={`btn ${exam.status === 'available' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => exam.status === 'available' && navigate(`/exam/${exam.id}`)}
                disabled={exam.status !== 'available'}
              >
                {exam.status === 'available' ? 'Start Exam' : 'Not Active'} <PlayCircle size={18} />
              </button>
            </motion.div>
          ))}
        </div>

        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Recent Results</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
          {results.map((res, i) => (
            <motion.div 
              key={res.id} 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + 0.1 * i }}
              className="glass-panel" 
              style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontSize: '1.125rem' }}>{res.title}</h4>
                <div style={{ padding: '0.25rem 0.75rem', background: 'rgba(0, 242, 96, 0.1)', color: 'var(--accent-green)', borderRadius: 20, fontSize: '0.875rem', fontWeight: 600 }}>{res.status}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem' }}>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Score</div>
                  <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-blue)' }}>{res.score}</div>
                </div>
                <button className="btn btn-secondary" onClick={() => navigate(`/result/${res.id}`)}>View Details</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
