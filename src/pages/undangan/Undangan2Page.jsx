export default function Undangan2Page() {
  return (
    <div className="page page-undangan-2">
      <style>{`
/* ---- global (scoped under .page-undangan-2) ---- */
.page-undangan-2{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.page-undangan-2 *{
  box-sizing: border-box;
}

.page-undangan-2 p, .page-undangan-2 h1, .page-undangan-2 h2, .page-undangan-2 h3, .page-undangan-2 h4, .page-undangan-2 h5, .page-undangan-2 h6{
  margin: 0;
}

.page-undangan-2 button{
  font-family: 'Noto Sans', sans-serif;
}
/* ---- sections (scoped under .page-undangan-2) ---- */

/* CSS for section section:Header */
.page-undangan-2 #header{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    margin: 0 auto;
  }
  .page-undangan-2 .header-content{
    display: flex;
    align-items: center;
    gap: 12px;
    height: 60px;
    padding: 0 16px;
  }
  .page-undangan-2 .back-btn{
    width: 36px;
    height: 36px;
    background-color: #ffffff;
    border: none;
    border-radius: 10px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
  .page-undangan-2 .page-title{
    font-size: 16px;
    font-weight: 700;
    line-height: 21.79px;
    color: #0f172a;
  }

/* CSS for section section:Intro */
.page-undangan-2 #intro{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    margin: 0 auto;
    padding: 7px 20px 19px 20px;
  }
  .page-undangan-2 .intro-text{
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #64748b;
  }

/* CSS for section section:Card */
.page-undangan-2 #card-section{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    margin: 0 auto;
    padding: 0 20px;
  }
  .page-undangan-2 .card{
    position: relative;
    width: 100%;
    border-radius: 22px;
    background: linear-gradient(135deg, #7dd3fc 0%, #3b82f6 55%, #1e3a8a 100%);
    box-shadow: 0px 16px 32px 0px rgba(15, 23, 42, 0.25);
    overflow: hidden;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .page-undangan-2 .card-blur-1{
    position: absolute;
    top: -38px;
    left: 242px;
    width: 170px;
    height: 170px;
    background-color: #bae6fd;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.45;
    z-index: 1;
  }
  .page-undangan-2 .card-blur-2{
    position: absolute;
    top: 112px;
    left: -40px;
    width: 150px;
    height: 150px;
    background-color: #ffffff;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.45;
    z-index: 1;
  }
  .page-undangan-2 .card-content{
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .page-undangan-2 .card-top{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .page-undangan-2 .card-logo{
    width: 56px;
    height: 57px;
    object-fit: cover;
  }
  .page-undangan-2 .card-badge{
    background-color: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 11px;
    padding: 4px 9px;
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 13.62px;
  }
  .page-undangan-2 .card-bottom{
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .page-undangan-2 .card-info{
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  .page-undangan-2 .info-label{
    color: rgba(255, 255, 255, 0.65);
    font-size: 10.5px;
    font-weight: 400;
    line-height: 14.3px;
  }
  .page-undangan-2 .info-code{
    color: #ffffff;
    font-size: 28px;
    font-weight: 700;
    line-height: 34px;
    letter-spacing: 2px;
  }
  .page-undangan-2 .info-handle{
    color: rgba(255, 255, 255, 0.65);
    font-size: 12px;
    font-weight: 400;
    line-height: 16.34px;
    margin-top: 4px;
  }
  .page-undangan-2 .card-qr{
    width: 84px;
    height: 84px;
    background-color: #ffffff;
    border-radius: 14px;
    box-shadow: 0px 4px 12px 0px rgba(15, 23, 42, 0.18);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 8px;
  }
  .page-undangan-2 .card-qr img{
    width: 68px;
    height: 68px;
  }

/* CSS for section section:Link */
.page-undangan-2 #link-section{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    margin: 0 auto;
    padding: 24px 20px 0;
  }
  .page-undangan-2 .link-box{
    background-color: #ffffff;
    border-radius: 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    padding: 10px 10px 10px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .page-undangan-2 .link-info{
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    min-width: 0;
    padding-right: 10px;
  }
  .page-undangan-2 .link-label{
    color: #94a3b8;
    font-size: 10.5px;
    font-weight: 400;
    line-height: 14.3px;
  }
  .page-undangan-2 .link-url{
    color: #0f172a;
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    overflow-wrap: anywhere;
  }
  .page-undangan-2 .copy-btn{
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border: none;
    border-radius: 11px;
    height: 38px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    white-space: nowrap;
    cursor: pointer;
  }
  .page-undangan-2 .copy-btn span{
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
  }

/* CSS for section section:Message */
.page-undangan-2 #message-section{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    margin: 0 auto;
    padding: 16px 20px 0;
  }
  .page-undangan-2 .message-box{
    background-color: #ffffff;
    border-radius: 18px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    padding: 22px 16px 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-undangan-2 .message-label{
    color: #94a3b8;
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
  }
  .page-undangan-2 .message-text{
    color: #334155;
    font-size: 12.5px;
    font-weight: 400;
    line-height: 19px;
  }

/* CSS for section section:Themes */
.page-undangan-2 #themes-section{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    margin: 0 auto;
    padding: 24px 0 0;
  }
  .page-undangan-2 .section-title{
    color: #0f172a;
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    padding: 0 20px;
    margin-bottom: 12px;
  }
  .page-undangan-2 .themes-container{
    display: flex;
    gap: 8px;
    padding: 0 20px;
    overflow-x: auto;
  }
  .page-undangan-2 .theme-btn{
    background-color: #ffffff;
    border: 1px solid transparent;
    border-radius: 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    padding: 8px 12px 8px 8px;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    flex-shrink: 0;
  }
  .page-undangan-2 .theme-btn.active{
    border-color: #0f172a;
  }
  .page-undangan-2 .theme-color{
    width: 24px;
    height: 24px;
    border-radius: 7px;
  }
  .page-undangan-2 .theme-btn span{
    color: #334155;
    font-size: 12px;
    font-weight: 600;
    line-height: 16.34px;
  }

/* CSS for section section:Share */
.page-undangan-2 #share-section{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    margin: 0 auto;
    padding: 24px 0 32px;
  }
  .page-undangan-2 .share-container{
    display: flex;
    gap: 8px;
    padding: 0 20px;
    overflow-x: auto;
  }
  .page-undangan-2 .share-btn{
    background-color: #ffffff;
    border: none;
    border-radius: 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    width: 87px;
    height: 78px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 7px;
    cursor: pointer;
    flex-shrink: 0;
  }
  .page-undangan-2 .share-icon-wrapper{
    width: 34px;
    height: 34px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 17px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-undangan-2 .share-icon-wrapper.alt{
    background-color: #f1f5f9;
    border: none;
  }
  .page-undangan-2 .share-icon-text{
    color: #94a3b8;
    font-size: 8px;
    font-weight: 600;
    line-height: 10.9px;
  }
  .page-undangan-2 .share-btn > span:not(.share-icon-text){
    color: #334155;
    font-size: 11px;
    line-height: 14.98px;
    font-weight: 600;
  }
  .page-undangan-2 .share-btn .share-icon-text{
    color: #94a3b8;
    font-size: 8px;
    line-height: 10.9px;
    font-weight: 600;
  }

/* CSS for section section:Footer */
.page-undangan-2 #footer-section{
    width: 100%;
    max-width: 412px;
    background-color: #ffffff;
    margin: 0 auto;
    box-shadow: 0px -6px 20px 0px rgba(15, 23, 42, 0.06);
    padding: 16px 20px 26px;
    position: sticky;
    bottom: 0;
    z-index: 10;
  }
  .page-undangan-2 .footer-container{
    display: flex;
    gap: 10px;
  }
  .page-undangan-2 .btn-secondary{
    flex: 1;
    background-color: #f1f5f9;
    border: none;
    border-radius: 14px;
    height: 52px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }
  .page-undangan-2 .btn-secondary span{
    color: #0f172a;
    font-size: 14px;
    font-weight: 700;
    line-height: 19.07px;
  }
  .page-undangan-2 .btn-primary{
    flex: 1.3;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border: none;
    border-radius: 14px;
    height: 52px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    cursor: pointer;
  }
  .page-undangan-2 .btn-primary span{
    color: #ffffff;
    font-size: 14px;
    font-weight: 700;
    line-height: 19.07px;
  }
      `}</style>
      <section id="header">
        <div className="header-content">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/89_5162.svg" alt="" />
          </button>
          <h1 className="page-title">Kartu undangan</h1>
        </div>
      </section>
      <section id="intro">
        <p className="intro-text">Simpan atau bagikan kartu ini. Teman bisa langsung pindai QR untuk daftar pakai kode kamu.</p>
      </section>
      <section id="card-section">
        <div className="card">
          <div className="card-blur-1"></div>
          <div className="card-blur-2"></div>
          <div className="card-content">
            <div className="card-top">
              <img src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="Logo" className="card-logo" />
              <div className="card-badge">Undangan</div>
            </div>
            <div className="card-bottom">
              <div className="card-info">
                <span className="info-label">Kode undangan</span>
                <strong className="info-code">LOREM26</strong>
                <span className="info-handle">@loremipsum</span>
              </div>
              <div className="card-qr">
                <img src="/images/89_5185.svg" alt="QR Code" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="link-section">
        <div className="link-box">
          <div className="link-info">
            <span className="link-label">Link undangan</span>
            <span className="link-url">https://namadomain.com/#/sponsor/LOREM26</span>
          </div>
          <button className="copy-btn">
            <img src="/images/89_5194.svg" alt="" />
            <span>Salin link</span>
          </button>
        </div>
      </section>
      <section id="message-section">
        <div className="message-box">
          <span className="message-label">Pesan yang ikut terkirim</span>
          <p className="message-text">Yuk belajar komoditi bareng aku di Lorem!<br />Latihan pakai saldo demo, tanpa risiko. Daftar<br />pakai kode <strong>LOREM26</strong> di https://namadomain.com/#/sponsor/LOREM26</p>
        </div>
      </section>
      <section id="themes-section">
        <h2 className="section-title">Pilih tema kartu</h2>
        <div className="themes-container">
          <button className="theme-btn">
            <div className="theme-color" style={{ background: 'linear-gradient(135deg, #475569 0%, #1e293b 55%, #0f172a 100%)' }}></div>
            <span>Navy</span>
          </button>
          <button className="theme-btn">
            <div className="theme-color" style={{ background: 'linear-gradient(135deg, #3f3f46 0%, #18181b 60%, #09090b 100%)' }}></div>
            <span>Grafit</span>
          </button>
          <button className="theme-btn active">
            <div className="theme-color" style={{ background: 'linear-gradient(135deg, #7dd3fc 0%, #3b82f6 55%, #1e3a8a 100%)' }}></div>
            <span>Langit</span>
          </button>
        </div>
      </section>
      <section id="share-section">
        <h2 className="section-title">Bagikan lewat</h2>
        <div className="share-container">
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
            <div className="share-icon-wrapper alt">
              <img src="/images/89_5232.svg" alt="Lainnya" />
            </div>
            <span>Lainnya</span>
          </button>
        </div>
      </section>
      <section id="footer-section">
        <div className="footer-container">
          <button className="btn-secondary">
            <img src="/images/89_5240.svg" alt="" />
            <span>Simpan Gambar</span>
          </button>
          <button className="btn-primary">
            <img src="/images/89_5245.svg" alt="" />
            <span>Bagikan</span>
          </button>
        </div>
      </section>
    </div>
  );
}
