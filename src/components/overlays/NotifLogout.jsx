export default function NotifLogout() {
  return (
    <div className="page overlay-page overlay-logout">
      <style>{`
/* ---- global (scoped under .overlay-logout) ---- */
.overlay-logout{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #ffffff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.overlay-logout *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-logout) ---- */

/* CSS for section section:LogoutModal */
.overlay-logout .modal-section{
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    width: 100%;
    max-width: 412px;
    margin: 0 auto;
    background-color: #ffffff;
    padding: 20px;
  }

  .overlay-logout .modal-card{
    background-color: #ffffff;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 296px;
    padding: 24px 20px 20px 20px;
    border-radius: 24px;
    box-shadow: 0px 24px 48px 0px rgba(15, 23, 42, 0.3);
    gap: 6px;
  }

  .overlay-logout .modal-icon-wrapper{
    background-color: #fef2f2;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 60px;
    height: 60px;
    border-radius: 30px;
  }

  .overlay-logout .modal-icon{
    width: 26px;
    height: 26px;
    object-fit: contain;
  }

  .overlay-logout .modal-header{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding-top: 8px;
  }

  .overlay-logout .modal-title{
    color: #0f172a;
    font-size: 18px;
    font-weight: 700;
    margin: 0;
    text-align: center;
  }

  .overlay-logout .modal-body{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .overlay-logout .modal-description{
    color: #64748b;
    font-size: 14px;
    font-weight: 400;
    line-height: 1.4;
    text-align: center;
    margin: 0;
  }

  .overlay-logout .modal-actions{
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    gap: 10px;
    width: 100%;
    padding-top: 14px;
  }

  .overlay-logout .btn{
    display: flex;
    justify-content: center;
    align-items: center;
    height: 46px;
    border-radius: 14px;
    font-family: 'Noto Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    flex: 1;
    transition: opacity 0.2s ease;
  }

  .overlay-logout .btn:hover{
    opacity: 0.9;
  }

  .overlay-logout .btn-secondary{
    background-color: #f1f5f9;
    color: #0f172a;
  }

  .overlay-logout .btn-primary{
    background-color: #dc2626;
    color: #ffffff;
    box-shadow: 0px 8px 18px 0px rgba(220, 38, 38, 0.25);
  }
      `}</style>
      <section id="section-logout-modal" className="modal-section">
        <div className="modal-card">
          <div className="modal-icon-wrapper">
            <img src="/images/75_1582.svg" alt="Logout Icon" className="modal-icon" />
          </div>
    
          <div className="modal-header">
            <h3 className="modal-title">Keluar dari akun?</h3>
          </div>
    
          <div className="modal-body">
            <p className="modal-description">Kamu perlu masuk lagi dengan nomor ponsel untuk melanjutkan latihan di Sentra.</p>
          </div>
    
          <div className="modal-actions">
            <button className="btn btn-secondary">Batal</button>
            <button className="btn btn-primary">Ya, Keluar</button>
          </div>
        </div>
      </section>
    </div>
  );
}
