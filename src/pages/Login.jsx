import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, User, GraduationCap } from 'lucide-react';
import './pages.css';

const Login = () => {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'student') {
      navigate('/student');
    } else {
      navigate('/facilitator');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="panel login-card animate-in">
        <div className="login-header">
          <div className="logo-container">
            <GraduationCap size={28} strokeWidth={1.5} />
          </div>
          <h1 className="login-title">UniFeed.</h1>
          <p className="login-subtitle">Sistem Feedback Mahasiswa Terintegrasi</p>
        </div>

        <div className="role-selector delay-1">
          <button 
            className={`role-btn ${role === 'student' ? 'active' : ''}`}
            onClick={() => setRole('student')}
            type="button"
          >
            <User size={16} /> Mahasiswa
          </button>
          <button 
            className={`role-btn ${role === 'facilitator' ? 'active' : ''}`}
            onClick={() => setRole('facilitator')}
            type="button"
          >
            <GraduationCap size={16} /> Fasilitator
          </button>
        </div>

        <div className="delay-2" style={{ marginTop: '20px' }}>
          <button onClick={handleLogin} className="btn-primary login-submit">
            Masuk ke Sistem <LogIn size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
