import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Zap, LogOut } from 'lucide-react';

const Sidebar = ({ menuItems, title = "DynamicExam" }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="sidebar" style={{ minHeight: '100vh', position: 'sticky', top: 0 }}>
      <div className="sidebar-logo" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
        <Zap color="#00F2FE" size={24} />
        {title}
      </div>

      <div style={{ flex: 1 }}>
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            {item.label}
          </div>
        ))}
      </div>

      <div className="nav-item" onClick={() => navigate('/login')} style={{ marginTop: 'auto', color: 'var(--accent-red)' }}>
        <LogOut size={20} style={{ marginRight: '1rem' }} />
        Logout
      </div>
    </div>
  );
};

export default Sidebar;
