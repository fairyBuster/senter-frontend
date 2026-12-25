export default function Undangan1Page() {
  return (
    <div className="page page-undangan-1">
      <style>{`
/* ---- global (scoped under .page-undangan-1) ---- */
.page-undangan-1{
  margin: 0 auto;
  padding: 0;
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  max-width: 412px;
  min-height: 100vh;
  position: relative;
  padding-bottom: 110px; /* Space for fixed bottom bar */
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

.page-undangan-1 *{
  box-sizing: border-box;
}

.page-undangan-1 p, .page-undangan-1 h1, .page-undangan-1 h2, .page-undangan-1 h3, .page-undangan-1 h4, .page-undangan-1 h5, .page-undangan-1 h6{
  margin: 0;
}

.page-undangan-1 button{
  font-family: inherit;
}
/* ---- sections (scoped under .page-undangan-1) ---- */

/* CSS for section section:Header */
.page-undangan-1 #section-header{
    padding: 0 16px;
    padding-top: 0;
  }
  .page-undangan-1 .header{
    display: flex;
    align-items: center;
    gap: 12px;
    height: 60px;
  }
  .page-undangan-1 .back-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: none;
    background-color: #ffffff;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;
  }
  .page-undangan-1 .header-title{
    font-size: 16px;
    font-weight: 700;
    line-height: 21.79px;
    color: #0f172a;
  }

/* CSS for section section:CardArea */
.page-undangan-1 #section-card-area{
    padding: 0 20px;
    margin-top: 8px;
  }
  .page-undangan-1 .description{
    font-size: 12px;
    font-weight: 400;
    color: #64748b;
    line-height: 18px;
    margin-bottom: 20px;
    padding: 0 9px;
  }
  .page-undangan-1 .card-container{
    width: 100%;
  }
  .page-undangan-1 .card{
    background: linear-gradient(135deg, #475569 0%, #1e293b 55%, #0f172a 100%);
    border-radius: 22px;
    box-shadow: 0px 16px 32px 0px rgba(15, 23, 42, 0.25);
    position: relative;
    overflow: hidden;
  }
  .page-undangan-1 .blur{
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.45;
    z-index: 1;
  }
  .page-undangan-1 .blur-1{
    width: 170px;
    height: 170px;
    background-color: #60a5fa;
    top: -38px;
    right: -40px;
  }
  .page-undangan-1 .blur-2{
    width: 150px;
    height: 150px;
    background-color: #cbd5e1;
    bottom: -50px;
    left: -40px;
  }
  .page-undangan-1 .card-content{
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    position: relative;
    z-index: 2;
  }
  .page-undangan-1 .card-top{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .page-undangan-1 .card-flower{
    width: 56px;
    height: 57px;
    object-fit: cover;
  }
  .page-undangan-1 .card-badge{
    background-color: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 11px;
    padding: 4px 9px;
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 13.62px;
  }
  .page-undangan-1 .card-bottom{
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .page-undangan-1 .card-info{
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  .page-undangan-1 .info-label{
    color: rgba(255, 255, 255, 0.65);
    font-size: 10.5px;
    font-weight: 400;
    line-height: 14.3px;
  }
  .page-undangan-1 .info-code{
    color: #ffffff;
    font-size: 28px;
    font-weight: 700;
    line-height: 34px;
    letter-spacing: 2px;
    margin-top: 0;
  }
  .page-undangan-1 .info-handle{
    color: rgba(255, 255, 255, 0.65);
    font-size: 12px;
    font-weight: 400;
    line-height: 16.34px;
    margin-top: 4px;
  }
  .page-undangan-1 .card-qr{
    width: 84px;
    height: 84px;
    background-color: #ffffff;
    border-radius: 14px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 4px 12px 0px rgba(15, 23, 42, 0.18);
  }
  .page-undangan-1 .card-qr img{
    width: 68px;
    height: 68px;
  }

/* CSS for section section:LinkArea */
.page-undangan-1 #section-link-area{
    padding: 0 20px;
    margin-top: 20px;
  }
  .page-undangan-1 .link-box{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 10px 10px 10px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-undangan-1 .link-info{
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    min-width: 0;
    padding-right: 10px;
  }
  .page-undangan-1 .link-label{
    font-size: 10.5px;
    font-weight: 400;
    line-height: 14.3px;
    color: #94a3b8;
  }
  .page-undangan-1 .link-url{
    font-size: 13px;
    color: #0f172a;
    font-weight: 700;
    line-height: 17.71px;
    overflow-wrap: anywhere;
  }
  .page-undangan-1 .copy-btn{
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border: none;
    border-radius: 11px;
    padding: 0 12px;
    height: 38px;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    white-space: nowrap;
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    cursor: pointer;
  }

/* CSS for section section:MessageArea */
.page-undangan-1 #section-message-area{
    padding: 0 20px;
    margin-top: 16px;
  }
  .page-undangan-1 .message-box{
    background-color: #ffffff;
    border-radius: 18px;
    padding: 22px 16px 14px 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-undangan-1 .message-label{
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
    color: #94a3b8;
  }
  .page-undangan-1 .message-text{
    font-size: 12.5px;
    font-weight: 400;
    color: #334155;
    line-height: 19px;
  }
  .page-undangan-1 .message-text strong{
    color: #0f172a;
    font-weight: 600;
  }

/* CSS for section section:ThemeArea */
.page-undangan-1 #section-theme-area{
    padding: 0 20px;
    margin-top: 24px;
  }
  .page-undangan-1 .section-title{
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    color: #0f172a;
    margin-bottom: 12px;
  }
  .page-undangan-1 .theme-options{
    display: flex;
    gap: 8px;
  }
  .page-undangan-1 .theme-btn{
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    background-color: #ffffff;
    border: 1px solid transparent;
    border-radius: 14px;
    padding: 8px 12px 8px 8px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    cursor: pointer;
    font-size: 12px;
    line-height: 16.34px;
    color: #334155;
    font-weight: 600;
  }
  .page-undangan-1 .theme-btn.active{
    border-color: #0f172a;
  }
  .page-undangan-1 .theme-color{
    width: 24px;
    height: 24px;
    border-radius: 7px;
  }
  .page-undangan-1 .theme-navy{
    background: linear-gradient(135deg, #475569 0%, #1e293b 55%, #0f172a 100%);
  }
  .page-undangan-1 .theme-grafit{
    background: linear-gradient(135deg, #3f3f46 0%, #18181b 60%, #09090b 100%);
  }
  .page-undangan-1 .theme-langit{
    background: linear-gradient(135deg, #7dd3fc 0%, #3b82f6 55%, #1e3a8a 100%);
  }

/* CSS for section section:ShareArea */
.page-undangan-1 #section-share-area{
    padding: 0 20px;
    margin-top: 24px;
  }
  .page-undangan-1 .share-options{
    display: flex;
    gap: 8px;
    justify-content: space-between;
  }
  .page-undangan-1 .share-btn{
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 7px;
    background-color: #ffffff;
    border: none;
    border-radius: 16px;
    padding: 10px 0;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    cursor: pointer;
  }
  .page-undangan-1 .share-icon-wrapper{
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-undangan-1 .share-icon-text{
    font-size: 8px;
    font-weight: 600;
    line-height: 10.9px;
    color: #94a3b8;
  }
  .page-undangan-1 .share-btn > span:not(.share-icon-text){
    font-size: 11px;
    line-height: 14.98px;
    color: #334155;
  font-weight: 600;
}
  .page-undangan-1 .share-btn .share-icon-text{
    font-size: 8px;
    color: #94a3b8;
    font-weight: 600;
  }
  .page-undangan-1 .share-icon-wrapper.lainnya-icon{
    background-color: #f1f5f9;
    border: none;
  }

/* CSS for section section:BottomActions */
.page-undangan-1 #section-bottom-actions{
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 412px;
    z-index: 10;
  }
  .page-undangan-1 .bottom-bar{
    background-color: #ffffff;
    padding: 16px 20px 26px 20px;
    box-shadow: 0px -6px 20px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    gap: 10px;
  }
  .page-undangan-1 .btn-secondary, .page-undangan-1 .btn-primary{
    height: 52px;
    border-radius: 14px;
    border: none;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    line-height: 19.07px;
    cursor: pointer;
  }
  .page-undangan-1 .btn-secondary{
    flex: 0 0 155px;
    background-color: #f1f5f9;
    color: #0f172a;
  font-weight: 700;
}
  .page-undangan-1 .btn-primary{
    flex: 1;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  font-weight: 700;
}
      `}</style>
      <section id="section-header">
        <header className="header">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/89_4971.svg" alt="" />
          </button>
          <h1 className="header-title">Kartu undangan</h1>
        </header>
      </section>
      <section id="section-card-area">
        <p className="description">Simpan atau bagikan kartu ini. Teman bisa langsung pindai QR untuk daftar pakai kode kamu.</p>
  
        <div className="card-container">
          <div className="card">
            <div className="blur blur-1"></div>
            <div className="blur blur-2"></div>
      
            <div className="card-content">
              <div className="card-top">
                <img src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="Flower decoration" className="card-flower" />
                <div className="card-badge">Undangan</div>
              </div>
        
              <div className="card-bottom">
                <div className="card-info">
                  <span className="info-label">Kode undangan</span>
                  <strong className="info-code">LOREM26</strong>
                  <span className="info-handle">@loremipsum</span>
                </div>
                <div className="card-qr">
                  <img src="/images/89_4994.svg" alt="QR Code" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-link-area">
        <div className="link-box">
          <div className="link-info">
            <span className="link-label">Link undangan</span>
            <span className="link-url">https://namadomain.com/#/sponsor/LOREM26</span>
          </div>
          <button className="copy-btn">
            <img src="/images/89_5003.svg" alt="" />
            <span>Salin link</span>
          </button>
        </div>
      </section>
      <section id="section-message-area">
        <div className="message-box">
          <span className="message-label">Pesan yang ikut terkirim</span>
          <p className="message-text">
            Yuk belajar komoditi bareng aku di Lorem!<br />
            Latihan pakai saldo demo, tanpa risiko. Daftar<br />
            pakai kode <strong>LOREM26</strong> di https://namadomain.com/#/sponsor/LOREM26
          </p>
        </div>
      </section>
      <section id="section-theme-area">
        <h2 className="section-title">Pilih tema kartu</h2>
        <div className="theme-options">
          <button className="theme-btn active">
            <div className="theme-color theme-navy"></div>
            <span>Navy</span>
          </button>
          <button className="theme-btn">
            <div className="theme-color theme-grafit"></div>
            <span>Grafit</span>
          </button>
          <button className="theme-btn">
            <div className="theme-color theme-langit"></div>
            <span>Langit</span>
          </button>
        </div>
      </section>
      <section id="section-share-area">
        <h2 className="section-title">Bagikan lewat</h2>
        <div className="share-options">
          <button className="share-btn">
            <div className="share-icon-wrapper" aria-hidden="true">
              <img src="/images/ikon-whatsapp.svg" alt="" />
            </div>
            <span>WhatsApp</span>
          </button>
          <button className="share-btn">
            <div className="share-icon-wrapper" aria-hidden="true">
              <img src="/images/ikon-telegram.svg" alt="" />
            </div>
            <span>Telegram</span>
          </button>
          <button className="share-btn">
            <div className="share-icon-wrapper" aria-hidden="true">
              <img src="/images/ikon-instagram.svg" alt="" />
            </div>
            <span>Instagram</span>
          </button>
          <button className="share-btn">
            <div className="share-icon-wrapper lainnya-icon">
              <img src="/images/89_5041.svg" alt="" />
            </div>
            <span>Lainnya</span>
          </button>
        </div>
      </section>
      <section id="section-bottom-actions">
        <div className="bottom-bar">
          <button className="btn-secondary">
            <img src="/images/89_5049.svg" alt="" />
            Simpan Gambar
          </button>
          <button className="btn-primary">
            <img src="/images/89_5054.svg" alt="" />
            Bagikan
          </button>
        </div>
      </section>
    </div>
  );
}
