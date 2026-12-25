export default function Undangan3Page() {
  return (
    <div className="page page-undangan-3">
      <style>{`
/* ---- global (scoped under .page-undangan-3) ---- */
.page-undangan-3{
  --bg-main: #f5f7fa;
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --text-tertiary: #94a3b8;
  --white: #ffffff;
  --max-width: 412px;
}

.page-undangan-3{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0; /* Darker background for desktop to show the mobile frame */
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.page-undangan-3 .mobile-frame{
  width: 100%;
  max-width: var(--max-width);
  background-color: var(--bg-main);
  min-height: 100vh;
  position: relative;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  padding-bottom: 100px; /* Space for fixed footer */
  box-sizing: border-box;
  overflow-x: hidden;
}

.page-undangan-3 *{
  box-sizing: border-box;
  font-size: 14px;
  font-weight: 700;
}

.page-undangan-3 h1, .page-undangan-3 h2, .page-undangan-3 h3, .page-undangan-3 p{
  margin: 0;
}

.page-undangan-3 button{
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
  padding: 0;
}

.page-undangan-3 a{
  text-decoration: none;
  color: inherit;
}
/* ---- sections (scoped under .page-undangan-3) ---- */

/* CSS for section section:Header */
.page-undangan-3 #section-header .mobile-frame{
    min-height: auto;
    padding-bottom: 0;
    box-shadow: none;
  }
  .page-undangan-3 .app-header{
    display: flex;
    align-items: center;
    padding: 16px 20px;
    gap: 16px;
  }
  .page-undangan-3 .back-btn{
    width: 36px;
    height: 36px;
    background-color: var(--white);
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-undangan-3 .header-title{
    font-size: 16px;
    font-weight: 700;
    line-height: 21.79px;
    color: var(--text-primary);
  }

/* CSS for section section:Hero */
.page-undangan-3 #section-hero .mobile-frame{
    min-height: auto;
    padding-bottom: 0;
    box-shadow: none;
    background: transparent;
  }
  .page-undangan-3 .hero-content{
    padding: 0 25px;
  }
  .page-undangan-3 .intro-text{
    font-size: 12px;
    line-height: 18px;
    color: var(--text-secondary);
    margin-bottom: 16px;
  font-weight: 400;
}
  .page-undangan-3 .card-preview{
    position: relative;
    width: 100%;
    border-radius: 22px;
    background: linear-gradient(135deg, #3f3f46 0%, #18181b 60%, #09090b 100%);
    box-shadow: 0px 16px 32px 0px rgba(15, 23, 42, 0.25);
    overflow: hidden;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 46px;
  }
  .page-undangan-3 .card-blur{
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.45;
    z-index: 0;
  }
  .page-undangan-3 .blur-1{
    width: 170px;
    height: 170px;
    background-color: #a1a1aa;
    top: -38px;
    right: -40px;
  }
  .page-undangan-3 .blur-2{
    width: 150px;
    height: 150px;
    background-color: #e4e4e7;
    bottom: -40px;
    left: -40px;
  }
  .page-undangan-3 .card-inner{
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
  }
  .page-undangan-3 .card-top{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .page-undangan-3 .card-logo{
    width: 56px;
    height: 57px;
    object-fit: contain;
  }
  .page-undangan-3 .badge-undangan{
    background-color: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.4);
    color: var(--white);
    font-size: 10px;
    line-height: 13.62px;
    padding: 4px 10px;
    border-radius: 11px;
  font-weight: 700;
}
  .page-undangan-3 .card-bottom{
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-top: 46px;
  }
  .page-undangan-3 .card-info{
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .page-undangan-3 .info-label{
    font-size: 10.5px;
    line-height: 14.3px;
    color: rgba(255, 255, 255, 0.65);
  font-weight: 400;
}
  .page-undangan-3 .info-code{
    font-size: 28px;
    font-weight: 700;
    line-height: 34px;
    color: var(--white);
    letter-spacing: 2px;
  }
  .page-undangan-3 .info-username{
    font-size: 12px;
    font-weight: 400;
    line-height: 16.34px;
    color: rgba(255, 255, 255, 0.65);
    margin-top: 2px;
  }
  .page-undangan-3 .qr-container{
    width: 84px;
    height: 84px;
    background-color: var(--white);
    border-radius: 14px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 4px 12px 0px rgba(15, 23, 42, 0.18);
  }
  .page-undangan-3 .qr-container img{
    width: 68px;
    height: 68px;
  }

/* CSS for section section:ShareInfo */
.page-undangan-3 #section-share-info .mobile-frame{
    min-height: auto;
    padding-bottom: 0;
    box-shadow: none;
    background: transparent;
  }
  .page-undangan-3 .share-info-content{
    padding: 24px 25px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-undangan-3 .link-box{
    background-color: var(--white);
    border-radius: 16px;
    padding: 10px 10px 10px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-undangan-3 .link-details{
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    min-width: 0;
    padding-right: 10px;
  }
  .page-undangan-3 .link-label{
    font-size: 10.5px;
    line-height: 14.3px;
    color: var(--text-tertiary);
  font-weight: 400;
}
  .page-undangan-3 .link-url{
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    color: var(--text-primary);
    overflow-wrap: anywhere;
  }
  .page-undangan-3 .btn-copy{
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: var(--white);
    border-radius: 11px;
    padding: 8px 12px;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    white-space: nowrap;
    font-size: 13px;
    font-weight: 500;
  }
  .page-undangan-3 .btn-copy img{
    width: 14px;
    height: 14px;
  }
  .page-undangan-3 .btn-copy span{
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    color: #ffffff;
  }
  
  .page-undangan-3 .message-box{
    background-color: var(--white);
    border-radius: 18px;
    padding: 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-undangan-3 .message-label{
    font-size: 11px;
    line-height: 14.98px;
    color: var(--text-tertiary);
  font-weight: 400;
}
  .page-undangan-3 .message-text{
    font-size: 12.5px;
    font-weight: 400;
    line-height: 19px;
    color: #334155;
  }
  .page-undangan-3 .message-text strong{
    font-size: 12.5px;
    font-weight: 700;
    color: #0f172a;
  }

/* CSS for section section:Options */
.page-undangan-3 #section-options .mobile-frame{
    min-height: auto;
    padding-bottom: 0;
    box-shadow: none;
    background: transparent;
  }
  .page-undangan-3 .options-content{
    padding: 24px 0 0;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .page-undangan-3 .section-title{
    font-size: 13px;
    font-weight: 700;
    color: var(--text-primary);
    padding: 0 25px;
    margin-bottom: 12px;
  }
  
  .page-undangan-3 .theme-list{
    display: flex;
    gap: 8px;
    padding: 0 25px;
    overflow-x: auto;
    scrollbar-width: none; /* Firefox */
  }
  .page-undangan-3 .theme-list::-webkit-scrollbar{
    display: none; /* Chrome/Safari */
  }
  .page-undangan-3 .theme-btn{
    background-color: var(--white);
    border-radius: 14px;
    padding: 8px 12px 8px 8px;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    border: 1px solid transparent;
    white-space: nowrap;
  }
  .page-undangan-3 .theme-btn.active{
    border-color: var(--text-primary);
  }
  .page-undangan-3 .theme-btn span{
    font-size: 12px;
    font-weight: 600;
    line-height: 16.34px;
    color: #334155;
  }
  .page-undangan-3 .theme-color{
    width: 24px;
    height: 24px;
    border-radius: 7px;
  }
  .page-undangan-3 .color-navy{
    background: linear-gradient(135deg, #475569 0%, #1e293b 55%, #0f172a 100%);
  }
  .page-undangan-3 .color-grafit{
    background: linear-gradient(135deg, #3f3f46 0%, #18181b 60%, #09090b 100%);
  }
  .page-undangan-3 .color-langit{
    background: linear-gradient(135deg, #7dd3fc 0%, #3b82f6 55%, #1e3a8a 100%);
  }

  .page-undangan-3 .share-list{
    display: flex;
    gap: 8px;
    padding: 0 25px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .page-undangan-3 .share-list::-webkit-scrollbar{
    display: none;
  }
  .page-undangan-3 .share-item{
    background-color: var(--white);
    border-radius: 16px;
    padding: 10px 0;
    width: 84.5px;
    min-width: 84.5px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-undangan-3 .share-icon-box{
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background-color: #f8fafc;
    border: 1px dashed #cbd5e1;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-undangan-3 .share-icon-box.alt-bg{
    background-color: #f1f5f9;
    border: none;
  }
  .page-undangan-3 .icon-placeholder{
    font-size: 8px;
    line-height: 10.9px;
    color: var(--text-tertiary);
  font-weight: 600;
}
  .page-undangan-3 .share-name{
    font-size: 11px;
    line-height: 14.98px;
    color: #334155;
  font-weight: 600;
}

/* CSS for section section:Footer */
.page-undangan-3 #section-footer .mobile-frame{
    min-height: auto;
    padding-bottom: 0;
    box-shadow: none;
    background: transparent;
    position: static;
  }
  .page-undangan-3 .bottom-actions{
    position: fixed;
    bottom: 0;
    width: 100%;
    max-width: var(--max-width);
    background-color: var(--white);
    padding: 16px 20px 26px;
    display: flex;
    gap: 10px;
    box-shadow: 0px -6px 20px 0px rgba(15, 23, 42, 0.06);
    z-index: 10;
    box-sizing: border-box;
  }
  .page-undangan-3 .btn-secondary{
    flex: 0 0 auto;
    background-color: #f1f5f9;
    border-radius: 14px;
    height: 52px;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
  }
  .page-undangan-3 .btn-primary{
    flex: 1;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border-radius: 14px;
    height: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    color: var(--white);
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  }
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-undangan-3{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-undangan-3 > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
      `}</style>
      <section id="section-header">
        <div className="mobile-frame">
          <header className="app-header">
            <button className="back-btn" aria-label="Go back">
              <img src="/images/89_5353.svg" alt="Back" />
            </button>
            <h1 className="header-title">Kartu undangan</h1>
          </header>
        </div>
      </section>
      <section id="section-hero">
        <div className="mobile-frame">
          <div className="hero-content">
            <p className="intro-text">Simpan atau bagikan kartu ini. Teman bisa langsung pindai QR untuk daftar pakai kode kamu.</p>
      
            <div className="card-preview">
              <div className="card-blur blur-1"></div>
              <div className="card-blur blur-2"></div>
        
              <div className="card-inner">
                <div className="card-top">
                  <img className="card-logo" src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="Logo" />
                  <div className="badge-undangan">Undangan</div>
                </div>
          
                <div className="card-bottom">
                  <div className="card-info">
                    <span className="info-label">Kode undangan</span>
                    <strong className="info-code">LOREM26</strong>
                    <span className="info-username">@loremipsum</span>
                  </div>
                  <div className="qr-container">
                    <img src="/images/89_5376.svg" alt="QR Code" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-share-info">
        <div className="mobile-frame">
          <div className="share-info-content">
      
            <div className="link-box">
              <div className="link-details">
                <span className="link-label">Link undangan</span>
                <span className="link-url">https://namadomain.com/#/sponsor/LOREM26</span>
              </div>
              <button className="btn-copy">
                <img src="/images/89_5385.svg" alt="Copy" />
                <span>Salin link</span>
              </button>
            </div>

            <div className="message-box">
              <span className="message-label">Pesan yang ikut terkirim</span>
              <p className="message-text">Yuk belajar komoditi bareng aku di Lorem! Latihan pakai saldo demo, tanpa risiko. Daftar pakai kode <strong>LOREM26</strong> di https://namadomain.com/#/sponsor/LOREM26</p>
            </div>

          </div>
        </div>
      </section>
      <section id="section-options">
        <div className="mobile-frame">
          <div className="options-content">
      
            <div className="theme-section">
              <h3 className="section-title">Pilih tema kartu</h3>
              <div className="theme-list">
                <button className="theme-btn">
                  <div className="theme-color color-navy"></div>
                  <span>Navy</span>
                </button>
                <button className="theme-btn active">
                  <div className="theme-color color-grafit"></div>
                  <span>Grafit</span>
                </button>
                <button className="theme-btn">
                  <div className="theme-color color-langit"></div>
                  <span>Langit</span>
                </button>
              </div>
            </div>

            <div className="share-section">
              <h3 className="section-title">Bagikan lewat</h3>
              <div className="share-list">
                <button className="share-item">
                  <div className="share-icon-box" aria-hidden="true">
                    <img src="/images/ikon-whatsapp.svg" alt="" />
                  </div>
                  <span className="share-name">WhatsApp</span>
                </button>
                <button className="share-item">
                  <div className="share-icon-box" aria-hidden="true">
                    <img src="/images/ikon-telegram.svg" alt="" />
                  </div>
                  <span className="share-name">Telegram</span>
                </button>
                <button className="share-item">
                  <div className="share-icon-box" aria-hidden="true">
                    <img src="/images/ikon-instagram.svg" alt="" />
                  </div>
                  <span className="share-name">Instagram</span>
                </button>
                <button className="share-item">
                  <div className="share-icon-box alt-bg">
                    <img src="/images/89_5423.svg" alt="More" />
                  </div>
                  <span className="share-name">Lainnya</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section id="section-footer">
        <div className="mobile-frame">
          <div className="bottom-actions">
            <button className="btn-secondary">
              <img src="/images/89_5431.svg" alt="Save" />
              <span>Simpan Gambar</span>
            </button>
            <button className="btn-primary">
              <img src="/images/89_5436.svg" alt="Share" />
              <span>Bagikan</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
