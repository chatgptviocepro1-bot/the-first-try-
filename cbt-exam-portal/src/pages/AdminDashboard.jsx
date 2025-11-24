import React from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  // Mock data for admin dashboard
  const stats = {
    totalStudents: 1250,
    totalExams: 25,
    totalResults: 890,
    pendingVerifications: 45
  };

  const recentActivities = [
    { id: 1, action: 'New student registered', user: 'John Doe', time: '2 minutes ago' },
    { id: 2, action: 'Exam scheduled', exam: 'MHT-CET Engineering', time: '15 minutes ago' },
    { id: 3, action: 'Result published', exam: 'Physics Mock Test', time: '1 hour ago' },
    { id: 4, action: 'Document verified', user: 'Jane Smith', time: '2 hours ago' }
  ];

  const upcomingExams = [
    { id: 1, name: 'MHT-CET Engineering', date: 'June 5, 2025', participants: 450 },
    { id: 2, name: 'MHT-CET Medical', date: 'June 15, 2025', participants: 380 }
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, Administrator!</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <div className="stat-number">{stats.totalStudents}</div>
          <div className="stat-change">+12% from last month</div>
        </div>
        <div className="stat-card">
          <h3>Total Exams</h3>
          <div className="stat-number">{stats.totalExams}</div>
          <div className="stat-change">+3 new this month</div>
        </div>
        <div className="stat-card">
          <h3>Total Results</h3>
          <div className="stat-number">{stats.totalResults}</div>
          <div className="stat-change">+85 this week</div>
        </div>
        <div className="stat-card">
          <h3>Pending Verifications</h3>
          <div className="stat-number">{stats.pendingVerifications}</div>
          <div className="stat-change">Requires attention</div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Recent Activities</h2>
          <div className="activities-list">
            {recentActivities.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-content">
                  <p>{activity.action}</p>
                  {activity.user && <span className="activity-user">by {activity.user}</span>}
                  {activity.exam && <span className="activity-exam">for {activity.exam}</span>}
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Upcoming Exams</h2>
          <div className="exams-list">
            {upcomingExams.map(exam => (
              <div key={exam.id} className="exam-item">
                <div className="exam-info">
                  <h4>{exam.name}</h4>
                  <p>Date: {exam.date}</p>
                  <p>Expected Participants: {exam.participants}</p>
                </div>
                <div className="exam-actions">
                  <button className="btn btn-primary">View Details</button>
                  <button className="btn btn-secondary">Manage</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            <button className="action-card">
              <h4>Create New Exam</h4>
              <p>Set up a new examination</p>
            </button>
            <button className="action-card">
              <h4>Manage Students</h4>
              <p>View and manage student accounts</p>
            </button>
            <button className="action-card">
              <h4>View Reports</h4>
              <p>Generate and view analytics</p>
            </button>
            <button className="action-card">
              <h4>System Settings</h4>
              <p>Configure system parameters</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;