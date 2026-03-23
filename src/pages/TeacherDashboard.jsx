import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { PlusCircle, FileText, CheckSquare, Users, Edit3, Trash2, Settings, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');

  const menuItems = [
    { label: 'Overview', path: '/teacher', icon: <BarChart2 size={20} /> },
  ];

  const recentExams = [
    { id: 1, title: 'Advanced Algorithms', status: 'Active', date: 'Oct 15, 2024', enrollees: 142 },
    { id: 2, title: 'Database Systems', status: 'Draft', date: 'Oct 18, 2024', enrollees: 0 },
    { id: 3, title: 'Machine Learning Basics', status: 'Completed', date: 'Oct 22, 2024', enrollees: 215 },
  ];

  const questionBank = [
    { id: 101, text: 'What is the time complexity of QuickSort?', type: 'Multiple Choice', difficulty: 'Hard' },
    { id: 102, text: 'Explain the CAP theorem.', type: 'Essay', difficulty: 'Medium' },
    { id: 103, text: 'Is TCP faster than UDP?', type: 'True/False', difficulty: 'Easy' },
  ];

  return (
    <div className="app-layout">
      <Sidebar menuItems={menuItems} title="Educator Portal" />
      <div className="main-content" style={{ display: 'flex', flexDirection: 'column' }}>
        <Header title={`Teacher Dashboard - ${activeTab}`} />
        
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
          {['Overview', 'Exam Management', 'Question Bank', 'Evaluations'].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'transparent', border: 'none', color: activeTab === tab ? 'var(--accent-blue)' : 'var(--text-secondary)',
                fontSize: '1rem', padding: '0.5rem 1rem', cursor: 'pointer', fontWeight: activeTab === tab ? 600 : 400,
                borderBottom: activeTab === tab ? '2px solid var(--accent-blue)' : '2px solid transparent',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, position: 'relative' }}>
          <AnimatePresence mode="wait">
            
            {activeTab === 'Overview' && (
              <motion.div key="overview" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                  {[
                    { label: 'Active Exams', value: '3', color: 'var(--accent-blue)', icon: <FileText size={24} /> },
                    { label: 'Total Questions', value: '1,284', color: 'var(--accent-purple)', icon: <CheckSquare size={24} /> },
                    { label: 'Pending Evaluations', value: '23', color: 'var(--accent-red)', icon: <Edit3 size={24} /> },
                    { label: 'Students Enrolled', value: '856', color: 'var(--accent-green)', icon: <Users size={24} /> }
                  ].map((stat, i) => (
                    <div key={i} className="glass-panel" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, background: stat.color, filter: 'blur(60px)', opacity: 0.15 }}></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>{stat.label}</span>
                        <span style={{ color: stat.color }}>{stat.icon}</span>
                      </div>
                      <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stat.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Exam Management' && (
              <motion.div key="exams" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h2 style={{ fontSize: '1.5rem' }}>Managed Exams</h2>
                  <button className="btn btn-primary"><PlusCircle size={18} /> Create New Exam</button>
                </div>
                <div className="glass-panel" style={{ overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                      <tr>
                        <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Exam Title</th>
                        <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Status</th>
                        <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Date Created</th>
                        <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Enrollees</th>
                        <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentExams.map((exam, idx) => (
                        <tr key={idx} style={{ borderTop: '1px solid var(--glass-border)', transition: 'background 0.2s' }}>
                          <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{exam.title}</td>
                          <td style={{ padding: '1rem 1.5rem' }}>
                            <span style={{ 
                              padding: '0.25rem 0.75rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600,
                              background: exam.status === 'Active' ? 'rgba(0, 242, 96, 0.1)' : exam.status === 'Draft' ? 'rgba(255, 123, 0, 0.1)' : 'rgba(178, 36, 239, 0.1)',
                              color: exam.status === 'Active' ? 'var(--accent-green)' : exam.status === 'Draft' ? 'var(--accent-orange)' : 'var(--accent-purple)'
                            }}>
                              {exam.status}
                            </span>
                          </td>
                          <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>{exam.date}</td>
                          <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>{exam.enrollees}</td>
                          <td style={{ padding: '1rem 1.5rem', textAlign: 'right', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}><Settings size={16} /></button>
                            <button className="btn btn-secondary" style={{ padding: '0.5rem', border: '1px solid var(--accent-red)', color: 'var(--accent-red)', borderRadius: '50%' }}><Trash2 size={16} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'Question Bank' && (
              <motion.div key="questions" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h2 style={{ fontSize: '1.5rem' }}>Question Management</h2>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-secondary"><Settings size={18} /> Randomized Generation Rules</button>
                    <button className="btn btn-primary"><PlusCircle size={18} /> Add Question</button>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {questionBank.map((q, idx) => (
                    <div key={idx} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '1.125rem', marginBottom: '0.5rem', fontWeight: 500 }}>{q.text}</div>
                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem' }}>
                          <span style={{ color: 'var(--accent-blue)' }}>{q.type}</span>
                          <span style={{ color: q.difficulty === 'Hard' ? 'var(--accent-red)' : q.difficulty === 'Medium' ? 'var(--accent-orange)' : 'var(--accent-green)' }}>{q.difficulty}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Edit</button>
                        <button className="btn btn-danger" style={{ padding: '0.5rem 1rem' }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Evaluations' && (
              <motion.div key="evaluations" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div className="flex-center" style={{ height: 300, flexDirection: 'column', gap: '1rem' }}>
                  <Edit3 size={48} color="var(--text-secondary)" />
                  <h3 style={{ color: 'var(--text-secondary)' }}>You have no pending essay evaluations.</h3>
                </div>
              </motion.div>
            )}
            
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default TeacherDashboard;
