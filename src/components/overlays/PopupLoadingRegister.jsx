export default function PopupLoadingRegister() {
  return (
    <div className="page overlay-page overlay-register-loading">
      <style>{`
/* ---- global (scoped under .overlay-register-loading) ---- */
.overlay-register-loading{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.overlay-register-loading *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-register-loading) ---- */

/* CSS for section section:Popup */
.overlay-register-loading .popup-section{
    width: 100%;
    max-width: 412px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
  }

  .overlay-register-loading .loading-card{
    background-color: #ffffff;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 300px;
    padding: 28px 24px 24px 24px;
    border-radius: 20px;
    box-shadow: none;
  }

  .overlay-register-loading .spinner-icon{
    width: 64px;
    height: 64px;
    display: block;
    animation: overlay-register-spin 1s linear infinite;
  }

  @keyframes overlay-register-spin{
    from{
      transform: rotate(0deg);
    }
    to{
      transform: rotate(360deg);
    }
  }

  .overlay-register-loading .text-content{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    margin-top: 18px;
  }

  .overlay-register-loading .title{
    margin: 0;
    color: #0f172a;
    font-size: 16px;
    font-weight: 700;
    text-align: center;
    line-height: 1.4;
  }

  .overlay-register-loading .description{
    margin: 8px 0 0 0;
    color: #64748b;
    font-size: 12px;
    font-weight: 400;
    text-align: center;
    line-height: 1.6;
    padding: 0 5.8px;
  }

  .overlay-register-loading .loading-dots{
    display: flex;
    flex-direction: row;
    gap: 6px;
    margin-top: 16px;
  }

  .overlay-register-loading .dot{
    width: 6px;
    height: 6px;
    border-radius: 3px;
    background-color: #2563eb;
  }

  .overlay-register-loading .dot-1{
    opacity: 1;
  }

  .overlay-register-loading .dot-2{
    opacity: 0.6;
  }

  .overlay-register-loading .dot-3{
    opacity: 0.3;
  }
      `}</style>
      <section id="section-popup" className="popup-section">
        <div className="loading-card">
          <img src="/images/10_18085.svg" alt="Loading Spinner" className="spinner-icon" />
    
          <div className="text-content">
            <h2 className="title">Memproses pendaftaran</h2>
            <p className="description">Mohon tunggu sebentar, kami sedang memverifikasi data kamu. Jangan tutup halaman ini.</p>
          </div>

          <div className="loading-dots">
            <div className="dot dot-1"></div>
            <div className="dot dot-2"></div>
            <div className="dot dot-3"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
