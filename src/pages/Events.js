import React from 'react';
import EventCard from '../components/EventCard';

const Events = () => {
  const events = [
    {
      id: 1,
      name: "Weekly JavaScript Challenge",
      date: "Every Monday, 6:00 PM",
      mode: "Online",
      description: "Join our weekly JavaScript coding challenges to sharpen your skills. Each week features new problems ranging from beginner to advanced level. Perfect for practicing algorithms and data structures.",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      name: "React Mini Hackathon",
      date: "March 15, 2024 - 9:00 AM",
      mode: "Online",
      description: "24-hour React hackathon to build innovative web applications. Perfect for React developers looking to showcase their skills and learn from industry experts.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      name: "Python Bug Fixing Contest",
      date: "March 20, 2024 - 3:00 PM",
      mode: "Online",
      description: "Test your debugging skills in this exciting Python bug fixing competition. Find and fix bugs in provided code snippets while learning best practices.",
      image: "https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/326277606/original/0e0aaf5f3a8eb4010769007a653607a7ec691bc5/fix-and-debug-your-python-code.png"
    },
    {
      id: 4,
      name: "UI Design Sprint",
      date: "March 25, 2024 - 10:00 AM",
      mode: "Online",
      description: "Learn and practice UI/UX design principles in this intensive 2-day design sprint. Create beautiful interfaces from scratch using modern tools.",
     image: "https://miro.medium.com/v2/resize:fit:2000/1*4Kb3C8sngMOg-_sN0au2GQ.png"
    },
    {
      id: 5,
      name: "SQL Query Challenge",
      date: "April 1, 2024 - 2:00 PM",
      mode: "Online",
      description: "Master SQL queries in this challenging competition. Solve complex database problems and optimize query performance with real-world datasets.",
image: "https://media.istockphoto.com/id/1800292591/photo/sql-structured-query-language-technology-concept-icon-virtual-screen.jpg?s=612x612&w=0&k=20&c=Natt2t_aFsr-KlPiMMQUPKIX6sbDb2hOTRhUFcSq6cA="    },
    {
      id: 6,
      name: "Graphic Design Workshop",
      date: "April 5, 2024 - 11:00 AM",
      mode: "Online",
      description: "Learn graphic design fundamentals and create stunning visuals using modern design tools and techniques. Perfect for beginners and intermediates.",
      image: "https://images.unsplash.com/photo-1564865878688-9a244444042a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="events-page">
      <h1>Upcoming Events</h1>
      <p style={{ 
        textAlign: 'center', 
        color: '#666', 
        fontSize: '1.2rem',
        marginBottom: '3rem',
        maxWidth: '600px',
        margin: '0 auto 3rem'
      }}>
        Discover amazing tech events and boost your skills with our curated competitions and workshops
      </p>
      <div className="events-grid">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default Events;