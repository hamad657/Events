import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ThankYou = () => {
  const navigate = useNavigate();
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    // Create confetti effect
    const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDelay: Math.random() * 5,
      size: Math.random() * 10 + 5,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`
    }));
    setConfetti(confettiPieces);

    // Auto redirect after 10 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 10000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="thank-you">
      {/* Confetti */}
      {confetti.map(piece => (
        <div
          key={piece.id}
          className="confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.animationDelay}s`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            background: piece.color
          }}
        />
      ))}
      
      <div className="thank-you-content">
        <div className="success-icon">🎉</div>
        <h1>Thank You!</h1>
        <p>Your registration has been successfully submitted.</p>
        <p>We've sent a confirmation email with event details.</p>
        <p style={{ fontSize: '1rem', opacity: 0.8, marginTop: '1rem' }}>
          You'll be redirected to home page in 10 seconds...
        </p>
        <button 
          className="back-home-btn"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;