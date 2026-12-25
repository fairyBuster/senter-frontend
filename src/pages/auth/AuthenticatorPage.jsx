const CODE_BOXES = [0, 1, 2, 3, 4, 5];

export default function AuthenticatorPage() {
  return (
    <div className="page page-authenticator">
      <style>{`
/* ---- global (scoped under .page-authenticator) ---- */
.page-authenticator{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-authenticator *{
  box-sizing: border-box;
}

.page-authenticator h1, .page-authenticator h2, .page-authenticator h3, .page-authenticator p{
  margin: 0;
}

.page-authenticator .card{
  background-color: #ffffff;
  border-radius: 18px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  margin: 0 20px 8px 20px;
}

.page-authenticator .step-header{
  display: flex;
  gap: 12px;
}

.page-authenticator .step-badge{
  width: 28px;
  height: 28px;
  border-radius: 9px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}

.page-authenticator .step-content{
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.page-authenticator .step-title{
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.page-authenticator .step-desc{
  color: #64748b;
  font-size: 12px;
  line-height: 17px;
}
/* ---- sections (scoped under .page-authenticator) ---- */

/* CSS for section section:Header */
.page-authenticator #section-header{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
}
.page-authenticator .header{
  display: flex;
  align-items: center;
  gap: 12px;
  height: 60px;
  padding: 0 16px;
}
.page-authenticator .back-btn{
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
  padding: 0;
}
.page-authenticator .header-title{
  color: #0f172a;
  font-size: 16px;
  font-weight: 700;
}

/* CSS for section section:Intro */
.page-authenticator #section-intro{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
}
.page-authenticator .intro{
  padding: 0 20px 10px 20px;
}
.page-authenticator .intro p{
  color: #64748b;
  font-size: 14px;
  line-height: 1.4;
}

/* CSS for section section:Step1 */
.page-authenticator #section-step1{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
}
.page-authenticator .step-card{
  padding: 14px;
}

/* CSS for section section:Step2 */
.page-authenticator #section-step2{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
}
.page-authenticator .step2-card{
  padding: 24px 14px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-authenticator .qr-container{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 176px;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: inset 0 0 0 1.5px #e2e8f0;
  margin: 0 auto;
  width: 170px;
}
.page-authenticator .qr-image{
  width: 150px;
  height: 150px;
}
.page-authenticator .manual-divider{
  text-align: center;
  margin-top: 8px;
}
.page-authenticator .manual-divider span{
  color: #94a3b8;
  font-size: 12px;
}
.page-authenticator .key-container{
  background-color: #f1f5f9;
  border-radius: 12px;
  height: 46px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 6px 0 14px;
}
.page-authenticator .key-text{
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.page-authenticator .copy-btn{
  background-color: #ffffff;
  border: none;
  border-radius: 9px;
  box-shadow: 0px 1px 2px 0px rgba(15, 23, 42, 0.08);
  height: 34px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}
.page-authenticator .copy-btn span{
  color: #0f172a;
  font-size: 12px;
  font-weight: 700;
}

/* CSS for section section:Step3 */
.page-authenticator #section-step3{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
}
.page-authenticator .step3-card{
  padding: 24px 14px 28px 14px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.page-authenticator .code-inputs{
  display: flex;
  justify-content: center;
  gap: 8px;
}
.page-authenticator .code-box{
  width: 50px;
  height: 50px;
  background-color: #f1f5f9;
  border: none;
  outline: none;
  padding: 0;
  margin: 0;
  border-radius: 12px;
  text-align: center;
  font-family: 'Noto Sans', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  caret-color: #0f172a;
  -webkit-appearance: none;
  appearance: none;
}
.page-authenticator .code-box.active{
  background-color: transparent;
  box-shadow: inset 0 0 0 2px #0f172a;
}

/* CSS for section section:Note */
.page-authenticator #section-note{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  padding-bottom: 110px; /* Space for fixed footer */
}
.page-authenticator .note-card{
  padding: 14px 16px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-authenticator .note-header{
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-authenticator .note-title{
  color: #64748b;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.page-authenticator .note-text{
  color: #475569;
  font-size: 12px;
  line-height: 1.5;
}

/* CSS for section section:Footer */
.page-authenticator #section-footer{
  width: 100%;
  max-width: 412px;
}
.page-authenticator .footer{
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  background-color: #ffffff;
  padding: 16px 20px 26px 20px;
  box-shadow: 0px -6px 20px 0px rgba(15, 23, 42, 0.06);
  z-index: 10;
}
.page-authenticator .primary-btn{
  width: 100%;
  height: 52px;
  border-radius: 14px;
  border: none;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
      `}</style>
      <section id="section-header">
        <header className="header">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/90_6019.svg" alt="" />
          </button>
          <h1 className="header-title">Authenticator</h1>
        </header>
      </section>
      <section id="section-intro">
        <div className="intro">
          <p>Tambahkan lapisan keamanan. Setiap masuk dan tarik dana, kamu perlu kode 6 digit dari aplikasi authenticator.</p>
        </div>
      </section>
      <section id="section-step1">
        <div className="card step-card">
          <div className="step-header">
            <div className="step-badge">1</div>
            <div className="step-content">
              <h2 className="step-title">Pasang aplikasi authenticator</h2>
              <p className="step-desc">Contohnya Google Authenticator atau Microsoft Authenticator.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-step2" className="sntr-hidden">
        <div className="card step2-card">
          <div className="step-header">
            <div className="step-badge">2</div>
            <div className="step-content">
              <h2 className="step-title">Pindai kode QR</h2>
              <p className="step-desc">Buka aplikasi authenticator, lalu pindai kode di bawah ini.</p>
            </div>
          </div>
          <div className="qr-container">
            <img className="qr-image" alt="QR Code" />
          </div>
          <div className="manual-divider">
            <span>atau masukkan kunci ini secara manual</span>
          </div>
          <div className="key-container">
            <span className="key-text"></span>
            <button className="copy-btn">
              <img src="/images/90_6053.svg" alt="" />
              <span>Salin</span>
            </button>
          </div>
        </div>
      </section>
      <section id="section-step3" className="sntr-hidden">
        <div className="card step3-card">
          <div className="step-header">
            <div className="step-badge">3</div>
            <div className="step-content">
              <h2 className="step-title">Masukkan kode 6 digit</h2>
              <p className="step-desc">Ketik kode yang muncul di aplikasi authenticator.</p>
            </div>
          </div>
          <div className="code-inputs">
            {CODE_BOXES.map((i) => (
              <input
                key={i}
                className="code-box"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                aria-label={`Digit ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
      <section id="section-note">
        <div className="card note-card">
          <div className="note-header">
            <img src="/images/90_6079.svg" alt="Info" />
            <span className="note-title">Catatan</span>
          </div>
          <p className="note-text">Simpan kunci di atas di tempat aman. Kalau HP kamu hilang, kunci ini dipakai untuk memulihkan authenticator.</p>
        </div>
      </section>
      <section id="section-footer">
        <footer className="footer">
          <button className="primary-btn">Hubungkan</button>
        </footer>
      </section>
    </div>
  );
}
