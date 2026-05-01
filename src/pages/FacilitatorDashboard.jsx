import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, CheckSquare, XSquare, AlertCircle, Search, LogOut, Star } from 'lucide-react';

const mockFeedbacks = [
  { id: 1, student: 'Andi Saputra', meeting: 'Pertemuan 5', rating: 5, comment: 'Materi sangat jelas dan mudah dipahami.', status: 'clean' },
  { id: 2, student: 'Budi Santoso', meeting: 'Pertemuan 5', rating: 4, comment: 'Cukup baik, mungkin bisa lebih banyak studi kasus.', status: 'clean' },
  { id: 3, student: 'Citra Dewi', meeting: 'Pertemuan 5', rating: 2, comment: 'Saya kurang mengerti karena penjelasan terlalu cepat.', status: 'clean' },
  { id: 4, student: 'Deni Kurniawan', meeting: 'Pertemuan 5', rating: 1, comment: 'Materi ini sangat jelek dan membosankan.', status: 'flagged' },
];

const FacilitatorDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFeedbacks = mockFeedbacks.filter(fb => 
    fb.student.toLowerCase().includes(searchTerm.toLowerCase()) || 
    fb.comment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in">
      <header className="dashboard-header">
        <div className="user-profile">
          <div className="avatar">IS</div>
          <div className="user-info">
            <h2>Dr. Ilham Setiawan</h2>
            <p>Fasilitator • Interaksi Manusia & Komputer</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-outline" onClick={() => navigate('/login')}>
            <LogOut size={14} /> Keluar
          </button>
        </div>
      </header>

      <div className="delay-1" style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>Dashboard Evaluasi</h1>
        <p style={{ color: 'var(--text-muted)' }}>Pantau dan evaluasi hasil belajar mahasiswa secara terpusat.</p>
      </div>

      <div className="stats-grid delay-2">
        <div className="panel stat-card">
          <div className="stat-header">
            <div className="stat-icon"><Users size={16} strokeWidth={1.5} /></div>
            Total Mahasiswa
          </div>
          <div className="stat-info">
            <h3>45</h3>
          </div>
        </div>
        <div className="panel stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ color: 'var(--success)' }}><CheckSquare size={16} strokeWidth={1.5} /></div>
            Sudah Merespons
          </div>
          <div className="stat-info">
            <h3>38</h3>
          </div>
        </div>
        <div className="panel stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ color: 'var(--warning)' }}><XSquare size={16} strokeWidth={1.5} /></div>
            Belum Merespons
          </div>
          <div className="stat-info">
            <h3>7</h3>
          </div>
        </div>
      </div>

      <div className="panel delay-3" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Data Responden</h2>
          <div className="search-container">
            <Search size={16} strokeWidth={1.5} className="search-icon" />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Cari mahasiswa atau kata kunci..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="profanity-alert">
          <AlertCircle size={18} strokeWidth={1.5} className="icon" />
          <p>
            <span>Filter Otomatis:</span> 1 respons ditandai memerlukan peninjauan karena menggunakan bahasa tidak pantas.
          </p>
        </div>

        <div className="table-container">
          <table className="feedback-table">
            <thead>
              <tr>
                <th>Mahasiswa</th>
                <th>Rating</th>
                <th>Catatan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedbacks.map((fb) => (
                <tr key={fb.id}>
                  <td style={{ fontWeight: '500', color: 'var(--text-main)' }}>{fb.student}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px', color: 'var(--accent-primary)' }}>
                      <span style={{ fontWeight: '600', marginRight: '6px' }}>{fb.rating}</span>
                      <Star size={14} fill="currentColor" strokeWidth={0} />
                    </div>
                  </td>
                  <td className="comment-cell">{fb.comment}</td>
                  <td>
                    {fb.status === 'flagged' ? (
                      <span className="badge badge-danger">Ditandai</span>
                    ) : (
                      <span className="badge badge-success">Bersih</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredFeedbacks.length === 0 && (
            <p style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Tidak ada data yang sesuai dengan pencarian Anda.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacilitatorDashboard;
