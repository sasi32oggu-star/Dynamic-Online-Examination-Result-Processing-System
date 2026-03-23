import React, { useState, useRef, useEffect } from 'react';
import { Bell, User, ChevronDown, ChevronUp, Plus, HelpCircle, Settings, LogOut, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Header = ({ title }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header" style={{ position: 'relative' }}>
      <div>
        <h1 className="text-gradient" style={{ margin: 0, fontSize: '2rem' }}>{title}</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Welcome back to your dashboard.</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Bell size={24} color="var(--text-secondary)" />
          <span style={{
            position: 'absolute', top: -4, right: -4, 
            width: 10, height: 10, background: 'var(--accent-red)', 
            borderRadius: '50%', boxShadow: '0 0 8px var(--accent-red)'
          }}></span>
        </div>
        
        {/* Profile Dropdown Container */}
        <div ref={dropdownRef} style={{ position: 'relative' }}>
          {/* Profile Trigger Button */}
          <div 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', 
              background: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem 1rem', paddingRight: '0.75rem',
              borderRadius: 30, border: '1px solid var(--glass-border)',
              transition: 'all 0.2s',
            }}
          >
            <span style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>gvkhf</span>
            <div style={{ 
              width: 32, height: 32, borderRadius: '50%', 
              background: '#B224EF', display: 'flex', alignItems: 'center', 
              justifyContent: 'center', color: '#fff', fontWeight: 600, fontSize: '1rem' 
            }}>
              G
            </div>
            {dropdownOpen ? <ChevronUp size={16} color="var(--text-secondary)" /> : <ChevronDown size={16} color="var(--text-secondary)" />}
          </div>

          {/* Expanded Dropdown Panel */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: 'absolute', top: 'calc(100% + 12px)', right: 0,
                  width: 280, background: '#111216',
                  borderRadius: 16, border: '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.5)', zIndex: 50,
                  padding: '1.5rem 0',
                  display: 'flex', flexDirection: 'column'
                }}
              >
                {/* Header Info */}
                <div style={{ padding: '0 1.5rem', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: '1.125rem', marginBottom: '0.2rem' }}>gvkhf</div>
                  <div style={{ color: '#00D1FF', fontSize: '0.75rem', letterSpacing: '0.5px', textTransform: 'uppercase', fontWeight: 600 }}>SASI3OOGGU@GMAIL.COM</div>
                </div>

                <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', width: '100%', margin: '0.5rem 0' }} />

                {/* Primary Actions */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <DropdownItem icon={<User size={18} />} label="My Profile" />
                  <DropdownItem icon={<Settings size={18} />} label="Settings" />
                </div>

                <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', width: '100%', margin: '0.5rem 0' }} />

                {/* Danger Actions */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <DropdownItem 
                    icon={<LogOut size={18} />} 
                    label="Log Out" 
                    danger 
                    onClick={() => navigate('/login')} 
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

const DropdownItem = ({ icon, label, danger, onClick }) => {
  return (
    <div 
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        padding: '0.75rem 1.5rem', cursor: 'pointer',
        color: danger ? '#FE0045' : 'var(--text-secondary)',
        transition: 'background 0.2s, color 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
        if (!danger) e.currentTarget.style.color = '#fff';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        if (!danger) e.currentTarget.style.color = 'var(--text-secondary)';
      }}
    >
      {icon}
      <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{label}</span>
    </div>
  );
};

export default Header;
