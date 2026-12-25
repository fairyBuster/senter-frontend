export default function IkatBank3Page() {
  return (
    <div className="page page-ikat-bank-3">
      <style>{`
/* ---- global (scoped under .page-ikat-bank-3) ---- */
.page-ikat-bank-3{
  margin: 0;
  padding: 0;
  font-family: 'Noto Sans', sans-serif;
  background-color: #e5e5e5; /* Darker background outside the app area for contrast */
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.page-ikat-bank-3 *{
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-ikat-bank-3 .app-container{
  max-width: 412px;
  width: 100%;
  background-color: #f5f7fa;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

/* Background Swirl Image */
.page-ikat-bank-3 .global-bg-image{
  position: absolute;
  top: -100px;
  left: -50%;
  width: 200%;
  height: auto;
  opacity: 0.5;
  mix-blend-mode: multiply;
  pointer-events: none;
  z-index: 0;
}
/* ---- sections (scoped under .page-ikat-bank-3) ---- */

/* CSS for section section:Header */
.page-ikat-bank-3 #section-header .app-container{
    min-height: auto;
    box-shadow: none;
  }
  .page-ikat-bank-3 .site-header{
    display: flex;
    align-items: center;
    padding: 12px 16px;
    height: 60px;
    position: relative;
    z-index: 10;
    gap: 12px;
  }
  .page-ikat-bank-3 .icon-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: #ffffff;
    border: none;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;
  }
  .page-ikat-bank-3 .header-title{
    font-size: 16px;
    font-weight: 700;
    line-height: 21.79px;
    color: #0f172a;
    margin: 0;
  }

/* CSS for section section:Hero */
.page-ikat-bank-3 #section-hero .app-container{
    min-height: auto;
    box-shadow: none;
    background: transparent;
  }
  .page-ikat-bank-3 .hero-content{
    padding: 4px 20px 24px;
    position: relative;
    z-index: 10;
  }
  .page-ikat-bank-3 .hero-subtitle{
    font-size: 13px;
    color: #64748b;
    margin: 0 0 24px 0;
    line-height: 20px;
  }
  .page-ikat-bank-3 .empty-state-card{
    border: 1px solid #cbd5e1;
    border-radius: 20px;
    padding: 32px 24px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    background-color: rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .page-ikat-bank-3 .empty-icon{
    width: 52px;
    height: 60px;
    margin-bottom: 12px;
    object-fit: contain;
  }
  .page-ikat-bank-3 .empty-title{
    font-size: 14px;
    font-weight: 700;
    line-height: 19.07px;
    color: #0f172a;
    margin: 0 0 4px 0;
  }
  .page-ikat-bank-3 .empty-desc{
    font-size: 12px;
    font-weight: 400;
    color: #64748b;
    margin: 0;
    line-height: 18px;
  }

/* CSS for section section:Form */
.page-ikat-bank-3 #section-form .app-container{
    min-height: auto;
    box-shadow: none;
    background: transparent;
  }
  .page-ikat-bank-3 .form-wrapper{
    padding: 0 20px;
    position: relative;
    z-index: 10;
  }
  .page-ikat-bank-3 .section-heading{
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    color: #0f172a;
    margin: 0 0 16px 0;
  }
  .page-ikat-bank-3 .form-fields-container{
    background-color: rgba(255, 255, 255, 0.4);
    border-radius: 20px;
    padding: 20px 16px 28px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .page-ikat-bank-3 .form-group{
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .page-ikat-bank-3 .input-label{
    font-size: 12px;
    color: #475569;
    font-weight: 600;
    line-height: 16.34px;
  }
  .page-ikat-bank-3 .select-trigger{
    background-color: #e2e8f0;
    height: 48px;
    border-radius: 12px;
    padding: 0 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
  }
  .page-ikat-bank-3 .text-input-box{
    background-color: #f1f5f9;
    height: 48px;
    border-radius: 12px;
    padding: 0 14px;
    display: flex;
    align-items: center;
  }
  .page-ikat-bank-3 .placeholder-text{
    font-size: 14px;
    font-weight: 400;
    line-height: 19.07px;
    color: #94a3b8;
  }
.page-ikat-bank-3 input.sntr-inline-input::placeholder{
  color: #94a3b8;
  opacity: 1;
}
  
  /* Dropdown Styles */
  .page-ikat-bank-3 .dropdown-list{
    background-color: #ffffff;
    border-radius: 12px;
    padding: 4px 6px;
    box-shadow: 0px 0px 0px 1px #eef2f7, 0px 8px 24px 0px rgba(15, 23, 42, 0.12);
    display: flex;
    flex-direction: column;
    margin-top: 2px;
  }
  .page-ikat-bank-3 .dropdown-item{
    display: flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    padding: 0 8px;
    border-radius: 8px;
    cursor: pointer;
  }
  .page-ikat-bank-3 .dropdown-item.active{
    background-color: #f1f5f9;
  }
  .page-ikat-bank-3 .bank-logo-placeholder{
    width: 32px;
    height: 22px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 8px;
    line-height: 10.9px;
    color: #94a3b8;
    font-weight: 600;
  }
  .page-ikat-bank-3 .bank-name{
    font-size: 14px;
    font-weight: 400;
    line-height: 19.07px;
    color: #0f172a;
  }
  .page-ikat-bank-3 .view-more-btn{
    height: 42px;
    background: transparent;
    border: none;
    border-top: 1px solid #f1f5f9;
    color: #334155;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    cursor: pointer;
    margin-top: 4px;
    border-radius: 0 0 8px 8px;
  }

/* CSS for section section:Notes */
.page-ikat-bank-3 #section-notes .app-container{
    min-height: auto;
    box-shadow: none;
    background: transparent;
  }
  .page-ikat-bank-3 .notes-wrapper{
    padding: 24px 20px;
    position: relative;
    z-index: 10;
  }
  .page-ikat-bank-3 .info-card{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 14px 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-ikat-bank-3 .info-header{
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .page-ikat-bank-3 .info-icon{
    width: 14px;
    height: 14px;
  }
  .page-ikat-bank-3 .info-title{
    font-size: 11px;
    line-height: 14.98px;
    color: #64748b;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin: 0;
  }
  .page-ikat-bank-3 .info-text{
    font-size: 12px;
    font-weight: 400;
    color: #475569;
    line-height: 19px;
    margin: 0;
    padding-left: 22px; /* Align with text, not icon */
  }

/* CSS for section section:Footer */
.page-ikat-bank-3 #section-footer .app-container{
    min-height: auto;
    box-shadow: none;
    background: transparent;
    margin-top: auto; /* Push to bottom if container is taller */
  }
  .page-ikat-bank-3 .footer-area{
    padding: 20px;
    padding-bottom: 28px;
    /* Optional: add a subtle background if it needs to sit over content when scrolling */
    /* background: linear-gradient(to top, #f5f7fa 80%, transparent); */
  }
  .page-ikat-bank-3 .primary-action-btn{
    width: 100%;
    height: 52px;
    border-radius: 14px;
    border: none;
    background: linear-gradient(100deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    line-height: 20.43px;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: opacity 0.2s ease;
  }
  .page-ikat-bank-3 .primary-action-btn:active{
    opacity: 0.9;
  }
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-ikat-bank-3{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-ikat-bank-3 > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-ikat-bank-3 > section .app-container{ min-height: 0; }
      `}</style>
      <section id="section-header">
        <div className="app-container">
          <img src="/images/9e64efb9e4a620e94640eb21ff157f606d009cdd.png" alt="" className="global-bg-image" />
          <header className="site-header">
            <button className="icon-btn back-btn" aria-label="Go back">
              <img src="/images/40_1991.svg" alt="" />
            </button>
            <h1 className="header-title">Rekening bank</h1>
          </header>
        </div>
      </section>
      <section id="section-hero">
        <div className="app-container">
          <div className="hero-content">
            <p className="hero-subtitle">Rekening ini dipakai sebagai tujuan penarikan dana.</p>
      
            <div className="empty-state-card">
              <img src="/images/d0d03d48dcbafa6144b0f53acdd8b19aa989e704.png" alt="No account" className="empty-icon" />
              <h2 className="empty-title">Belum ada rekening</h2>
              <p className="empty-desc">Tambahkan rekening bank atas nama kamu<br />untuk mulai menarik dana.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-form">
        <div className="app-container">
          <div className="form-wrapper">
            <h3 className="section-heading">Tambah rekening</h3>
      
            <div className="form-fields-container">
        
              {/* Bank Selection Group */}
              <div className="form-group">
                <label className="input-label">Bank</label>
                <div className="select-trigger">
                  <span className="placeholder-text">Pilih bank</span>
                  <img src="/images/40_2019.svg" alt="Expand" />
                </div>
          
                {/* Expanded Dropdown List */}
                <div className="dropdown-list">
                  <div className="dropdown-item active">
                    <div className="bank-logo-placeholder">Logo</div>
                    <span className="bank-name">Bank BCA</span>
                  </div>
                  <div className="dropdown-item">
                    <div className="bank-logo-placeholder">Logo</div>
                    <span className="bank-name">Bank BRI</span>
                  </div>
                  <div className="dropdown-item">
                    <div className="bank-logo-placeholder">Logo</div>
                    <span className="bank-name">Bank Mandiri</span>
                  </div>
                  <div className="dropdown-item">
                    <div className="bank-logo-placeholder">Logo</div>
                    <span className="bank-name">Bank BNI</span>
                  </div>
                  <div className="dropdown-item">
                    <div className="bank-logo-placeholder">Logo</div>
                    <span className="bank-name">Bank Syariah Indonesia (BSI)</span>
                  </div>
                  <div className="dropdown-item">
                    <div className="bank-logo-placeholder">Logo</div>
                    <span className="bank-name">CIMB Niaga</span>
                  </div>
                  <button className="view-more-btn">Lihat bank lainnya</button>
                </div>
              </div>

              {/* Account Number Group */}
              <div className="form-group">
                <label className="input-label">Nomor rekening</label>
                <div className="text-input-box">
                  <span className="placeholder-text">Masukkan nomor rekening</span>
                </div>
              </div>

              {/* Account Name Group */}
              <div className="form-group">
                <label className="input-label">Nama pemilik rekening</label>
                <div className="text-input-box">
                  <span className="placeholder-text">Masukkan nama pemilik rekening</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      <section id="section-notes">
        <div className="app-container">
          <div className="notes-wrapper">
            <div className="info-card">
              <div className="info-header">
                <img src="/images/40_2063.svg" alt="Info Icon" className="info-icon" />
                <h4 className="info-title">Catatan</h4>
              </div>
              <p className="info-text">Pastikan nama pemilik rekening sama dengan nama akun Lorem. Penarikan ke rekening dengan nama berbeda akan dikembalikan.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-footer">
        <div className="app-container">
          <div className="footer-area">
            <button className="primary-action-btn">Simpan Rekening</button>
          </div>
        </div>
      </section>
    </div>
  );
}
