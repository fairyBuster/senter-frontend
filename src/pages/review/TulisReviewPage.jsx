import { avatarDataUri } from '../../lib/avatar.js';

const mockAvatar = (seed) => ({
  backgroundImage: `url("${avatarDataUri(seed)}")`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
});

export default function TulisReviewPage() {
  return (
    <div className="page page-tulis-review">
      <style>{`
/* ---- global (scoped under .page-tulis-review) ---- */
.page-tulis-review{
  margin: 0;
  padding: 0;
  font-family: 'Noto Sans', sans-serif;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}
.page-tulis-review *{
  box-sizing: border-box;
}
.page-tulis-review section{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
}
/* ---- sections (scoped under .page-tulis-review) ---- */

/* CSS for section section:Header */
.page-tulis-review #section-header{
  /* Extra right padding keeps the Tulis button clear of the refresh button. */
  padding: 18px 60px 0 20px;
}
.page-tulis-review .header-container{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.page-tulis-review .header-text{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-tulis-review .header-text h1{
  margin: 0;
  font-size: 22px;
  line-height: 29.96px;
  color: #0f172a;
  font-weight: 700;
}
.page-tulis-review .header-text p{
  margin: 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 16.34px;
  color: #64748b;
}
.page-tulis-review .btn-tulis{
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 18px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  border: none;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
  box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  cursor: pointer;
}

/* CSS for section section:Banner */
.page-tulis-review #section-banner{
  padding: 18px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-tulis-review .banner-placeholder{
  background-color: #eef2f7;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
}
.page-tulis-review .banner-text{
  color: #64748b;
  font-size: 12px;
  font-weight: 700;
}
.page-tulis-review .banner-size{
  color: #94a3b8;
  font-size: 11px;
}
.page-tulis-review .pagination-dots{
  display: flex;
  justify-content: center;
  gap: 4px;
  padding-top: 4px;
}
.page-tulis-review .dot{
  width: 5px;
  height: 5px;
  background-color: #cbd5e1;
  border-radius: 5px;
}
.page-tulis-review .dot.active{
  width: 14px;
  background-color: #0f172a;
}

/* CSS for section section:ReviewStats */
.page-tulis-review #section-review-stats{
  padding: 24px 20px 0;
}
.page-tulis-review .stats-container{
  display: flex;
  gap: 8px;
}
.page-tulis-review .stat-tab{
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
  cursor: pointer;
}
.page-tulis-review .stat-tab.active{
  background-color: #0f172a;
  color: #ffffff;
}
.page-tulis-review .stat-tab:not(.active){
  background-color: #ffffff;
  color: #475569;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
}
.page-tulis-review .badge{
  background-color: rgba(255, 255, 255, 0.15);
  height: 24px;
  padding: 0 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 14.98px;
}
.page-tulis-review .badge.light{
  background-color: #f1f5f9;
  color: #475569;
}

/* CSS for section section:ReviewList */
.page-tulis-review #section-review-list{
  padding: 16px 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-tulis-review .review-card{
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0px 1px 4px 0px rgba(15, 23, 42, 0.1);
  overflow: hidden;
}
.page-tulis-review .review-header{
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
}
.page-tulis-review .user-avatar{
  width: 32px;
  height: 32px;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  flex-shrink: 0;
}
.page-tulis-review .user-info{
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}
.page-tulis-review .username{
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
}
.page-tulis-review .time-badge{
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fcd34d;
  font-size: 11px;
  font-weight: 700;
  line-height: 14.98px;
  padding: 2px 8px;
  border-radius: 12px;
  display: inline-block;
  width: fit-content;
}
.page-tulis-review .rating-stars{
  display: flex;
  gap: 2px;
}
.page-tulis-review .divider{
  height: 1px;
  background-color: #e2e8f0;
  margin: 0 16px;
}
.page-tulis-review .review-content{
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-tulis-review .review-content p{
  margin: 0;
  color: #334155;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
}
.page-tulis-review .review-photos{
  display: flex;
  gap: 8px;
}
.page-tulis-review .photo-slot{
  width: 72px;
  height: 72px;
  background-color: #eef2f7;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 10px;
  font-weight: 600;
  line-height: 13.62px;
}
.page-tulis-review .tag{
  background-color: #f1f5f9;
  color: #475569;
  font-size: 10px;
  font-weight: 700;
  line-height: 13.62px;
  padding: 4px 8px;
  border-radius: 7px;
  width: fit-content;
}

/* CSS for section section:ModalOverlay */
.page-tulis-review #section-modal-overlay{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  height: 100dvh;
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  pointer-events: none;
}
.page-tulis-review #section-modal-overlay > *{
  pointer-events: auto;
}
.page-tulis-review .overlay-bg{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  z-index: -1;
}
.page-tulis-review .modal-container{
  background-color: #ffffff;
  border-radius: 24px 24px 0 0;
  padding: 10px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-height: 90vh;
  max-height: 90dvh;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}
/* Anak-anak modal tidak boleh menyusut saat isi melebihi tinggi layar;
   biar tingginya tetap dan container yang scroll, tombol Kirim tetap utuh. */
.page-tulis-review .modal-container > *{
  flex-shrink: 0;
}
.page-tulis-review .drag-handle{
  width: 40px;
  height: 4px;
  background-color: #e2e8f0;
  border-radius: 2px;
  margin: 0 auto;
}
.page-tulis-review .modal-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-tulis-review .modal-header h2{
  margin: 0;
  font-size: 16px;
  line-height: 21.79px;
  color: #0f172a;
  font-weight: 700;
}
.page-tulis-review .close-btn{
  width: 32px;
  height: 32px;
  background-color: #f1f5f9;
  border-radius: 10px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.page-tulis-review .rating-input{
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 10px 0;
}
.page-tulis-review .form-group{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-tulis-review .form-group label{
  font-size: 12px;
  line-height: 16.34px;
  color: #334155;
  font-weight: 700;
}
.page-tulis-review .required{
  color: #334155;
  font-weight: 700;
}
.page-tulis-review .photo-upload-row{
  display: flex;
  gap: 8px;
}
.page-tulis-review .upload-slot{
  width: 84px;
  height: 84px;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: #94a3b8;
  font-size: 10px;
  font-weight: 600;
  line-height: 13.62px;
}
.page-tulis-review .upload-slot.dashed{
  background-color: #ffffff;
  border: 1px dashed #0f172a;
  color: #0f172a;
}
.page-tulis-review .input-wrapper, .page-tulis-review .textarea-wrapper{
  background-color: #f1f5f9;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-tulis-review .textarea-wrapper{
  flex-direction: column;
  align-items: flex-end;
  height: 80px;
  gap: 4px;
}
.page-tulis-review .input-wrapper input, .page-tulis-review .textarea-wrapper textarea{
  background: transparent;
  border: none;
  outline: none;
  font-size: 13px;
  line-height: 17.71px;
  color: #0f172a;
  width: 100%;
  font-family: 'Noto Sans', sans-serif;
}
.page-tulis-review .textarea-wrapper textarea{
  flex: 1;
  resize: none;
}
.page-tulis-review .input-wrapper input::placeholder, .page-tulis-review .textarea-wrapper textarea::placeholder{
  color: #94a3b8;
  font-size: 13px;
  font-weight: 400;
  line-height: 17.71px;
}
.page-tulis-review .char-count{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  color: #94a3b8;
  white-space: nowrap;
  margin-left: 8px;
}
.page-tulis-review .note-box{
  background-color: #f8fafc;
  border-radius: 12px;
  padding: 16px 12px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.page-tulis-review .note-box p{
  margin: 0;
  font-size: 11px;
  color: #0f172a;
  line-height: 17px;
  font-weight: 700;
}
.page-tulis-review .note-box p strong{
  font-weight: 700;
}
.page-tulis-review .submit-btn{
  height: 50px;
  border-radius: 14px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  border: none;
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  cursor: pointer;
  margin-top: 10px;
}
      `}</style>
      <section id="section-header">
        <div className="header-container">
          <div className="header-text">
            <h1>Ulasan</h1>
            <p>Apa kata pengguna tentang Lorem.</p>
          </div>
          <button className="btn-tulis">
            <img src="/images/66_11.svg" alt="Tulis" />
            <span>Tulis</span>
          </button>
        </div>
      </section>
      <section id="section-banner">
        <div className="banner-placeholder">
          <img src="/images/66_17.svg" alt="Banner Icon" />
          <span className="banner-text">Tempat banner</span>
          <span className="banner-size">320 × 120 px</span>
        </div>
        <div className="pagination-dots">
          <div className="dot active"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </section>
      <section id="section-review-stats">
        <div className="stats-container">
          <div className="stat-tab active">
            <span>Semua ulasan</span>
            <div className="badge">1.240</div>
          </div>
          <div className="stat-tab">
            <span>Ulasan saya</span>
            <div className="badge light">2</div>
          </div>
        </div>
      </section>
      <section id="section-review-list">
        <div className="review-card">
          <div className="review-header">
            <div className="user-avatar" style={mockAvatar('loremipsum1')}></div>
            <div className="user-info">
              <div className="username">@loremipsum1</div>
              <div className="time-badge">2 hari lalu</div>
            </div>
            <div className="rating-stars">
              <img src="/images/66_47.svg" alt="star" />
              <img src="/images/66_49.svg" alt="star" />
              <img src="/images/66_51.svg" alt="star" />
              <img src="/images/66_53.svg" alt="star" />
              <img src="/images/66_55.svg" alt="star" />
            </div>
          </div>
          <div className="divider"></div>
          <div className="review-content">
            <p>Fitur akun demonya membantu banget buat latihan sebelum paham pasar. Penjelasan grafiknya juga gampang diikuti.</p>
            <div className="review-photos">
              <div className="photo-slot">Foto</div>
              <div className="photo-slot">Foto</div>
              <div className="photo-slot">Foto</div>
            </div>
            <div className="tag">Akun demo</div>
          </div>
        </div>

        <div className="review-card">
          <div className="review-header">
            <div className="user-avatar" style={mockAvatar('doloramet')}></div>
            <div className="user-info">
              <div className="username">@doloramet</div>
              <div className="time-badge">4 hari lalu</div>
            </div>
            <div className="rating-stars">
              <img src="/images/66_81.svg" alt="star" />
              <img src="/images/66_83.svg" alt="star" />
              <img src="/images/66_85.svg" alt="star" />
              <img src="/images/66_87.svg" alt="star" />
              <img src="/images/66_89.svg" alt="star" />
            </div>
          </div>
          <div className="divider"></div>
          <div className="review-content">
            <p>Penjelasan Pengajar AI singkat dan jelas. Semoga topiknya terus ditambah.</p>
            <div className="review-photos">
              <div className="photo-slot">Foto</div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-modal-overlay">
        <div className="overlay-bg"></div>
        <div className="modal-container">
          <div className="drag-handle"></div>
    
          <div className="modal-header">
            <h2>Tulis ulasan</h2>
            <button className="close-btn">
              <img src="/images/66_106.svg" alt="Close" />
            </button>
          </div>

          <div className="rating-input">
            <img src="/images/66_109.svg" alt="Star" />
            <img src="/images/66_111.svg" alt="Star" />
            <img src="/images/66_113.svg" alt="Star" />
            <img src="/images/66_115.svg" alt="Star" />
            <img src="/images/66_117.svg" alt="Star" />
          </div>

          <div className="form-group">
            <label>Foto ulasan <span className="required">*wajib</span></label>
            <div className="photo-upload-row">
              <div className="upload-slot dashed">
                <img src="/images/66_123.svg" alt="Add" />
                <span>Tambah foto</span>
              </div>
              <div className="upload-slot">
                <img src="/images/66_127.svg" alt="Add" />
                <span>Foto</span>
              </div>
              <div className="upload-slot">
                <img src="/images/66_131.svg" alt="Add" />
                <span>Foto</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Judul ulasan <span className="required">*</span></label>
            <div className="input-wrapper">
              <input type="text" placeholder="Tulis judul singkat" />
              <span className="char-count">0/60</span>
            </div>
          </div>

          <div className="form-group">
            <label>Ceritakan pengalamanmu <span className="required">*</span></label>
            <div className="textarea-wrapper">
              <textarea placeholder="Tulis ulasanmu di sini..."></textarea>
              <span className="char-count">0/500</span>
            </div>
          </div>

          <div className="note-box">
            <img src="/images/66_148.svg" alt="Info" />
            <p><strong>Catatan:</strong> Pastikan foto asli dan sesuai pengalamanmu. Ulasan akan tampil setelah ditinjau tim Lorem.</p>
          </div>

          <button className="submit-btn">Kirim Ulasan</button>
        </div>
      </section>
    </div>
  );
}
