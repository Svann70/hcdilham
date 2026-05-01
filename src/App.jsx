import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import FeedbackForm from './pages/FeedbackForm';
import FacilitatorDashboard from './pages/FacilitatorDashboard';
import './index.css';
import './pages/pages.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/feedback/:id" element={<FeedbackForm />} />
          <Route path="/facilitator" element={<FacilitatorDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
