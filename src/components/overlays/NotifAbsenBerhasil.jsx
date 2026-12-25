export default function NotifAbsenBerhasil() {
  return (
    <div className="page overlay-page overlay-absen-berhasil">
      <style>{`
/* ---- global (scoped under .overlay-absen-berhasil) ---- */
.overlay-absen-berhasil{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f8fafc;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.overlay-absen-berhasil *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-absen-berhasil) ---- */

/* CSS for section section:Modal */
.overlay-absen-berhasil #section-modal .modal-container{
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
  }

  .overlay-absen-berhasil #section-modal .modal-card{
    width: 100%;
    max-width: 304px;
    background-color: #ffffff;
    border-radius: 24px;
    box-shadow: 0px 24px 48px 0px rgba(15, 23, 42, 0.3);
    display: flex;
    flex-direction: column;
  }

  .overlay-absen-berhasil #section-modal .modal-header{
    height: 98px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border-radius: 24px 24px 0 0;
    position: relative;
    display: flex;
    justify-content: center;
  }

  .overlay-absen-berhasil #section-modal .calendar-img{
    position: absolute;
    top: -8px;
    width: 119px;
    height: 114px;
    object-fit: contain;
  }

  .overlay-absen-berhasil #section-modal .success-icon-wrapper{
    position: absolute;
    bottom: -24px;
    width: 48px;
    height: 48px;
    background-color: #16a34a;
    border: 4px solid #ffffff;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10;
  }

  .overlay-absen-berhasil #section-modal .success-icon{
    width: 22px;
    height: 22px;
  }

  .overlay-absen-berhasil #section-modal .modal-body{
    padding: 36px 20px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .overlay-absen-berhasil #section-modal .modal-title{
    color: #0f172a;
    font-size: 16px;
    font-weight: 700;
    margin: 0;
    line-height: 1.4;
  }

  .overlay-absen-berhasil #section-modal .modal-amount{
    color: #16a34a;
    font-size: 20px;
    font-weight: 700;
    margin: 8px 0 0;
    line-height: 1.4;
  }

  .overlay-absen-berhasil #section-modal .modal-desc{
    color: #64748b;
    font-size: 12px;
    line-height: 1.5;
    margin: 6px 0 0;
  }

  .overlay-absen-berhasil #section-modal .modal-btn{
    margin-top: 24px;
    width: 100%;
    height: 48px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    border: none;
    border-radius: 14px;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: opacity 0.2s ease;
  }

  .overlay-absen-berhasil #section-modal .modal-btn:hover{
    opacity: 0.9;
  }
      `}</style>
      <section id="section-modal">
        <div className="modal-container">
          <div className="modal-card">
      
            {/* Header Section with Gradient and Images */}
            <div className="modal-header">
              <img src="/images/ca561d76d53e9b82187d1d7198676395902c94f3.png" alt="Calendar Illustration" className="calendar-img" />
        
              {/* Overlapping Success Icon */}
              <div className="success-icon-wrapper">
                <img src="/images/82_3173.svg" alt="Success Checkmark" className="success-icon" />
              </div>
            </div>

            {/* Body Section with Text and Button */}
            <div className="modal-body">
              <h3 className="modal-title">Absen berhasil</h3>
              <p className="modal-amount">—</p>
              <p className="modal-desc">Kamu sudah absen hari ini.<br />Bonus sudah masuk ya.</p>
        
              <button className="modal-btn">Oke, Mengerti</button>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
