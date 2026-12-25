export default function PopupLamaranTerkirim() {
  return (
    <div className="page overlay-page overlay-lamaran-terkirim">
      <style>{`
/* ---- global (scoped under .overlay-lamaran-terkirim) ---- */
.overlay-lamaran-terkirim{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #ffffff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.overlay-lamaran-terkirim *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-lamaran-terkirim) ---- */

/* CSS for section section:Popup */
.overlay-lamaran-terkirim #section-popup{
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    width: 100%;
    background-color: #ffffff;
    padding: 20px;
  }

  .overlay-lamaran-terkirim .popup-container{
    width: 100%;
    max-width: 412px; /* Based on root frame width */
    display: flex;
    justify-content: center;
  }

  .overlay-lamaran-terkirim .popup-card{
    width: 100%;
    max-width: 300px;
    background-color: #ffffff;
    border-radius: 20px;
    box-shadow: none;
    padding: 28px 24px 24px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .overlay-lamaran-terkirim .icon-success{
    width: 72px;
    height: 72px;
    margin-bottom: 18px;
    display: block;
  }

  .overlay-lamaran-terkirim .popup-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 8px 0;
    line-height: 1.2;
  }

  .overlay-lamaran-terkirim .popup-description{
    font-size: 12px;
    font-weight: 400;
    color: #475569; /* Slightly lighter text for better hierarchy */
    line-height: 1.5;
    margin: 0 0 22px 0;
  }

  .overlay-lamaran-terkirim .btn{
    width: 100%;
    border-radius: 12px;
    font-family: 'Noto Sans', sans-serif;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    border: none;
    transition: opacity 0.2s ease;
  }

  .overlay-lamaran-terkirim .btn:hover{
    opacity: 0.9;
  }

  .overlay-lamaran-terkirim .btn-primary{
    height: 50px;
    background: linear-gradient(90deg, #404c61 0%, #252f43 100%);
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 10px;
  }

  .overlay-lamaran-terkirim .btn-secondary{
    height: 44px;
    background: transparent;
    color: #0f172a;
    font-size: 12px;
    font-weight: 600;
  }
      `}</style>
      <section id="section-popup">
        <div className="popup-container">
          <div className="popup-card">
            <img src="/images/11_22042.svg" alt="Success Icon" className="icon-success" />
      
            <h2 className="popup-title">Lamaran terkirim!</h2>
      
            <p className="popup-description">
              Terima kasih. Lamaranmu sudah kami terima. Kami akan menghubungi lewat email dalam 7 hari kerja.
            </p>
      
            <button className="btn btn-primary">Kembali ke Karier</button>
            <button className="btn btn-secondary">Lihat lowongan lain</button>
          </div>
        </div>
      </section>
    </div>
  );
}
