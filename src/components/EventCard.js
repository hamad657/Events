import React, { useState } from 'react';
import RegisterForm from './RegisterForm';

const EventCard = ({ event }) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div className="event-card">
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src={event.image} alt={event.name} className="event-image" />
          {/* YEH EMOJI WALA DIV COMPLETELY REMOVE KAR DIYA GAYA HAI */}
        </div>
        <div className="event-content">
          <h3 className="event-title">{event.name}</h3>
          <div className="event-date">
            <span>📅</span>
            {event.date}
          </div>
          <div className="event-mode">
            <span>📍</span>
            {event.mode}
          </div>
          <p className="event-description">{event.description}</p>
          <button 
            className="register-btn"
            onClick={() => setShowForm(true)}
          >
            Register Now
          </button>
        </div>
      </div>

      {showForm && (
        <RegisterForm 
          event={event} 
          onClose={() => setShowForm(false)}
        />
      )}
    </>
  );
};

export default EventCard;