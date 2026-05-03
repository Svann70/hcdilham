import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, Zap, Star, AlertCircle } from 'lucide-react';
import './pages.css';

const FeedbackForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Can be used to fetch data for the specific meeting

  // Form Data States
  const [rating, setRating] = useState(0);
  const [deliveryMethod, setDeliveryMethod] = useState('');
  const [comment, setComment] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const badWords = ['bodoh', 'jelek', 'goblok', 'malas', 'kasar'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (rating === 0 || deliveryMethod === '') {
      setErrorMsg('Silakan lengkapi pertanyaan yang wajib diisi terlebih dahulu.');
      return;
    }

    const hasProfanity = badWords.some(word => comment.toLowerCase().includes(word));
    if (hasProfanity) {
      setErrorMsg('Komentar mengandung bahasa yang tidak pantas. Mohon tinjau ulang.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      navigate('/student');
    }, 1000);
  };

  return (
    <div className="animate-in" style={{ maxWidth: '640px', margin: '0 auto', width: '100%' }}>
      <button className="btn-ghost" style={{ marginBottom: '24px' }} onClick={() => navigate('/student')}>
        <ArrowLeft size={16} strokeWidth={1.5} /> Kembali ke Dashboard
      </button>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Header Panel (Auto Data Info) */}
        <div className="panel delay-1" style={{ padding: '32px', borderTop: '6px solid var(--accent-primary)' }}>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Form Feedback Perkuliahan</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px', fontSize: '0.95rem' }}>
            Interaksi Manusia & Komputer • Pertemuan 5 • Dr. Ilham Setiawan
          </p>
          <p style={{ color: 'var(--text-main)', marginBottom: '20px', fontSize: '0.95rem', lineHeight: '1.5' }}>
            Hai Cakranians! Kami ingin memastikan waktu belajar kalian bener-bener berharga dan impactful. Yuk, sampaikan aspirasi, kritik, maupun saran kalian terkait sesi perkuliahan hari ini.
          </p>

          <div className="auto-data-banner" style={{ marginBottom: 0 }}>
            <Zap size={18} strokeWidth={1.5} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Identitas & Kelas Terverifikasi</strong>
              <p>Data profil Anda dan detail sesi kelas ini telah terisi otomatis oleh sistem.</p>
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="profanity-alert delay-2">
            <AlertCircle size={18} strokeWidth={1.5} className="icon" />
            <p><span>Perhatian:</span> {errorMsg}</p>
          </div>
        )}

        {/* Question 1: Rating */}
        <div className="panel delay-2" style={{ padding: '32px' }}>
          <label style={{ fontSize: '1.05rem', fontWeight: '500', display: 'block', marginBottom: '8px' }}>
            Seberapa puas Anda dengan materi hari ini? <span style={{ color: 'var(--danger)' }}>*</span>
          </label>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Beri penilaian dari 1 (Sangat Buruk) hingga 5 (Sangat Baik).
          </p>
          
          <div className="rating-container" style={{ margin: 0 }}>
            {[1, 2, 3, 4, 5].map((val) => (
              <button
                key={val}
                type="button"
                className={`rating-btn ${rating === val ? 'selected' : ''}`}
                onClick={() => setRating(val)}
              >
                <Star size={24} strokeWidth={rating >= val ? 0 : 1.5} fill={rating >= val ? 'currentColor' : 'none'} />
                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{val}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Question 2: Multiple Choice */}
        <div className="panel delay-3" style={{ padding: '32px' }}>
          <label style={{ fontSize: '1.05rem', fontWeight: '500', display: 'block', marginBottom: '8px' }}>
            Bagaimana metode penyampaian materi oleh dosen? <span style={{ color: 'var(--danger)' }}>*</span>
          </label>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Pilih salah satu jawaban yang paling mendeskripsikan pengalaman Anda.
          </p>

          <div className="choices-container" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { id: 'A', label: 'Sangat Interaktif & Mudah Dipahami' },
              { id: 'B', label: 'Cukup Jelas Namun Sedikit Monoton' },
              { id: 'C', label: 'Terlalu Cepat atau Sulit Diikuti' }
            ].map((choice) => (
              <button
                key={choice.id}
                type="button"
                className={`choice-btn ${deliveryMethod === choice.id ? 'selected' : ''}`}
                onClick={() => setDeliveryMethod(choice.id)}
              >
                <span className="choice-letter">{choice.id}</span>
                <span className="choice-text">{choice.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Question 3: Text Input */}
        <div className="panel delay-3" style={{ padding: '32px' }}>
          <label style={{ fontSize: '1.05rem', fontWeight: '500', display: 'block', marginBottom: '8px' }}>
            Saran atau Masukan Tambahan
          </label>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Komentar opsional untuk meningkatkan kualitas kelas ini.
          </p>

          <textarea 
            className="input-field" 
            placeholder="Jawaban Anda..." 
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{ width: '100%', resize: 'vertical', minHeight: '100px' }}
          />
        </div>

        {/* Submit Actions */}
        <div className="delay-3" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
          <button 
            type="button" 
            className="btn-ghost"
            onClick={() => {
              setRating(0);
              setDeliveryMethod('');
              setComment('');
              setErrorMsg('');
            }}
          >
            Kosongkan formulir
          </button>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ padding: '12px 24px', fontSize: '1rem' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Memproses...' : (
              <>Kirim Evaluasi <Send size={18} strokeWidth={1.5} /></>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};

export default FeedbackForm;
