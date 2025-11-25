import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About EventHub</h1>
        <p>Connecting developers through amazing tech events and competitions</p>
      </div>

      <div className="about-content">
        <div className="about-card">
          <h3>🚀 Our Mission</h3>
          <p>
            To create a vibrant community where tech enthusiasts can connect, learn, 
            and showcase their skills through engaging events and competitions that 
            foster growth and innovation.
          </p>
        </div>

        <div className="about-card">
          <h3>💡 Our Vision</h3>
          <p>
            We envision a world where every developer has access to quality learning 
            opportunities and can showcase their talents through well-organized, 
            challenging, and rewarding tech events.
          </p>
        </div>

        <div className="about-card">
          <h3>🌟 What We Do</h3>
          <p>
            We organize coding competitions, hackathons, workshops, and networking 
            events that help developers grow their skills and connect with like-minded 
            individuals in the tech community.
          </p>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-number">50+</div>
          <div className="stat-label">Events Hosted</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">10K+</div>
          <div className="stat-label">Developers</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">15+</div>
          <div className="stat-label">Countries</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">95%</div>
          <div className="stat-label">Satisfaction Rate</div>
        </div>
      </div>

      <div className="about-bottom-cards">
        <div className="about-card">
          <h3>🎯 Why Choose Us?</h3>
          <p>
            We provide carefully curated events with real-world challenges, 
            expert mentorship, and valuable networking opportunities that 
            help you grow both personally and professionally.
          </p>
        </div>

        <div className="about-card">
          <h3>🤝 Community First</h3>
          <p>
            Our platform is built around community. We believe in collaborative 
            learning and creating opportunities for developers to learn from 
            each other and build meaningful connections.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;