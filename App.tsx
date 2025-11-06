import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ApiProvider } from './context/ApiContext';
import Navigation from './components/common/Navigation';
import Login from './components/auth/Login';
import Dashboard from './components/dashboard/Dashboard';
import Workouts from './components/workouts/Workouts';
import Nutrition from './components/nutrition/Nutrition';
import Profile from './components/profile/Profile';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Container fluid className="auth-container">
        <div className="row min-vh-100">
          <div className="col-md-6 d-none d-md-flex auth-left">
            <div className="d-flex align-items-center justify-content-center w-100 p-5 text-white">
              <div>
                <h1 className="display-4 fw-bold">
                  <i className="fas fa-heartbeat me-3"></i>
                  FitTrack
                </h1>
                <p className="lead">Your complete health and fitness tracking solution</p>
                <ul className="list-unstyled mt-4">
                  <li className="mb-2">
                    <i className="fas fa-check-circle me-2"></i>
                    Track workouts and nutrition
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check-circle me-2"></i>
                    Monitor your progress
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check-circle me-2"></i>
                    Achieve your fitness goals
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6 d-flex align-items-center justify-content-center">
            <div className="w-100" style={{ maxWidth: '400px' }}>
              <Login />
            </div>
          </div>
        </div>
      </Container>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'workouts':
        return <Workouts />;
      case 'nutrition':
        return <Nutrition />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        <Container fluid>
          {renderContent()}
        </Container>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ApiProvider>
        <AppContent />
      </ApiProvider>
    </AuthProvider>
  );
};

export default App;