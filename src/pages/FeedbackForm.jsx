import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, Zap, Star, AlertCircle } from 'lucide-react';

const FeedbackForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const badWords = ['bodoh', 'jelek', 'goblok', 'malas', 'kasar'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (rating === 0) {
      setErrorMsg('Silakan berikan penilaian terlebih dahulu.');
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
    <div className="animate-in form-wrapper">
      <button className="btn-ghost" style={{ marginBottom: '24px' }} onClick={() => navigate('/student')}>
        <ArrowLeft size={16} strokeWidth={1.5} /> Kembali
      </button>

      <div className="panel" style={{ padding: '32px' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>Evaluasi Kelas</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '0.9rem' }}>Interaksi Manusia & Komputer • Pertemuan 5</p>

        <div className="auto-data-banner delay-1">
          <Zap size={18} strokeWidth={1.5} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Identitas Terverifikasi</strong>
            <p>Data profil Anda dan detail kelas telah direkam secara otomatis oleh sistem.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="delay-2">
          {errorMsg && (
            <div className="profanity-alert">
              <AlertCircle size={18} strokeWidth={1.5} className="icon" />
              <p><span>Perhatian:</span> {errorMsg}</p>
            </div>
          )}

          <div style={{ marginBottom: '28px' }}>
            <label className="input-label" style={{ fontSize: '0.95rem', display: 'block', marginBottom: '8px' }}>Penilaian Materi</label>
            <div className="rating-container">
              {[1, 2, 3, 4, 5].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`rating-btn ${rating === val ? 'selected' : ''}`}
                  onClick={() => setRating(val)}
                >
                  <Star size={20} strokeWidth={rating >= val ? 0 : 1.5} fill={rating >= val ? 'currentColor' : 'none'} />
                  <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{val}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label className="input-label" style={{ fontSize: '0.95rem' }}>Catatan Tambahan (Opsional)</label>
            <textarea 
              className="input-field" 
              placeholder="Berikan saran untuk kelas ini..." 
              rows="4"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{ resize: 'vertical', minHeight: '100px' }}
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '20px', padding: '12px 18px' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Memproses...' : (
              <>
                Kirim Evaluasi <Send size={16} strokeWidth={1.5} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;
