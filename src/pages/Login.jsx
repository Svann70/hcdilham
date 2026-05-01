import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, User, GraduationCap } from 'lucide-react';
import './pages.css';

const Login = () => {
  const [role, setRole] = useState('student');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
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

        <form onSubmit={handleLogin} className="delay-2">
          <div className="input-group">
            <label className="input-label">Identitas</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="NIM atau NIP Anda" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">Kata Sandi</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="Masukkan kata sandi" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary login-submit">
            Masuk ke Sistem <LogIn size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
