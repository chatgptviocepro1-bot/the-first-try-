import React from 'react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      <section className="hero">
        <h1>Welcome to CBT Exam Portal</h1>
        <p>Take your exams online with our secure and reliable platform</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">Login</button>
          <button className="btn btn-secondary">Register</button>
        </div>
      </section>
      
      <section className="features">
        <h2>Key Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Secure Exams</h3>
            <p>Advanced proctoring and security measures to ensure fair examination</p>
          </div>
          <div className="feature-card">
            <h3>Real-time Results</h3>
            <p>Get instant results and performance analysis after completing exams</p>
          </div>
          <div className="feature-card">
            <h3>Practice Tests</h3>
            <p>Take mock tests to prepare for your actual examination</p>
          </div>
        </div>
      </section>
      
      <section className="upcoming-exams">
        <h2>Upcoming Exams</h2>
        <div className="exam-list">
          <div className="exam-item">
            <h3>MHT-CET Engineering</h3>
            <p>Date: June 1-10, 2025</p>
            <p>Duration: 3 hours</p>
          </div>
          <div className="exam-item">
            <h3>MHT-CET Medical</h3>
            <p>Date: June 15-20, 2025</p>
            <p>Duration: 3 hours</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;