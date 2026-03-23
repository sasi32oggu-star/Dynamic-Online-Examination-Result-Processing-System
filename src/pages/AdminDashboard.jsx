import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { Users, ShieldCheck, Activity, Database, AlertTriangle, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const menuItems = [
    { label: 'System Overview', path: '/admin', icon: <Activity size={20} /> },
    { label: 'User Management', path: '/admin/users', icon: <Users size={20} /> },
    { label: 'Security Logs', path: '/admin/security', icon: <ShieldCheck size={20} /> },
    { label: 'Database Status', path: '/admin/database', icon: <Database size={20} /> },
  ];

  const systemData = [
    { time: '10:00', users: 1200, latency: 45 },
    { time: '11:00', users: 1800, latency: 55 },
    { time: '12:00', users: 2400, latency: 60 },
    { time: '13:00', users: 1500, latency: 40 },
    { time: '14:00', users: 3100, latency: 85 },
    { time: '15:00', users: 2800, latency: 65 },
  ];

  const recentAlerts = [
    { type: 'Cheating Attempt', user: 'ID-4592', details: 'Multiple browser tabs detected', time: '2 mins ago', level: 'High' },
    { type: 'High Latency', user: 'System', details: 'Database connection delay > 100ms', time: '15 mins ago', level: 'Medium' },
    { type: 'Failed Login', user: 'admin_test', details: '5 consecutive failed attempts', time: '1 hour ago', level: 'Low' },
  ];

  return (
    <div className="app-layout">
      <Sidebar menuItems={menuItems} title="Admin Portal" />
      <div className="main-content">
        <Header title="System Monitoring" />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {[
            { label: 'Active Concurrent Users', value: '3,104', change: '+12%', color: 'var(--accent-blue)', icon: <Users size={24} /> },
            { label: 'System Uptime', value: '99.99%', change: 'All Good', color: 'var(--accent-green)', icon: <Monitor size={24} /> },
            { label: 'Proctoring Flags', value: '47', change: '-5%', color: 'var(--accent-red)', icon: <ShieldCheck size={24} /> },
            { label: 'DB Query Load', value: '450/s', change: 'Stable', color: 'var(--accent-purple)', icon: <Database size={24} /> }
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, background: stat.color, filter: 'blur(50px)', opacity: 0.15 }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{stat.label}</span>
                <span style={{ color: stat.color }}>{stat.icon}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stat.value}</span>
                <span style={{ color: stat.color, fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 600 }}>{stat.change}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Live Network Graph */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={20} color="var(--accent-blue)" /> Platform Traffic & Latency
            </h3>
            <div style={{ height: 300, width: '100%' }}>
              <ResponsiveContainer>
                <LineChart data={systemData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="var(--accent-purple)" tick={{ fill: 'var(--accent-purple)' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: 8 }} />
                  <Line yAxisId="left" type="monotone" dataKey="users" stroke="var(--accent-blue)" strokeWidth={3} dot={{ r: 4, fill: 'var(--accent-blue)' }} activeDot={{ r: 8 }} shadow="0 0 10px var(--accent-blue)" />
                  <Line yAxisId="right" type="monotone" dataKey="latency" stroke="var(--accent-purple)" strokeWidth={3} dot={false} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--accent-blue)' }}></span> Users Online</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--accent-purple)' }}></span> Latency (ms)</div>
            </div>
          </motion.div>

          {/* Security Alerts */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertTriangle size={20} color="var(--accent-red)" /> System Alerts
            </h3>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
              {recentAlerts.map((alert, idx) => (
                <div key={idx} style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: 8, borderLeft: `4px solid ${alert.level === 'High' ? 'var(--accent-red)' : alert.level === 'Medium' ? 'var(--accent-orange)' : 'var(--text-secondary)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{alert.type}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{alert.time}</span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{alert.details}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(255, 255, 255, 0.1)', padding: '0.2rem 0.6rem', borderRadius: 12 }}>User: {alert.user}</span>
                    <button style={{ background: 'none', border: 'none', color: 'var(--accent-blue)', cursor: 'pointer', fontSize: '0.875rem' }}>Investigate</button>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn btn-secondary" style={{ marginTop: '1.5rem', width: '100%' }}>View Full Logs</button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
