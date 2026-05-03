import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, CheckSquare, XSquare, AlertCircle, Search, LogOut, Star, Filter } from 'lucide-react';

const mockFeedbacks = [
  { id: 1, student: 'Andi Saputra', meeting: 'Pertemuan 5', rating: 5, comment: 'Materi sangat jelas dan mudah dipahami.', status: 'clean', semester: 'Genap 2025/2026', angkatan: '2023', fakultas: 'Fakultas Ilmu Komputer', prodi: 'Sistem Informasi', kelas: 'Kelas A', matkul: 'Interaksi Manusia & Komputer' },
  { id: 2, student: 'Budi Santoso', meeting: 'Pertemuan 5', rating: 4, comment: 'Cukup baik, mungkin bisa lebih banyak studi kasus.', status: 'clean', semester: 'Genap 2025/2026', angkatan: '2023', fakultas: 'Fakultas Ilmu Komputer', prodi: 'Sistem Informasi', kelas: 'Kelas B', matkul: 'Interaksi Manusia & Komputer' },
  { id: 3, student: 'Citra Dewi', meeting: 'Pertemuan 5', rating: 2, comment: 'Saya kurang mengerti karena penjelasan terlalu cepat.', status: 'clean', semester: 'Ganjil 2026/2027', angkatan: '2024', fakultas: 'Fakultas Ekonomi', prodi: 'Manajemen', kelas: 'Kelas A', matkul: 'Pengantar Bisnis' },
  { id: 4, student: 'Deni Kurniawan', meeting: 'Pertemuan 5', rating: 1, comment: 'Materi ini sangat jelek dan membosankan.', status: 'flagged', semester: 'Genap 2025/2026', angkatan: '2023', fakultas: 'Fakultas Ilmu Komputer', prodi: 'Teknik Informatika', kelas: 'Kelas Karyawan', matkul: 'Sistem Basis Data' },
  { id: 5, student: 'Eka Putri', meeting: 'Pertemuan 5', rating: 5, comment: 'Sangat interaktif, saya suka gaya mengajarnya.', status: 'clean', semester: 'Genap 2025/2026', angkatan: '2023', fakultas: 'Fakultas Ilmu Komputer', prodi: 'Sistem Informasi', kelas: 'Kelas A', matkul: 'Interaksi Manusia & Komputer' },
];

