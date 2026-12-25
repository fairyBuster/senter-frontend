export default function IkatBank1Page() {
  return (
    <div className="page page-ikat-bank-1">
      <style>{`
/* ---- global (scoped under .page-ikat-bank-1) ---- */
.page-ikat-bank-1 *{
  box-sizing: border-box;
}

.page-ikat-bank-1{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.page-ikat-bank-1 .mobile-container{
  width: 100%;
  max-width: 412px;
  position: relative;
}
/* ---- sections (scoped under .page-ikat-bank-1) ---- */

/* CSS for section section:Background */
.page-ikat-bank-1 #section-background{
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  height: 100%;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.page-ikat-bank-1 .bg-wrapper{
  position: relative;
  width: 100%;
  height: 100%;
}

.page-ikat-bank-1 .bg-image{
  position: absolute;
  top: -50px;
  right: -200px;
  width: 800px;
  max-width: none;
  height: auto;
  opacity: 0.5;
}

/* CSS for section section:Header */
.page-ikat-bank-1 #section-header{
  z-index: 1;
}

.page-ikat-bank-1 .header{
  display: flex;
  align-items: center;
  gap: 12px;
  height: 60px;
  padding: 0 16px;
}

.page-ikat-bank-1 .back-btn{
  width: 36px;
  height: 36px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
  padding: 0;
}

.page-ikat-bank-1 .back-btn img{
  width: 18px;
  height: 18px;
}

.page-ikat-bank-1 .page-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

/* CSS for section section:Main */
.page-ikat-bank-1 #section-main{
  z-index: 1;
  flex: 1;
}

.page-ikat-bank-1 .main-content{
  padding: 4px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-ikat-bank-1 .info-text{
  font-size: 13px;
  line-height: 20px;
  color: #64748b;
  margin: 0;
}

.page-ikat-bank-1 .saved-accounts-section{
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.page-ikat-bank-1 .section-title{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.page-ikat-bank-1 .bank-card{
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  padding: 16px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.page-ikat-bank-1 .bank-logo-wrapper{
  width: 72px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}

.page-ikat-bank-1 .bank-logo{
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.page-ikat-bank-1 .bank-details{
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.page-ikat-bank-1 .bank-name{
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}

.page-ikat-bank-1 .bank-account, .page-ikat-bank-1 .bank-owner{
  font-size: 12px;
  color: #64748b;
}

.page-ikat-bank-1 .badge-primary{
  background-color: #0f172a;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  height: 24px;
  padding: 0 10px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
      `}</style>
      <section id="section-background" className="mobile-container">
        <div className="bg-wrapper">
          <img src="/images/9e64efb9e4a620e94640eb21ff157f606d009cdd.png" className="bg-image" alt="" />
        </div>
      </section>
      <section id="section-header" className="mobile-container">
        <header className="header">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/40_1707.svg" alt="Back icon" />
          </button>
          <h1 className="page-title">Rekening bank</h1>
        </header>
      </section>
      <section id="section-main" className="mobile-container">
        <div className="main-content">
          <p className="info-text">
            Rekening ini dipakai sebagai tujuan penarikan dana. Anda hanya bisa menambahkan rekening satu kali, untuk mengubah rekening harap hubungi layanan pelanggan.
          </p>
    
          <div className="saved-accounts-section">
            <h2 className="section-title">Rekening tersimpan</h2>
      
            <div className="bank-card">
              <div className="bank-logo-wrapper">
                <img src="/images/daee1043e6814926b793a24b20a5e546beaee9b1.png" className="bank-logo" alt="Bank BCA Logo" />
              </div>
        
              <div className="bank-details">
                <span className="bank-name">Bank BCA</span>
                <span className="bank-account">•••• 4821</span>
                <span className="bank-owner">a.n. Lorem Ipsum</span>
              </div>
        
              <div className="badge-primary">Utama</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
