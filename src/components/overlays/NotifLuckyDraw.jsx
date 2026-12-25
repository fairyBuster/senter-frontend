export default function NotifLuckyDraw() {
  return (
    <div className="page overlay-page overlay-lucky-draw">
      <style>{`
/* ---- global (scoped under .overlay-lucky-draw) ---- */
.overlay-lucky-draw *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.overlay-lucky-draw{
  font-family: 'Noto Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #e2e8f0; /* Added a subtle background for contrast outside the mobile view */
}
/* ---- sections (scoped under .overlay-lucky-draw) ---- */

/* CSS for section section:Modal */
.overlay-lucky-draw #section-modal{
    /* Mobile screen constraints based on Figma */
    max-width: 412px;
    margin: 0 auto;
    min-height: 100vh;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .overlay-lucky-draw .modal-container{
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .overlay-lucky-draw .modal-card{
    width: 304px;
    background-color: #ffffff;
    border-radius: 24px;
    box-shadow: 0px 24px 48px 0px rgba(15, 23, 42, 0.3);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  /* Header Section */
  .overlay-lucky-draw .modal-header{
    height: 97px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    position: relative;
    display: flex;
    justify-content: center;
  }

  .overlay-lucky-draw .roulette-image{
    position: absolute;
    top: -2px;
    width: 108px;
    height: 102px;
    object-fit: contain;
    z-index: 1;
  }

  .overlay-lucky-draw .success-badge{
    position: absolute;
    bottom: -24px; /* Half of the height to overlap perfectly */
    left: 50%;
    transform: translateX(-50%);
    width: 48px;
    height: 48px;
    background-color: #16a34a;
    border: 4px solid #ffffff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }

  .overlay-lucky-draw .success-badge img{
    width: 22px;
    height: 22px;
  }

  /* Content Section */
  .overlay-lucky-draw .modal-content{
    padding: 40px 20px 20px; /* Top padding accounts for the overlapping badge */
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .overlay-lucky-draw .subtitle{
    font-size: 14px;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 4px;
  }

  .overlay-lucky-draw .title{
    font-size: 22px;
    font-weight: 700;
    color: #16a34a;
    margin-bottom: 12px;
  }

  .overlay-lucky-draw .description{
    font-size: 12px;
    font-weight: 400;
    color: #64748b;
    line-height: 1.5;
    margin-bottom: 16px;
  }

  .overlay-lucky-draw .info-badge-wrapper{
    margin-bottom: 24px;
  }

  .overlay-lucky-draw .info-badge{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #f1f5f9;
    color: #475569;
    font-size: 11px;
    font-weight: 500;
    padding: 0 12px;
    height: 28px;
    border-radius: 14px;
  }

  /* Buttons */
  .overlay-lucky-draw .action-buttons{
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .overlay-lucky-draw .btn{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  .overlay-lucky-draw .btn:hover{
    opacity: 0.9;
  }

  .overlay-lucky-draw .btn-primary{
    height: 48px;
    border-radius: 14px;
    background: linear-gradient(180deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  }

  .overlay-lucky-draw .btn-secondary{
    height: 46px;
    border-radius: 14px;
    background-color: #f1f5f9;
    color: #334155;
  }
      `}</style>
      <section id="section-modal">
        <div className="modal-container">
          <div className="modal-card">
      
            {/* Header with Gradient and Overlapping Elements */}
            <div className="modal-header">
              <img src="/images/34a9882222edb5fd5d38ceca375763feb112daf2.png" alt="Roulette Wheel" className="roulette-image" />
              <div className="success-badge">
                <img src="/images/97_1134.svg" alt="Success Checkmark" />
              </div>
            </div>

            {/* Content Area */}
            <div className="modal-content">
              <h3 className="subtitle">Selamat, kamu dapat</h3>
              <h2 className="title">Power bank</h2>
              <p className="description">
                Hadiah akan dikirim ke alamat pengiriman<br />
                kamu dalam 3 hari kerja.
              </p>
        
              <div className="info-badge-wrapper">
                <span className="info-badge">Sisa 1x putar gratis hari ini</span>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button className="btn btn-primary">Putar Lagi</button>
                <button className="btn btn-secondary">Tutup</button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
