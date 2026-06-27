import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { Reports } from './pages/Reports';
import { AIAssistant } from './pages/AIAssistant';
import { Team } from './pages/Team';
import { Login } from './pages/Login';
import { ProfileSetup } from './pages/ProfileSetup';

function PrivateRoute({ children, requireSetup = true }) {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  
  // If the route requires setup but user hasn't completed it, redirect to setup
  if (requireSetup && !user.profileSetupComplete) {
    return <Navigate to="/setup" />;
  }
  
  // If the user is on /setup but ALREADY completed it, redirect to dashboard
  if (!requireSetup && user.profileSetupComplete) {
    return <Navigate to="/" />;
  }
  
  return (
    <>
      {children}
      {requireSetup && <Navigation />}
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background text-text-primary font-sans selection:bg-accent-blue/30 selection:text-white">
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/setup" element={
          <PrivateRoute requireSetup={false}>
            <ProfileSetup />
          </PrivateRoute>
        } />
        
        <Route path="/" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        
        <Route path="/reports" element={
          <PrivateRoute>
            <Reports />
          </PrivateRoute>
        } />
        
        <Route path="/ai-assistant" element={
          <PrivateRoute>
            <AIAssistant />
          </PrivateRoute>
        } />
        
        <Route path="/team" element={
          <PrivateRoute>
            <Team />
          </PrivateRoute>
        } />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
