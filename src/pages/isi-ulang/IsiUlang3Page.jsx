export default function IsiUlang3Page() {
  return (
    <div className="page page-isi-ulang-3">
      <style>{`
/* ---- global (scoped under .page-isi-ulang-3) ---- */
.page-isi-ulang-3{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  background-image: linear-gradient(90deg, #e2e8f0 0, #e2e8f0 calc(50% - 206px), #f5f7fa calc(50% - 206px), #f5f7fa calc(50% + 206px), #e2e8f0 calc(50% + 206px));
}
.page-isi-ulang-3 section{
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
}
.page-isi-ulang-3 *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-isi-ulang-3) ---- */

/* CSS for section section:Header */
.page-isi-ulang-3 #section-header{
  position: relative;
  z-index: 10;
  background-color: transparent;
}
.page-isi-ulang-3 .header{
  padding: 12px 16px;
  height: 60px;
  display: flex;
  align-items: center;
}
.page-isi-ulang-3 .back-btn{
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(2px);
  border: none;
  border-radius: 10px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

/* CSS for section section:Hero */
.page-isi-ulang-3 #section-hero{
  position: relative;
}
.page-isi-ulang-3 .hero{
  padding: 7px 20px 20px;
  position: relative;
}
.page-isi-ulang-3 .hero-bg{
  position: absolute;
  top: -60px;
  right: 26px;
  width: 222px;
  height: 170px;
  opacity: 0.5;
  z-index: 0;
  pointer-events: none;
}
.page-isi-ulang-3 .hero-content{
  position: relative;
  z-index: 1;
}
.page-isi-ulang-3 .hero h1{
  font-size: 26px;
  font-weight: 700;
  line-height: 34px;
  color: #0f172a;
  margin: 0 0 8px 0;
}
.page-isi-ulang-3 .hero p{
  font-size: 13px;
  color: #64748b;
  margin: 0;
  line-height: 20px;
  max-width: 280px;
}

/* CSS for section section:QRCode */
.page-isi-ulang-3 #section-qrcode{
  position: relative;
  z-index: 2;
}
.page-isi-ulang-3 .qr-stack{
  position: relative;
  width: 320px;
  height: 396px;
  margin: 1px auto 0;
}
.page-isi-ulang-3 .qr-main-bg{
  position: absolute;
  top: 26px;
  left: 0;
  width: 320px;
  height: 370px;
  background: linear-gradient(135deg, #94a3b8 0%, #475569 60%, #0f172a 100%);
  border-radius: 24px;
  z-index: 1;
  overflow: hidden;
}
.page-isi-ulang-3 .qr-pattern{
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 336px;
  object-fit: fill;
  z-index: 1;
}
.page-isi-ulang-3 .amount-card{
  position: absolute;
  top: 0;
  left: 14px;
  width: 292px;
  height: 62px;
  background: #ffffff;
  border-radius: 20px 20px 0 0;
  box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.1);
  padding: 13px 16px 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 2;
}
.page-isi-ulang-3 .amount-card::after{
  content: '';
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 20.5px;
  background: #ffffff;
  clip-path: polygon(0 0, 100% 0, 57.88% 100%, 42.12% 100%);
}
.page-isi-ulang-3 .amount-card .label{
  font-size: 11px;
  color: #94a3b8;
}
.page-isi-ulang-3 .amount-card .amount{
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
}
.page-isi-ulang-3 .qr-content{
  position: absolute;
  top: 60px;
  left: 0;
  width: 320px;
  height: 336px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-isi-ulang-3 .qr-box{
  background: #ffffff;
  padding: 10px;
  border-radius: 18px;
  margin-top: 44px;
  margin-bottom: 16px;
}
.page-isi-ulang-3 .qr-box img{
  width: 136px;
  height: 136px;
  display: block;
}
.page-isi-ulang-3 .qr-box .sntr-qr-empty{
  width: 136px;
  min-height: 136px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-sizing: border-box;
  text-align: center;
  font-size: 12.5px;
  line-height: 18px;
  color: #0f172a;
  opacity: 0.7;
}
.page-isi-ulang-3 .status{
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 4px 0;
}
.page-isi-ulang-3 .countdown{
  color: rgba(255, 255, 255, 0.65);
  font-size: 12px;
  opacity: 1;
  margin: 0 0 16px 0;
}
.page-isi-ulang-3 .qr-actions{
  display: flex;
  gap: 10px;
}
.page-isi-ulang-3 .action-btn{
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 18px;
  height: 36px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
.page-isi-ulang-3 .action-btn img{
  width: 14px;
  height: 14px;
}

/* CSS for section section:Instructions */
.page-isi-ulang-3 #section-instructions{
  padding: 20px;
}
.page-isi-ulang-3 .instructions-card{
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}
.page-isi-ulang-3 .inst-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px 9px;
}
.page-isi-ulang-3 .inst-title-group{
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-isi-ulang-3 .inst-title-group img{
  width: 14px;
  height: 14px;
}
.page-isi-ulang-3 .inst-title-group h3{
  font-size: 11px;
  font-weight: 700;
  color: #64748b;
  margin: 0 0 2px 0;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.page-isi-ulang-3 .inst-title-group p{
  font-size: 11px;
  color: #94a3b8;
  margin: 0;
}
.page-isi-ulang-3 .inst-header > img{
  width: 16px;
  height: 16px;
}
.page-isi-ulang-3 .inst-content{
  padding: 0 12px 5px 16px;
}
.page-isi-ulang-3 .inst-content h4{
  font-size: 12px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 8px 0;
}
.page-isi-ulang-3 .steps{
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
}
.page-isi-ulang-3 .steps li{
  display: flex;
  gap: 10px;
  padding: 9px 0;
  border-top: 1px solid #f1f5f9;
}
.page-isi-ulang-3 .steps li:first-child{
  border-top: none;
}
.page-isi-ulang-3 .step-num{
  font-size: 11px;
  line-height: 18px;
  color: #94a3b8;
  font-weight: 700;
  width: 16px;
  flex-shrink: 0;
}
.page-isi-ulang-3 .steps p{
  flex: 1;
  min-width: 0;
  font-size: 12px;
  color: #475569;
  margin: 0;
  line-height: 18px;
}

/* CSS for section section:Actions */
.page-isi-ulang-3 #section-actions{
  margin-top: 0;
}
.page-isi-ulang-3 .actions-container{
  background: #f5f7fa;
  padding: 22px 20px 30px;
  box-shadow: 0px -6px 20px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-isi-ulang-3 .btn-primary{
  background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  color: #ffffff;
  border: none;
  border-radius: 14px;
  height: 52px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-isi-ulang-3 .btn-secondary{
  background: #ffffff;
  color: #334155;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  height: 48px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
      `}</style>
      <section id="section-header">
        <header className="header">
          <button className="back-btn">
            <img src="/images/31_733.svg" alt="Back" />
          </button>
        </header>
      </section>
      <section id="section-hero">
        <div className="hero">
          <img className="hero-bg" src="/images/c158cac4b608c822d565627f123072ea98aa2207.png" alt="" />
          <div className="hero-content">
            <h1>Scan untuk bayar</h1>
            <p>Gunakan aplikasi bank atau e-wallet yang mendukung QRIS.</p>
          </div>
        </div>
      </section>
      <section id="section-qrcode">
        <div className="qr-stack">
          <div className="qr-main-bg">
            <img className="qr-pattern" src="/images/31_753.svg" alt="" />
          </div>
          <div className="amount-card">
            <span className="label">Nominal deposit</span>
            <span className="amount">Rp 5.000.000</span>
          </div>
          <div className="qr-content">
            <div className="qr-box">
              <img src="/images/31_759.svg" alt="QR Code" />
            </div>
            <h2 className="status">Menunggu pembayaran</h2>
            <p className="countdown">Kode berlaku sampai 14:59</p>
            <div className="qr-actions">
              <button className="action-btn">
                <img src="/images/31_1093.svg" alt="" /> Simpan QR
              </button>
              <button className="action-btn">
                <img src="/images/31_1097.svg" alt="" /> Bagikan
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="section-instructions">
        <div className="instructions-card">
          <div className="inst-header">
            <div className="inst-title-group">
              <img src="/images/31_1104.svg" alt="Info" />
              <div>
                <h3>Panduan pembayaran</h3>
                <p>Cara bayar dan ketentuan</p>
              </div>
            </div>
            <img src="/images/31_1112.svg" alt="Expand" />
          </div>
          <div className="inst-content">
            <h4>Cara bayar</h4>
            <ol className="steps">
              <li>
                <span className="step-num">01</span>
                <p>Buka aplikasi bank atau e-wallet yang mendukung QRIS.</p>
              </li>
              <li>
                <span className="step-num">02</span>
                <p>Pilih menu scan atau bayar QR, lalu arahkan ke kode di&nbsp;atas.</p>
              </li>
              <li>
                <span className="step-num">03</span>
                <p>Cek nominal Rp 5.000.000, lalu konfirmasi pembayaran.</p>
              </li>
              <li>
                <span className="step-num">04</span>
                <p>Saldo masuk otomatis setelah pembayaran berhasil.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section id="section-actions">
        <div className="actions-container">
          <button className="btn-primary">Saya Sudah Bayar</button>
          <button className="btn-secondary">Ganti Metode</button>
        </div>
      </section>
    </div>
  );
}
