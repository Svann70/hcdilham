import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, ChevronDown, ChevronUp } from 'lucide-react';
import './pages.css';

const coursesData = [
  {
    id: 'c1',
    name: 'Interaksi Manusia & Komputer',
    lecturer: 'Dr. Ilham Setiawan',
    meetings: [
      { id: 101, title: 'Pertemuan 1', status: 'completed' },
      { id: 102, title: 'Pertemuan 2', status: 'completed' },
      { id: 103, title: 'Pertemuan 3', status: 'pending' },
    ]
  },
  {
    id: 'c2',
    name: 'Rekayasa Perangkat Lunak',
    lecturer: 'Prof. Budi Santoso',
    meetings: [
      { id: 201, title: 'Pertemuan 1', status: 'completed' },
      { id: 202, title: 'Pertemuan 2', status: 'pending' },
    ]
  },
  {
    id: 'c3',
    name: 'Sistem Basis Data',
    lecturer: 'Siti Aminah, M.Kom',
    meetings: [
      { id: 301, title: 'Pertemuan 1', status: 'pending' },
    ]
  }
];

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [expandedCourse, setExpandedCourse] = useState('c1');

  const toggleCourse = (id) => {
    if (expandedCourse === id) {
      setExpandedCourse(null);
    } else {
      setExpandedCourse(id);
    }
  };

  return (
    <div className="animate-in app-container" style={{ padding: '32px 24px' }}>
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
        <p style={{ color: 'var(--text-muted)' }}>Selesaikan feedback untuk setiap pertemuan mata kuliah Anda.</p>
      </div>

      <div className="delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {coursesData.map((course) => {
          const isExpanded = expandedCourse === course.id;

          return (
            <div key={course.id} className="panel" style={{ overflow: 'hidden', background: isExpanded ? 'rgba(244, 63, 94, 0.03)' : 'var(--bg-card)', borderColor: isExpanded ? 'rgba(244, 63, 94, 0.2)' : 'var(--border-color)', transition: 'all 0.3s ease' }}>
              
              {/* Course Header (Clickable) */}
              <div 
                onClick={() => toggleCourse(course.id)}
                style={{ padding: '24px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>{course.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{course.lecturer}</p>
                </div>
                <div style={{ color: 'var(--text-muted)' }}>
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>

              {/* Meetings List (Expanded State) */}
              {isExpanded && (
                <div style={{ padding: '0 24px 24px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {course.meetings.map((meeting) => (
                    <div 
                      key={meeting.id} 
                      className="panel"
                      style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        padding: '16px 20px',
                        background: 'var(--bg-card)',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                      }}
                    >
                      <span style={{ fontWeight: '500', color: 'var(--text-main)' }}>
                        {meeting.title}
                      </span>
                      
                      {meeting.status === 'completed' ? (
                        <button 
                          disabled
                          style={{ 
                            background: '#059669', // Green
                            color: 'white',
                            padding: '8px 24px',
                            borderRadius: '6px',
                            fontWeight: '500',
                            fontSize: '0.85rem',
                            cursor: 'default'
                          }}
                        >
                          Di isi
                        </button>
                      ) : (
                        <button 
                          onClick={() => navigate(`/feedback/${meeting.id}`)}
                          style={{ 
                            background: '#DC2626', // Red
                            color: 'white',
                            padding: '8px 24px',
                            borderRadius: '6px',
                            fontWeight: '500',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            transition: 'background 0.2s'
                          }}
                          onMouseOver={(e) => e.currentTarget.style.background = '#B91C1C'}
                          onMouseOut={(e) => e.currentTarget.style.background = '#DC2626'}
                        >
                          Belum di isi
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentDashboard;