const FacilitatorDashboard = () => {
  const navigate = useNavigate();
  
  // Search state
  const [searchTerm, setSearchTerm] = useState('');

  // Filter states
  const [semesterFilter, setSemesterFilter] = useState('');
  const [angkatanFilter, setAngkatanFilter] = useState('');
  const [fakultasFilter, setFakultasFilter] = useState('');
  const [prodiFilter, setProdiFilter] = useState('');
  const [kelasFilter, setKelasFilter] = useState('');
  const [matkulFilter, setMatkulFilter] = useState('');
  const [pertemuanFilter, setPertemuanFilter] = useState('');

  const filteredFeedbacks = mockFeedbacks.filter(fb => {
    // Text search
    const matchesSearch = fb.student.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          fb.comment.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Dropdown filters
    const matchesSemester = semesterFilter ? fb.semester === semesterFilter : true;
    const matchesAngkatan = angkatanFilter ? fb.angkatan === angkatanFilter : true;
    const matchesFakultas = fakultasFilter ? fb.fakultas === fakultasFilter : true;
    const matchesProdi = prodiFilter ? fb.prodi === prodiFilter : true;
    const matchesKelas = kelasFilter ? fb.kelas === kelasFilter : true;
    const matchesMatkul = matkulFilter ? fb.matkul === matkulFilter : true;
    const matchesPertemuan = pertemuanFilter ? fb.meeting === pertemuanFilter : true;

    return matchesSearch && matchesSemester && matchesAngkatan && matchesFakultas && matchesProdi && matchesKelas && matchesMatkul && matchesPertemuan;
  });

  return (
    <div className="animate-in app-container" style={{ padding: '32px 24px' }}>
      <header className="dashboard-header">
        <div className="user-profile">
          <div className="avatar">IS</div>
          <div className="user-info">
            <h2>Dr. Ilham Setiawan</h2>
            <p>Fasilitator • Manajemen & Evaluasi</p>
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
            <h3>{filteredFeedbacks.length > 0 ? filteredFeedbacks.length + 30 : 0}</h3>
          </div>
        </div>
        <div className="panel stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ color: 'var(--success)' }}><CheckSquare size={16} strokeWidth={1.5} /></div>
            Sudah Merespons
          </div>
          <div className="stat-info">
            <h3>{filteredFeedbacks.length}</h3>
          </div>
        </div>
        <div className="panel stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ color: 'var(--warning)' }}><XSquare size={16} strokeWidth={1.5} /></div>
            Belum Merespons
          </div>
          <div className="stat-info">
            <h3>{filteredFeedbacks.length > 0 ? 30 : 0}</h3>
          </div>
        </div>
      </div>

      <div className="panel delay-3" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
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

        {/* Filter Bar */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.9rem', marginRight: '8px' }}>
            <Filter size={16} strokeWidth={1.5} /> Filter:
          </div>
          <select className="input-field" style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }} value={matkulFilter} onChange={e => setMatkulFilter(e.target.value)}>
            <option value="">Semua Mata Kuliah</option>
            <option value="Interaksi Manusia & Komputer">Interaksi Manusia & Komputer</option>
            <option value="Sistem Basis Data">Sistem Basis Data</option>
            <option value="Pengantar Bisnis">Pengantar Bisnis</option>
          </select>
          <select className="input-field" style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }} value={pertemuanFilter} onChange={e => setPertemuanFilter(e.target.value)}>
            <option value="">Semua Pertemuan</option>
            <option value="Pertemuan 1">Pertemuan 1</option>
            <option value="Pertemuan 2">Pertemuan 2</option>
            <option value="Pertemuan 3">Pertemuan 3</option>
            <option value="Pertemuan 4">Pertemuan 4</option>
            <option value="Pertemuan 5">Pertemuan 5</option>
            <option value="Pertemuan 6">Pertemuan 6</option>
            <option value="Pertemuan 7">Pertemuan 7</option>
          </select>
          <select className="input-field" style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }} value={semesterFilter} onChange={e => setSemesterFilter(e.target.value)}>
            <option value="">Semua Semester</option>
            <option value="Ganjil 2026/2027">Ganjil 2026/2027</option>
            <option value="Genap 2025/2026">Genap 2025/2026</option>
          </select>
          <select className="input-field" style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }} value={angkatanFilter} onChange={e => setAngkatanFilter(e.target.value)}>
            <option value="">Semua Angkatan</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
          </select>
          <select className="input-field" style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }} value={fakultasFilter} onChange={e => setFakultasFilter(e.target.value)}>
            <option value="">Semua Fakultas</option>
            <option value="Fakultas Ilmu Komputer">Fakultas Ilmu Komputer</option>
            <option value="Fakultas Ekonomi">Fakultas Ekonomi</option>
          </select>
          <select className="input-field" style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }} value={prodiFilter} onChange={e => setProdiFilter(e.target.value)}>
            <option value="">Semua Prodi</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Manajemen">Manajemen</option>
          </select>
          <select className="input-field" style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }} value={kelasFilter} onChange={e => setKelasFilter(e.target.value)}>
            <option value="">Semua Kelas</option>
            <option value="Kelas A">Kelas A</option>
            <option value="Kelas B">Kelas B</option>
            <option value="Kelas Karyawan">Kelas Karyawan</option>
          </select>
        </div>

        <div className="profanity-alert">
          <AlertCircle size={18} strokeWidth={1.5} className="icon" />
          <p>
            <span>Filter Otomatis:</span> Ada respons yang ditandai memerlukan peninjauan karena menggunakan bahasa tidak pantas.
          </p>
        </div>

        <div className="table-container">
          <table className="feedback-table">
            <thead>
              <tr>
                <th>Mahasiswa</th>
                <th>Detail Kelas</th>
                <th>Rating</th>
                <th>Catatan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedbacks.map((fb) => (
                <tr key={fb.id}>
                  <td>
                    <div style={{ fontWeight: '500', color: 'var(--text-main)' }}>{fb.student}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>Angkatan {fb.angkatan}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-main)' }}>{fb.matkul}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{fb.prodi} • {fb.kelas} • <span style={{ color: 'var(--accent-primary)' }}>{fb.meeting}</span></div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{fb.semester}</div>
                  </td>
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
              Tidak ada data yang sesuai dengan kriteria filter Anda.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacilitatorDashboard;
