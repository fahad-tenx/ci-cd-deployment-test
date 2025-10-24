import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './components/admin/AdminDashboard';
import UserDashboard from './components/user/UserDashboard';
import { getAppConfig } from './utils/config';
import './App.css';

function App() {
  const config = getAppConfig();
  
  return (
    <div className="App">
      <header className="App-header">
        <h1>CI/CD Test Project</h1>
        <p>Build Type: <strong>{config.buildType}</strong></p>
        <p>Environment: <strong>{config.environment}</strong></p>
      </header>
      
      <Router>
        <div className="app-content">
          {config.buildType === 'admin' ? (
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          ) : (
            <Routes>
              <Route path="/" element={<UserDashboard />} />
              <Route path="/user" element={<UserDashboard />} />
              <Route path="*" element={<Navigate to="/user" replace />} />
            </Routes>
          )}
        </div>
      </Router>
    </div>
  );
}

export default App;