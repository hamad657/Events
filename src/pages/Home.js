import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = ({ isLoggedIn }) => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="hero-content">
        <h1>Welcome to EventHub</h1>
        <p>
          Discover amazing coding events, hackathons, and tech competitions. 
          Register for your favorite events and boost your skills with like-minded developers.
          Join our vibrant community and take your tech career to the next level!
        </p>
        
        {isLoggedIn ? (
          <button 
            className="view-events-btn"
            onClick={() => navigate('/events')}
          >
            Explore Events
          </button>
        ) : (
          <div className="login-required">
            <h2>Join Our Community!</h2>
            <p>Please login to explore and register for amazing events</p>
            <button 
              className="view-events-btn"
              onClick={() => navigate('/login')}
            >
              Login to Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;