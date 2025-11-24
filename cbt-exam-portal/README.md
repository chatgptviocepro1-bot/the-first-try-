# CBT Exam Portal

A comprehensive Computer-Based Test (CBT) exam portal similar to MHT-CET, built with React and Vite.

## Features

### Student Features
- **User Registration & Authentication**: Secure sign up and login system
- **Dashboard**: Personalized dashboard with upcoming exams and results
- **Exam Interface**: Full-featured exam interface with timer, question navigation, and answer saving
- **Result Management**: Detailed results with subject-wise performance and analytics
- **Practice Tests**: Mock tests for exam preparation

### Admin Features
- **Admin Dashboard**: Comprehensive admin panel with statistics and analytics
- **Exam Management**: Create and manage exams with questions and settings
- **User Management**: Manage student accounts and verifications
- **Result Analysis**: View and analyze exam results across all participants

### Technical Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Timer Functionality**: Real-time countdown timer during exams
- **Question Navigation**: Move between questions with question palette
- **Auto-Save**: Answers are automatically saved as you progress
- **Performance Analytics**: Detailed performance analysis and reporting

## Project Structure

```
src/
├── components/     # Reusable UI components
├── containers/     # Container components (not used yet)
├── pages/          # Page components for different routes
├── utils/          # Utility functions (not used yet)
├── contexts/       # React context providers (not used yet)
├── styles/         # Global styles (not used yet)
└── App.jsx         # Main application component with routing
```

## Pages Included

- **Home Page**: Landing page with exam information
- **Login Page**: User authentication
- **Register Page**: User registration
- **Student Dashboard**: Student's main dashboard
- **Exam Page**: Main exam interface with timer and navigation
- **Result Page**: Detailed results with performance analysis
- **Admin Dashboard**: Administrative panel

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to the URL provided in the terminal.

## Planned Enhancements

- Backend integration with Node.js/Express
- Database integration (MongoDB/PostgreSQL)
- User authentication with JWT
- Real-time proctoring features
- Payment integration
- Advanced analytics and reporting
- Question bank management
- Exam scheduling system

## Technology Stack

- **Frontend**: React, Vite
- **Styling**: CSS Modules, Responsive Design
- **Routing**: React Router DOM
- **State Management**: React Hooks
- **Build Tool**: Vite
