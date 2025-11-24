import React from 'react';
import './ResultPage.css';

const ResultPage = () => {
  // Mock result data
  const resultData = {
    examName: 'MHT-CET Engineering Mock Test',
    studentName: 'John Doe',
    rollNumber: 'MHT123456',
    score: 125,
    totalMarks: 150,
    percentage: 83.33,
    rank: 45,
    totalParticipants: 1200,
    subjects: [
      { name: 'Physics', score: 42, total: 50 },
      { name: 'Chemistry', score: 40, total: 50 },
      { name: 'Mathematics', score: 43, total: 50 }
    ],
    passStatus: 'Passed',
    examDate: 'May 15, 2025',
    timeTaken: '2 hours 45 minutes'
  };

  const getPerformanceColor = (percentage) => {
    if (percentage >= 90) return '#28a745'; // Green
    if (percentage >= 75) return '#28a745'; // Green
    if (percentage >= 60) return '#ffc107'; // Yellow
    return '#dc3545'; // Red
  };

  const performanceColor = getPerformanceColor(resultData.percentage);

  return (
    <div className="result-container">
      <div className="result-header">
        <h1>Exam Result</h1>
        <div className="result-summary">
          <div className="summary-card">
            <h3>Overall Score</h3>
            <div className="score-display">
              <span className="score">{resultData.score}</span>
              <span className="total">/ {resultData.totalMarks}</span>
            </div>
            <div className="percentage" style={{ color: performanceColor }}>
              {resultData.percentage}%
            </div>
          </div>
          <div className="summary-card">
            <h3>Rank</h3>
            <div className="rank-display">
              <span className="rank-number">{resultData.rank}</span>
              <span className="total-participants">/ {resultData.totalParticipants}</span>
            </div>
            <div className="pass-status">
              <span className={`status ${resultData.passStatus.toLowerCase()}`}>
                {resultData.passStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="result-details">
        <div className="exam-info">
          <h2>Exam Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Exam Name:</label>
              <span>{resultData.examName}</span>
            </div>
            <div className="info-item">
              <label>Student Name:</label>
              <span>{resultData.studentName}</span>
            </div>
            <div className="info-item">
              <label>Roll Number:</label>
              <span>{resultData.rollNumber}</span>
            </div>
            <div className="info-item">
              <label>Exam Date:</label>
              <span>{resultData.examDate}</span>
            </div>
            <div className="info-item">
              <label>Time Taken:</label>
              <span>{resultData.timeTaken}</span>
            </div>
          </div>
        </div>

        <div className="subject-wise-performance">
          <h2>Subject-wise Performance</h2>
          <div className="subject-grid">
            {resultData.subjects.map((subject, index) => (
              <div key={index} className="subject-card">
                <h3>{subject.name}</h3>
                <div className="subject-score">
                  <span className="score">{subject.score}</span>
                  <span className="total">/ {subject.total}</span>
                </div>
                <div className="percentage">
                  {((subject.score / subject.total) * 100).toFixed(1)}%
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${(subject.score / subject.total) * 100}%`,
                      backgroundColor: getPerformanceColor((subject.score / subject.total) * 100)
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="performance-analysis">
          <h2>Performance Analysis</h2>
          <div className="analysis-grid">
            <div className="analysis-card">
              <h3>Strengths</h3>
              <ul>
                <li>Strong performance in Mathematics</li>
                <li>Good understanding of Physics concepts</li>
              </ul>
            </div>
            <div className="analysis-card">
              <h3>Areas for Improvement</h3>
              <ul>
                <li>Need more practice in Chemistry</li>
                <li>Time management could be improved</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="result-actions">
        <button className="btn btn-primary">Download Certificate</button>
        <button className="btn btn-secondary">Download Detailed Report</button>
        <button className="btn btn-outline">Take Another Test</button>
      </div>
    </div>
  );
};

export default ResultPage;