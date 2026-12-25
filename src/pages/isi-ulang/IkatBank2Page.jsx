export default function IkatBank2Page() {
  return (
    <div className="page page-ikat-bank-2">
      <style>{`
/* ---- global (scoped under .page-ikat-bank-2) ---- */
.page-ikat-bank-2{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  position: relative;
  overflow-x: hidden;
  background-color: #f5f7fa;
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-ikat-bank-2 *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-ikat-bank-2) ---- */

/* CSS for section section:Background */
.page-ikat-bank-2 #section-background{
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 412px;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}
.page-ikat-bank-2 .bg-image{
  position: absolute;
  left: -174.025px;
  top: -536.863px;
  width: 872px;
  height: 1440px;
  max-width: none;
  opacity: 0.5;
  transform: rotate(-113.148deg) scale(0.499724);
  transform-origin: 50% 50%;
  pointer-events: none;
}

/* CSS for section section:Header */
.page-ikat-bank-2 #section-header{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
}
.page-ikat-bank-2 .header-content{
  display: flex;
  align-items: center;
  height: 60px;
  padding: 0 16px;
  gap: 16px;
}
.page-ikat-bank-2 .back-btn{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: #ffffff;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  padding: 0;
}
.page-ikat-bank-2 .page-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

/* CSS for section section:Hero */
.page-ikat-bank-2 #section-hero{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  padding: 4px 20px 0;
}
.page-ikat-bank-2 .intro-text{
  color: #64748b;
  font-size: 13px;
  margin: 0 0 4px 0;
  line-height: 20px;
}
.page-ikat-bank-2 .empty-state-card{
  border-top: 1px solid rgb(215, 222, 230);
  border-bottom: 1px solid rgb(215, 222, 230);
  border-left: none;
  border-right: none;
  border-radius: 20px;
  padding: 32px 24px 20px;
  margin-right: 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background-color: rgba(15, 23, 42, 0.005);
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.026) 0px, rgba(15, 23, 42, 0.024) 2px, rgba(15, 23, 42, 0.022) 4px, rgba(15, 23, 42, 0.018) 6px, rgba(15, 23, 42, 0.013) 8px, rgba(15, 23, 42, 0.009) 10px, rgba(15, 23, 42, 0.005) 12px, rgba(15, 23, 42, 0.003) 14px, rgba(15, 23, 42, 0) 16px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.010) 0px, rgba(15, 23, 42, 0.010) 1px, rgba(15, 23, 42, 0.024) 2px, rgba(15, 23, 42, 0.026) 3px, rgba(15, 23, 42, 0.0225) 4px, rgba(15, 23, 42, 0.016) 6px, rgba(15, 23, 42, 0.011) 8px, rgba(15, 23, 42, 0.009) 10px, rgba(15, 23, 42, 0.005) 12px, rgba(15, 23, 42, 0.0035) 14px, rgba(15, 23, 42, 0.001) 16px, rgba(15, 23, 42, 0) 18px),
    linear-gradient(to left, rgba(255, 255, 255, 0.62) 0px, rgba(255, 255, 255, 0.52) 2px, rgba(255, 255, 255, 0.38) 4px, rgba(255, 255, 255, 0.24) 6px, rgba(255, 255, 255, 0.10) 8px, rgba(255, 255, 255, 0.03) 10px, rgba(255, 255, 255, 0) 12px),
    linear-gradient(to top, rgba(255, 255, 255, 0.185) 0px, rgba(255, 255, 255, 0.165) 2px, rgba(255, 255, 255, 0.132) 4px, rgba(255, 255, 255, 0.085) 6px, rgba(255, 255, 255, 0.03) 8px, rgba(255, 255, 255, 0.008) 10px, rgba(255, 255, 255, 0) 12px);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
}
.page-ikat-bank-2 .empty-icon{
  width: 52px;
  height: 60px;
  margin-bottom: 12px;
}
.page-ikat-bank-2 .empty-text-group{
  position: relative;
  left: 1px;
}
.page-ikat-bank-2 .empty-title{
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px 0;
}
.page-ikat-bank-2 .empty-desc{
  font-size: 12px;
  color: #000000;
  margin: 0;
  line-height: 1.5;
  position: relative;
  top: 1px;
}

/* CSS for section section:Form */
.page-ikat-bank-2 #section-form{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  padding: 15px 20px 0;
}
.page-ikat-bank-2 .section-title{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px 0;
  position: relative;
  top: 1px;
}
.page-ikat-bank-2 .form-card{
  background-color: rgba(255, 255, 255, 0.1);
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.024) 0px, rgba(15, 23, 42, 0.022) 2px, rgba(15, 23, 42, 0.017) 4px, rgba(15, 23, 42, 0.012) 6px, rgba(15, 23, 42, 0.008) 8px, rgba(15, 23, 42, 0.004) 10px, rgba(15, 23, 42, 0.002) 12px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(to bottom, rgba(226, 228, 231, 0.74) 0px, rgba(226, 228, 231, 0.74) 2px, rgba(226, 228, 231, 0.71) 4px, rgba(226, 228, 231, 0.60) 6px, rgba(226, 228, 231, 0.48) 8px, rgba(226, 228, 231, 0.31) 10px, rgba(226, 228, 231, 0.12) 12px, rgba(226, 228, 231, 0.02) 14px, rgba(226, 228, 231, 0) 16px),
    linear-gradient(to left, rgba(255, 255, 255, 0.8) 0px, rgba(255, 255, 255, 0.72) 2px, rgba(255, 255, 255, 0.54) 4px, rgba(255, 255, 255, 0.42) 6px, rgba(255, 255, 255, 0.3) 8px, rgba(255, 255, 255, 0.2) 10px, rgba(255, 255, 255, 0.11) 12px, rgba(255, 255, 255, 0.06) 14px, rgba(255, 255, 255, 0) 17px),
    linear-gradient(to top, rgba(255, 255, 255, 0.62) 0px, rgba(255, 255, 255, 0.56) 2px, rgba(255, 255, 255, 0.54) 4px, rgba(255, 255, 255, 0.42) 6px, rgba(255, 255, 255, 0.3) 8px, rgba(255, 255, 255, 0.2) 10px, rgba(255, 255, 255, 0.11) 12px, rgba(255, 255, 255, 0.06) 14px, rgba(255, 255, 255, 0) 16px);
  border-radius: 20px;
  padding: 20px 16px 28px 14px;
  margin-left: 2px;
  display: flex;
  flex-direction: column;
  gap: 13px;
  box-shadow: inset 0px 2px 0px 0px rgba(255, 255, 255, 0.3);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
}
.page-ikat-bank-2 .form-group{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-ikat-bank-2 .form-label{
  font-size: 12px;
  color: #475569;
  font-weight: 600;
  position: relative;
  top: 1px;
}
.page-ikat-bank-2 .form-input-wrapper{
  background-color: #f1f5f9;
  border-radius: 12px;
  height: 48px;
  padding: 0 14px;
  display: flex;
  align-items: center;
}
.page-ikat-bank-2 .form-input-wrapper.dropdown{
  justify-content: space-between;
  cursor: pointer;
}
.page-ikat-bank-2 .placeholder{
  font-size: 14px;
  color: rgb(163, 176, 194);
}
.page-ikat-bank-2 span.placeholder{
  position: relative;
  top: -0.5px;
}
.page-ikat-bank-2 input.sntr-inline-input::placeholder{
  color: rgb(163, 176, 194);
  opacity: 1;
}
.page-ikat-bank-2 .chevron-icon{
  width: 16px;
  height: 16px;
}
.page-ikat-bank-2 .form-input-wrapper.dropdown .placeholder{
  margin-right: auto;
}
.page-ikat-bank-2 .bank-logo-slot{
  display: none;
  flex: 0 0 auto;
  width: 32px;
  height: 22px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  margin-right: 10px;
  font-size: 8px;
  line-height: 10.9px;
  font-weight: 600;
  color: #94a3b8;
}
.page-ikat-bank-2 .bank-logo-slot:not(:empty){
  display: inline-flex;
}
.page-ikat-bank-2 .bank-logo-slot img{
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 4px;
}

/* CSS for section section:Note */
.page-ikat-bank-2 #section-note{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  padding: 6px 20px 0;
}
.page-ikat-bank-2 .note-card{
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
}
.page-ikat-bank-2 .note-header{
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 16px 12px;
}
.page-ikat-bank-2 .info-icon{
  width: 14px;
  height: 14px;
}
.page-ikat-bank-2 .note-title{
  font-size: 11px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.55px;
  position: relative;
  top: -0.5px;
}
.page-ikat-bank-2 .note-body{
  padding: 0 42px 14px 42px;
  margin-top: -2px;
}
.page-ikat-bank-2 .note-text{
  font-size: 12px;
  color: #475569;
  margin: 0;
  line-height: 19px;
}

/* CSS for section section:Footer */
.page-ikat-bank-2 #section-footer{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  margin-top: 19px;
}
.page-ikat-bank-2 .footer-container{
  margin: 0 0 0 2px;
  background-color: transparent;
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.022) 0px, rgba(15, 23, 42, 0.019) 2px, rgba(15, 23, 42, 0.017) 4px, rgba(15, 23, 42, 0.013) 6px, rgba(15, 23, 42, 0.009) 8px, rgba(15, 23, 42, 0.007) 10px, rgba(15, 23, 42, 0.004) 12px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0) 0px, rgba(15, 23, 42, 0) 2px, rgba(15, 23, 42, 0.027) 2px, rgba(15, 23, 42, 0.025) 3px, rgba(15, 23, 42, 0.021) 4px, rgba(15, 23, 42, 0.019) 5px, rgba(15, 23, 42, 0.0165) 6px, rgba(15, 23, 42, 0.0145) 7px, rgba(15, 23, 42, 0.012) 8px, rgba(15, 23, 42, 0.0095) 9px, rgba(15, 23, 42, 0.007) 10px, rgba(15, 23, 42, 0.0045) 11px, rgba(15, 23, 42, 0.002) 12px, rgba(15, 23, 42, 0) 13px),
    linear-gradient(to left, rgba(255, 255, 255, 0.74) 0px, rgba(255, 255, 255, 0.66) 2px, rgba(255, 255, 255, 0.52) 4px, rgba(255, 255, 255, 0.36) 6px, rgba(255, 255, 255, 0.14) 8px, rgba(255, 255, 255, 0.02) 10px, rgba(255, 255, 255, 0) 12px);
  border-radius: 18px 18px 0 0;
  padding: 23px 20px 28px 18px;
  box-shadow: inset 0px 2px 0px 0px rgba(255, 255, 255, 0.4);
}
.page-ikat-bank-2 .submit-btn{
  width: 100%;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(139.5deg, #64748b 0%, #334155 45%, #0f172a 100%);
  box-shadow: 0px 8px 14px 0px rgba(15, 23, 42, 0.21), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  border: none;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: opacity 0.2s ease;
}
.page-ikat-bank-2 .submit-btn:active{
  opacity: 0.9;
}
      `}</style>
      <div id="section-background" aria-hidden="true">
        <img src="/images/9e64efb9e4a620e94640eb21ff157f606d009cdd.png" alt="" className="bg-image" />
      </div>
      <section id="section-header">
        <header className="header-content">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/40_1842.svg" alt="" />
          </button>
          <h1 className="page-title">Rekening bank</h1>
        </header>
      </section>
      <section id="section-hero">
        <div className="hero-content">
          <p className="intro-text">Rekening ini dipakai sebagai tujuan penarikan dana.</p>
    
          <div className="empty-state-card">
            <img src="/images/d0d03d48dcbafa6144b0f53acdd8b19aa989e704.png" alt="Empty state icon" className="empty-icon" />
            <div className="empty-text-group">
              <h2 className="empty-title">Belum ada rekening</h2>
              <p className="empty-desc">Tambahkan rekening bank atas nama kamu<br />untuk mulai menarik dana.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-form">
        <div className="form-container">
          <h3 className="section-title">Tambah rekening</h3>
    
          <div className="form-card">
            <div className="form-group">
              <label className="form-label">Bank</label>
              <div className="form-input-wrapper dropdown">
                <span className="bank-logo-slot"></span>
                <span className="placeholder">Pilih bank</span>
                <img src="/images/40_1870.svg" alt="Chevron down" className="chevron-icon" />
              </div>
            </div>
      
            <div className="form-group">
              <label className="form-label">Nomor rekening</label>
              <div className="form-input-wrapper">
                <span className="placeholder">Masukkan nomor rekening</span>
              </div>
            </div>
      
            <div className="form-group">
              <label className="form-label">Nama pemilik rekening</label>
              <div className="form-input-wrapper">
                <span className="placeholder">Masukkan nama pemilik rekening</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-note">
        <div className="note-container">
          <div className="note-card">
            <div className="note-header">
              <img src="/images/40_1886.svg" alt="Info" className="info-icon" />
              <span className="note-title">Catatan</span>
            </div>
            <div className="note-body">
              <p className="note-text">Pastikan nama pemilik rekening sama dengan nama akun Lorem. Penarikan ke rekening dengan nama berbeda akan dikembalikan.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-footer">
        <div className="footer-container">
          <button className="submit-btn">Simpan Rekening</button>
        </div>
      </section>
    </div>
  );
}
