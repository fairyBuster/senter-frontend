export default function IsiUlang2Page() {
  return (
    <div className="page page-isi-ulang-2">
      <style>{`
/* ---- global (scoped under .page-isi-ulang-2) ---- */
.page-isi-ulang-2{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  -webkit-font-smoothing: antialiased;
}

.page-isi-ulang-2 *{
  box-sizing: border-box;
}

.page-isi-ulang-2 .mobile-section{
  max-width: 414px;
  margin: 0 auto;
  position: relative;
}
/* ---- sections (scoped under .page-isi-ulang-2) ---- */

/* CSS for section section:Header */
.page-isi-ulang-2 .header-bg{
  background-color: #0f172a;
  padding: 12px 18px 64px 20px;
  border-bottom-left-radius: 28px;
  border-bottom-right-radius: 28px;
  overflow: hidden;
  color: #ffffff;
}
.page-isi-ulang-2 .header-blur-1{
  position: absolute;
  width: 218px;
  height: 218px;
  left: -69px;
  top: 30px;
  background-color: #64748b;
  border-radius: 109px;
  filter: blur(29px);
  opacity: 0.9;
  z-index: 0;
}
.page-isi-ulang-2 .header-blur-2{
  position: absolute;
  width: 140px;
  height: 140px;
  right: 61px;
  top: 172px;
  background-color: #94a3b8;
  border-radius: 70px;
  filter: blur(29px);
  opacity: 0.35;
  z-index: 0;
}
.page-isi-ulang-2 .header-image{
  position: absolute;
  width: 127px;
  height: 203px;
  right: -2px;
  top: -24px;
  object-fit: cover;
  transform: scaleY(-1);
  z-index: 1;
}
.page-isi-ulang-2 .header-top{
  position: relative;
  z-index: 2;
  margin: 0 0 42px -4px;
}
.page-isi-ulang-2 .back-btn{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}
.page-isi-ulang-2 .header-content{
  position: relative;
  z-index: 2;
}
.page-isi-ulang-2 .header-title{
  font-size: 28px;
  font-weight: 700;
  line-height: 36px;
  margin: 0 0 8px 0;
}
.page-isi-ulang-2 .header-subtitle{
  font-size: 13px;
  line-height: 20px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

/* CSS for section section:Deposit */
.page-isi-ulang-2 .deposit-bg{
  background-color: transparent;
  padding: 0 18px 0 20px;
  margin-top: -28px;
  z-index: 10;
}
.page-isi-ulang-2 .deposit-bg::before{
  content: '';
  position: absolute;
  top: 28px;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #f5f7fa;
  z-index: -1;
}
.page-isi-ulang-2 .deposit-card{
  background-color: #ffffff;
  border-radius: 14px;
  padding: 18px 16px 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  transform: translateY(0.25px);
}
.page-isi-ulang-2 .deposit-info{
  display: flex;
  flex-direction: column;
  gap: 0;
}
.page-isi-ulang-2 .deposit-label{
  font-size: 12px;
  color: #64748b;
}
.page-isi-ulang-2 .deposit-amount{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}
.page-isi-ulang-2 .deposit-change{
  font-size: 12px;
  font-weight: 700;
  color: #334155;
  text-decoration: none;
}

/* CSS for section section:PaymentMethods */
.page-isi-ulang-2 .payment-methods-bg{
  background-color: #f5f7fa;
  padding: 37.5px 18px 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 19.5px;
}
.page-isi-ulang-2 .qris-card{
  background-color: #1e293b;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0px 12px 28px 0px rgba(15, 23, 42, 0.22);
  position: relative;
  overflow: hidden;
  transform: translateY(-0.5px);
}
.page-isi-ulang-2 .qris-blur{
  position: absolute;
  width: 140px;
  height: 140px;
  right: -35px;
  top: -45px;
  background-color: #cbd5e1;
  border-radius: 70px;
  filter: blur(27px);
  opacity: 0.375;
  z-index: 0;
}
.page-isi-ulang-2 .qris-icon-wrapper{
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}
.page-isi-ulang-2 .qris-details{
  display: flex;
  flex-direction: column;
  gap: 2px;
  position: relative;
  z-index: 1;
  flex: 1;
}
.page-isi-ulang-2 .qris-title{
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  line-height: 20px;
  margin: 0;
}
.page-isi-ulang-2 .qris-desc{
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
  line-height: 16px;
  max-width: 180px;
}
.page-isi-ulang-2 .coming-soon-container{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-isi-ulang-2 .coming-soon-title{
  font-size: 12px;
  font-weight: 600;
  color: #94a3b8;
  margin: 0;
}
.page-isi-ulang-2 .method-card-disabled{
  background-color: #ffffff;
  border: none;
  border-radius: 14px;
  padding: 12px 16px 12px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  opacity: 0.7;
}
.page-isi-ulang-2 .method-logo{
  width: 48px;
  height: 20px;
  object-fit: contain;
}
.page-isi-ulang-2 .method-name{
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
  flex: 1;
}
.page-isi-ulang-2 .badge-segera{
  background-color: #f1f5f9;
  color: #94a3b8;
  font-size: 10px;
  font-weight: 700;
  line-height: 12px;
  padding: 4px 8px;
  border-radius: 6px;
  letter-spacing: 0px;
}

/* CSS for section section:Information */
.page-isi-ulang-2 .information-bg{
  background-color: #f5f7fa;
  padding: 21.5px 18px 20.5px 20px;
}
.page-isi-ulang-2 .info-card{
  background-color: #ffffff;
  border: 1px solid #e5e9f0;
  border-radius: 14px;
  box-shadow: 0px 1px 2px 0px rgba(15, 23, 42, 0.04);
  overflow: hidden;
}
.page-isi-ulang-2 .info-header{
  background-color: #f8fafc;
  border-bottom: 1px solid #eef2f7;
  padding: 11px 14px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-isi-ulang-2 .info-header span{
  font-size: 11px;
  font-weight: 700;
  color: #334155;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.page-isi-ulang-2 .info-body{
  padding: 12.5px 40px 11.5px;
}
.page-isi-ulang-2 .info-body p{
  margin: 0;
  font-size: 12px;
  line-height: 19px;
  color: #475569;
}

/* CSS for section section:Footer */
.page-isi-ulang-2 #section-footer{
  background-color: #f5f7fa;
}
.page-isi-ulang-2 .footer-bg{
  background-color: #ffffff;
  border-top: 1px solid #eef2f7;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  padding: 15.5px 18px 25.75px 20px;
  position: sticky;
  bottom: 0;
  z-index: 20;
}
.page-isi-ulang-2 .total-row{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12.75px;
}
.page-isi-ulang-2 .total-label{
  font-size: 13px;
  color: #64748b;
}
.page-isi-ulang-2 .total-amount{
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
}
.page-isi-ulang-2 .primary-btn{
  width: 100%;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(139deg, #64748b 0%, #334155 45%, #0f172a 100%);
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  border: none;
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
}
.page-isi-ulang-2 .primary-btn:active{
  opacity: 0.9;
}
      `}</style>
      <section id="section-header">
        <div className="mobile-section header-bg">
          <div className="header-blur-1"></div>
          <div className="header-blur-2"></div>
          <img src="/images/6df4a9405b68c7ae85dbe68fca11be708f3b94b7.png" className="header-image" alt="3D Shape" />
    
          <header className="header-top">
            <button className="back-btn" aria-label="Go back">
              <img src="/images/31_208.svg" alt="" />
            </button>
          </header>
    
          <div className="header-content">
            <h1 className="header-title">Bayar pakai<br />apa?</h1>
            <p className="header-subtitle">Pilih metode yang paling nyaman untuk kamu.</p>
          </div>
        </div>
      </section>
      <section id="section-deposit">
        <div className="mobile-section deposit-bg">
          <div className="deposit-card">
            <div className="deposit-info">
              <span className="deposit-label">Jumlah deposit</span>
              <span className="deposit-amount">Rp 5.000.000</span>
            </div>
            <a href="#section-deposit" className="deposit-change">Ubah</a>
          </div>
        </div>
      </section>
      <section id="section-payment-methods">
        <div className="mobile-section payment-methods-bg">
    
          <div className="qris-card">
            <div className="qris-blur"></div>
            <div className="qris-icon-wrapper">
              <img src="/images/31_230.svg" alt="QRIS" />
            </div>
            <div className="qris-details">
              <h2 className="qris-title">QRIS</h2>
              <p className="qris-desc">Bayar dari aplikasi bank atau e-wallet apa pun</p>
            </div>
          </div>

          <div className="coming-soon-container">
            <h3 className="coming-soon-title">Segera hadir</h3>
      
            <div className="method-card-disabled">
              <img src="/images/26405a3544c974a2f219da9d4ca315e4c1726d9d.png" alt="Virtual account" className="method-logo" />
              <span className="method-name">Virtual account</span>
              <span className="badge-segera">SEGERA</span>
            </div>
      
            <div className="method-card-disabled">
              <img src="/images/53d034b4bdae4e3830cb2546ef568db113c9b7eb.png" alt="E-wallet" className="method-logo" />
              <span className="method-name">E-wallet</span>
              <span className="badge-segera">SEGERA</span>
            </div>
          </div>
    
        </div>
      </section>
      <section id="section-information">
        <div className="mobile-section information-bg">
          <div className="info-card">
            <div className="info-header">
              <img src="/images/31_267.svg" alt="" />
              <span>Informasi</span>
            </div>
            <div className="info-body">
              <p>Saat ini pembayaran hanya tersedia melalui QRIS. Proses deposit dibantu oleh pihak ketiga penyedia layanan pembayaran yang telah bekerja sama dengan Sentra. Metode pembayaran lainnya akan segera tersedia.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-footer">
        <div className="mobile-section footer-bg">
          <div className="total-row">
            <span className="total-label">Total bayar</span>
            <span className="total-amount">Rp 5.000.000</span>
          </div>
          <button className="primary-btn">Lanjut ke Pembayaran</button>
        </div>
      </section>
    </div>
  );
}
