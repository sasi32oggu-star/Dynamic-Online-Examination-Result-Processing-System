import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, Award, Target, CheckCircle, XCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const ResultView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Dashboard', path: '/student', icon: <Target size={20} /> },
  ];

  const pieData = [
    { name: 'Correct', value: 35, color: '#00F260' },
    { name: 'Incorrect', value: 10, color: '#FE0045' },
    { name: 'Skipped', value: 5, color: '#FF7B00' },
  ];

  const barData = [
    { subject: 'Algorithms', score: 85 },
    { subject: 'Data Structs', score: 92 },
    { subject: 'Databases', score: 78 },
    { subject: 'Networks', score: 65 }
  ];

  const handleDownload = () => {
    alert("Generating PDF Report... Download initiated.");
    // In a real app this would trigger pdf generation
  };

  return (
    <div className="app-layout">
      <Sidebar menuItems={menuItems} title="Results Portal" />
      <div className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--accent-blue)', marginBottom: '1rem' }} onClick={() => navigate('/student')}>
              <ArrowLeft size={16} /> Back to Dashboard
            </span>
            <Header title="Exam Results & Analytics" />
          </div>
          <button className="btn btn-primary" onClick={handleDownload} style={{ padding: '0.75rem 1.5rem' }}>
            <Download size={18} /> Download Report
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', marginBottom: '2rem' }}>
          {/* Summary Card */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'rgba(0, 242, 96, 0.1)', border: '4px solid var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: '0 0 30px rgba(0, 242, 96, 0.3)' }}>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-primary)' }}>85%</div>
            </div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Outstanding!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>You passed Advanced Algorithms with top honors.</p>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(0, 242, 96, 0.1)', borderRadius: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-green)' }}><CheckCircle size={18} /> Correct</span>
                <span style={{ fontWeight: 700 }}>35</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(254, 0, 69, 0.1)', borderRadius: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-red)' }}><XCircle size={18} /> Incorrect</span>
                <span style={{ fontWeight: 700 }}>10</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255, 123, 0, 0.1)', borderRadius: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-orange)' }}><AlertCircle size={18} /> Skipped</span>
                <span style={{ fontWeight: 700 }}>5</span>
              </div>
            </div>
          </motion.div>

          {/* Charts Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Target size={20} color="var(--accent-blue)" /> Category Performance
              </h3>
              <div style={{ height: 250, width: '100%' }}>
                <ResponsiveContainer>
                  <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="subject" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
                    <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: 8 }} />
                    <Bar dataKey="score" fill="var(--accent-blue)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={20} color="var(--accent-purple)" /> Time Analysis vs Accuracy
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ width: 140, height: 140 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={4} dataKey="value" stroke="none">
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Avg. Time per Question</span>
                      <span style={{ fontWeight: 600 }}>45 Sec</span>
                    </div>
                    <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
                      <div style={{ width: '60%', height: '100%', background: 'var(--accent-purple)', borderRadius: 3 }}></div>
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>AI Proctoring Events</span>
                      <span style={{ fontWeight: 600 }}>0 Detected</span>
                    </div>
                    <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
                      <div style={{ width: '0%', height: '100%', background: 'var(--accent-red)', borderRadius: 3 }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResultView;
