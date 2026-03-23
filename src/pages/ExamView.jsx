import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, ShieldAlert, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
  { id: 1, text: "Which sorting algorithm has the best average-case performance?", options: ["Bubble Sort", "Quick Sort", "Insertion Sort", "Selection Sort"], correct: 1 },
  { id: 2, text: "What is the time complexity of searching in a balanced BST?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], correct: 2 },
  { id: 3, text: "Which data structure uses LIFO principle?", options: ["Queue", "Stack", "Tree", "Graph"], correct: 1 }
];

const ExamView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 mins
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (idx) => {
    setAnswers({ ...answers, [currentQ]: idx });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      navigate('/student');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="flex-center" style={{ minHeight: '100vh', flexDirection: 'column', gap: '2rem' }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
          <CheckCircle size={80} color="var(--accent-green)" />
        </motion.div>
        <h1 className="text-gradient">Exam Submitted Successfully!</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Analyzing results using AI...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header className="glass-panel flex-between" style={{ padding: '1rem 2rem', position: 'sticky', top: '1rem', zIndex: 10 }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Advanced Algorithms - Midterm</h2>
          <div style={{ color: 'var(--accent-red)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
            <ShieldAlert size={16} /> AI Proctoring Active
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: timeLeft < 300 ? 'var(--accent-red)' : 'var(--text-primary)' }}>
            <Clock size={24} /> {formatTime(timeLeft)}
          </div>
          <button className="btn btn-primary" onClick={handleSubmit}>Finish & Submit</button>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '2rem', flex: 1 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-panel"
              style={{ padding: '3rem', flex: 1 }}
            >
              <div style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Question {currentQ + 1} of {questions.length}
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '3rem', lineHeight: 1.4 }}>
                {questions[currentQ].text}
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {questions[currentQ].options.map((opt, idx) => (
                  <div 
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    style={{ 
                      padding: '1.25rem 2rem', 
                      borderRadius: 12, 
                      cursor: 'pointer',
                      border: `2px solid ${answers[currentQ] === idx ? 'var(--accent-blue)' : 'var(--glass-border)'}`,
                      background: answers[currentQ] === idx ? 'rgba(0, 242, 254, 0.1)' : 'var(--bg-secondary)',
                      fontSize: '1.125rem',
                      transition: 'all 0.2s',
                    }}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 1rem' }}>
            <button 
              className="btn btn-secondary" 
              disabled={currentQ === 0}
              onClick={() => setCurrentQ(prev => prev - 1)}
            >
              <ChevronLeft /> Previous
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => currentQ === questions.length - 1 ? handleSubmit() : setCurrentQ(prev => prev + 1)}
            >
              {currentQ === questions.length - 1 ? 'Submit' : 'Next Question'} <ChevronRight />
            </button>
          </div>
        </div>

        <div className="glass-panel" style={{ width: 300, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', alignSelf: 'flex-start' }}>
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Question Navigator</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
              {questions.map((_, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setCurrentQ(idx)}
                  style={{
                    aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: 8, cursor: 'pointer', fontWeight: 600,
                    background: answers[idx] !== undefined ? 'var(--accent-blue)' : 'var(--bg-secondary)',
                    color: answers[idx] !== undefined ? '#000' : 'var(--text-secondary)',
                    border: currentQ === idx ? '2px solid #fff' : '1px solid var(--glass-border)'
                  }}
                >
                  {idx + 1}
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ marginTop: 'auto' }}>
            <h4 style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>Proctoring Feed</h4>
            <div style={{ height: 160, background: '#000', borderRadius: 8, border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 8, left: 8, width: 8, height: 8, background: 'var(--accent-red)', borderRadius: '50%', boxShadow: '0 0 8px var(--accent-red)', animation: 'pulse 2s infinite' }}></div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Camera Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamView;
