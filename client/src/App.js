import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import StudentsPage from './pages/StudentsPage';
import SummaryPage from './pages/SummaryPage';
import { AuthProvider, useAuth } from './context/AuthContext';

const Protected = ({ children }) => {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <div className="navbar">
      <div className="brand"><Link to="/">Student Attendance Dashboard</Link></div>
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <Link to="/students" className="btn" style={{padding:'8px 12px'}}>Students</Link>
        <Link to="/summary" className="btn" style={{padding:'8px 12px'}}>Summary</Link>
        {user && <span style={{color:'#aab5ff'}}>Hi, {user.name.split(' ')[0]}</span>}
        <button className="btn" onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/students" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/students" element={<Protected><StudentsPage /></Protected>} />
        <Route path="/summary" element={<Protected><SummaryPage /></Protected>} />
        <Route path="*" element={<div className="container"><div className="card">Not Found</div></div>} />
      </Routes>
    </AuthProvider>
  );
}
