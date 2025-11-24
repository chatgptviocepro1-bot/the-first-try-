import React, { useState, useEffect } from 'react';
import './ExamPage.css';

const ExamPage = () => {
  // Mock exam data
  const [examData] = useState({
    id: 1,
    title: 'MHT-CET Engineering Mock Test',
    duration: 180, // in minutes
    totalQuestions: 150,
    subjects: ['Physics', 'Chemistry', 'Mathematics']
  });

  // Mock questions data
  const [questions] = useState([
    {
      id: 1,
      question: 'What is the SI unit of force?',
      options: ['Newton', 'Joule', 'Watt', 'Pascal'],
      type: 'mcq',
      subject: 'Physics'
    },
    {
      id: 2,
      question: 'What is the chemical formula for water?',
      options: ['H2O', 'CO2', 'NaCl', 'O2'],
      type: 'mcq',
      subject: 'Chemistry'
    },
    {
      id: 3,
      question: 'What is the value of π (pi) approximately?',
      options: ['3.14', '3.16', '3.12', '3.18'],
      type: 'mcq',
      subject: 'Mathematics'
    }
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(examData.duration * 60); // in seconds
  const [showTimer, setShowTimer] = useState(true);
  const [examStarted, setExamStarted] = useState(false);
  const [examCompleted, setExamCompleted] = useState(false);

  // Timer effect
  useEffect(() => {
    let timer;
    if (examStarted && timeLeft > 0 && !examCompleted) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleExamComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, timeLeft, examCompleted]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId, optionIndex) => {
    setAnswers({
      ...answers,
      [questionId]: optionIndex
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleQuestionJump = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleExamComplete = () => {
    setExamCompleted(true);
    // In a real application, you would submit the exam here
    console.log('Exam completed with answers:', answers);
  };

  const startExam = () => {
    setExamStarted(true);
  };

  const currentQuestion = questions[currentQuestionIndex];

  if (!examStarted) {
    return (
      <div className="exam-start-container">
        <div className="exam-instructions">
          <h2>{examData.title}</h2>
          <div className="exam-details">
            <p><strong>Duration:</strong> {examData.duration} minutes</p>
            <p><strong>Total Questions:</strong> {examData.totalQuestions}</p>
            <p><strong>Subjects:</strong> {examData.subjects.join(', ')}</p>
          </div>
          <div className="instructions">
            <h3>Instructions:</h3>
            <ul>
              <li>Read all questions carefully before answering</li>
              <li>Each question has only one correct answer</li>
              <li>Once you submit the exam, you cannot go back</li>
              <li>Do not refresh the page during the exam</li>
              <li>You can navigate between questions using the question palette</li>
            </ul>
          </div>
          <button className="btn btn-primary" onClick={startExam}>Start Exam</button>
        </div>
      </div>
    );
  }

  if (examCompleted) {
    return (
      <div className="exam-completed">
        <h2>Exam Completed!</h2>
        <p>Thank you for taking the exam. Your responses have been submitted.</p>
        <button className="btn btn-primary" onClick={() => window.location.href = '/dashboard'}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="exam-container">
      <div className="exam-header">
        <div className="exam-title">{examData.title}</div>
        {showTimer && (
          <div className="timer">
            <span className={timeLeft < 600 ? 'time-warning' : ''}>
              Time Left: {formatTime(timeLeft)}
            </span>
          </div>
        )}
      </div>

      <div className="exam-body">
        <div className="question-section">
          <div className="question-header">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span>Subject: {currentQuestion.subject}</span>
          </div>
          
          <div className="question-content">
            <h3>{currentQuestion.question}</h3>
            <div className="options">
              {currentQuestion.options.map((option, index) => (
                <div 
                  key={index} 
                  className={`option ${answers[currentQuestion.id] === index ? 'selected' : ''}`}
                  onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}.</span>
                  <span className="option-text">{option}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="question-navigation">
            <button 
              className="btn btn-secondary" 
              onClick={handlePreviousQuestion} 
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </button>
            {currentQuestionIndex < questions.length - 1 ? (
              <button 
                className="btn btn-primary" 
                onClick={handleNextQuestion}
              >
                Next
              </button>
            ) : (
              <button 
                className="btn btn-success" 
                onClick={handleExamComplete}
              >
                Submit Exam
              </button>
            )}
          </div>
        </div>

        <div className="question-palette">
          <h3>Question Palette</h3>
          <div className="question-list">
            {questions.map((_, index) => (
              <button
                key={index}
                className={`question-btn ${index === currentQuestionIndex ? 'current' : ''} ${
                  answers[questions[index].id] !== undefined ? 'answered' : 'unanswered'
                }`}
                onClick={() => handleQuestionJump(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <div className="legend">
            <div className="legend-item">
              <div className="legend-color unanswered"></div>
              <span>Unanswered</span>
            </div>
            <div className="legend-item">
              <div className="legend-color answered"></div>
              <span>Answered</span>
            </div>
            <div className="legend-item">
              <div className="legend-color current"></div>
              <span>Current</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPage;