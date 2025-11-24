import React from 'react';
import './StudentDashboard.css';

const StudentDashboard = () => {
  // Mock data for dashboard
  const upcomingExams = [
    { id: 1, name: 'MHT-CET Engineering', date: 'June 5, 2025', duration: '3 hours', status: 'Scheduled' },
    { id: 2, name: 'MHT-CET Medical', date: 'June 15, 2025', duration: '3 hours', status: 'Registration Open' }
  ];

  const recentResults = [
    { id: 1, exam: 'Physics Mock Test 1', score: '85/100', percentage: '85%', date: 'May 10, 2025' },
    { id: 2, exam: 'Mathematics Mock Test 1', score: '78/100', percentage: '78%', date: 'May 12, 2025' }
  ];

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Welcome back, Student!</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Upcoming Exams</h3>
          <div className="exam-list">
            {upcomingExams.map(exam => (
              <div key={exam.id} className="exam-item">
                <h4>{exam.name}</h4>
                <p>Date: {exam.date}</p>
                <p>Duration: {exam.duration}</p>
                <p>Status: <span className={`status ${exam.status.toLowerCase().replace(' ', '-')}`}>{exam.status}</span></p>
                <button className="btn btn-primary">View Details</button>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Recent Results</h3>
          <div className="results-list">
            {recentResults.map(result => (
              <div key={result.id} className="result-item">
                <h4>{result.exam}</h4>
                <p>Score: {result.score}</p>
                <p>Percentage: {result.percentage}</p>
                <p>Date: {result.date}</p>
                <button className="btn btn-secondary">View Report</button>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Quick Actions</h3>
          <div className="quick-actions">
            <button className="action-btn">Take Mock Test</button>
            <button className="action-btn">View Schedule</button>
            <button className="action-btn">Download Admit Card</button>
            <button className="action-btn">Update Profile</button>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Exam Instructions</h3>
          <div className="instructions">
            <p>1. Arrive at least 30 minutes before the exam</p>
            <p>2. Bring valid ID proof</p>
            <p>3. No electronic devices allowed in exam hall</p>
            <p>4. Follow all proctoring guidelines</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;