import { useNavigate } from 'react-router-dom';
import { Bell, Calendar, CheckCircle2, ChevronRight, LogOut } from 'lucide-react';

const mockMeetings = [
  { id: 1, course: 'Interaksi Manusia & Komputer', meeting: 'Pertemuan 5', date: '12 Okt 2026', status: 'pending' },
  { id: 2, course: 'Rekayasa Perangkat Lunak', meeting: 'Pertemuan 4', date: '10 Okt 2026', status: 'completed' },
  { id: 3, course: 'Sistem Basis Data', meeting: 'Pertemuan 6', date: '14 Okt 2026', status: 'pending' },
];

const StudentDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-in">
      <header className="dashboard-header">
        <div className="user-profile">
          <div className="avatar">AS</div>
          <div className="user-info">
            <h2>Andi Saputra</h2>
            <p>12345678 • Sistem Informasi</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="notification-bell">
            <Bell size={18} strokeWidth={1.5} />
            <span className="indicator"></span>
          </button>
          <button className="btn-outline" onClick={() => navigate('/login')}>
            <LogOut size={14} /> Keluar
          </button>
        </div>
      </header>

      <div className="delay-1" style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>Feedback Kelas</h1>
        <p style={{ color: 'var(--text-muted)' }}>Selesaikan feedback untuk membuka materi pertemuan selanjutnya.</p>
      </div>

      <div className="meetings-grid delay-2">
        {mockMeetings.map((item) => (
          <div key={item.id} className="panel meeting-card">
            <div className="meeting-header">
              <div>
                <h3 className="course-title">{item.course}</h3>
                <div className="meeting-meta">
                  <Calendar size={14} strokeWidth={1.5} /> {item.meeting} • {item.date}
                </div>
              </div>
              {item.status === 'completed' ? (
                <span className="badge badge-success">Selesai</span>
              ) : (
                <span className="badge badge-warning">Belum</span>
              )}
            </div>

            <div className="action-row">
              {item.status === 'completed' ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)' }}>
                  <CheckCircle2 size={16} strokeWidth={1.5} />
                  <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>Terekam</span>
                </div>
              ) : (
                <button 
                  className="btn-primary" 
                  onClick={() => navigate(`/feedback/${item.id}`)}
                >
                  Isi Feedback <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
