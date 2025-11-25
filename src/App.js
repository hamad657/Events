import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Home from './pages/Home';
import Events from './pages/Events';
import About from './pages/About';
import ThankYou from './pages/ThankYou';
import { useAuth } from './hooks/useAuth';
import './App.css';

function App() {
  const { isLoggedIn, user, login, logout } = useAuth();

  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <div className="App">
        <Navbar isLoggedIn={isLoggedIn} onLogout={logout} user={user} />
        <Routes>
          <Route 
            path="/login" 
            element={!isLoggedIn ? <Login onLogin={login} /> : <Navigate to="/" />} 
          />
          <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
          <Route 
            path="/events" 
            element={
              <ProtectedRoute>
                <Events />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/about" 
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/thank-you" 
            element={
              <ProtectedRoute>
                <ThankYou />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;