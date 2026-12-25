export default function PopupRegisterGagal() {
  return (
    <div className="page overlay-page overlay-register-gagal">
      <style>{`
/* ---- global (scoped under .overlay-register-gagal) ---- */
.overlay-register-gagal{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f8fafc;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.overlay-register-gagal *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-register-gagal) ---- */

/* CSS for section section:Popup */
.overlay-register-gagal .screen-container{
  width: 100%;
  max-width: 412px;
  min-height: 100vh;
  background-color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  position: relative;
}

.overlay-register-gagal .modal-card{
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 300px;
  padding: 28px 24px 24px 24px;
  border-radius: 20px;
  box-shadow: 0px 24px 60px 0px rgba(0, 0, 0, 0.15);
}

.overlay-register-gagal .modal-icon{
  width: 72px;
  height: 72px;
  margin-bottom: 18px;
}

.overlay-register-gagal .modal-title{
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px 0;
  text-align: center;
}

.overlay-register-gagal .modal-description{
  color: #64748b;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  text-align: center;
  margin: 0 0 22px 0;
}

.overlay-register-gagal .modal-button{
  width: 100%;
  height: 50px;
  border-radius: 12px;
  background: linear-gradient(90deg, #617188 0%, #141c30 100%);
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: opacity 0.2s ease;
}

.overlay-register-gagal .modal-button:hover{
  opacity: 0.9;
}
      `}</style>
      <section id="section-popup" className="screen-container">
        <div className="modal-card">
          <img src="/images/10_17400.svg" alt="Error Icon" className="modal-icon" />
          <h3 className="modal-title">Pendaftaran gagal</h3>
          <p className="modal-description">Kode captcha yang kamu masukkan tidak sesuai. Periksa kembali kodenya lalu coba lagi.</p>
          <button className="modal-button">Coba lagi</button>
        </div>
      </section>
    </div>
  );
}
