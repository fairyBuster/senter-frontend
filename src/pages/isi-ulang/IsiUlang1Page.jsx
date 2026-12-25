export default function IsiUlang1Page() {
  return (
    <div className="page page-isi-ulang-1">
      <style>{`
/* ---- global (scoped under .page-isi-ulang-1) ---- */
.page-isi-ulang-1 *{
  box-sizing: border-box;
}
.page-isi-ulang-1{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.page-isi-ulang-1 button{
  font-family: inherit;
}
/* ---- sections (scoped under .page-isi-ulang-1) ---- */

/* CSS for section section:Hero */
.page-isi-ulang-1 #section-hero{
  background-color: #0f172a;
  width: 100%;
  border-bottom-left-radius: 28px;
  border-bottom-right-radius: 28px;
  overflow: hidden;
}
.page-isi-ulang-1 .hero-container{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  height: 254px;
}
.page-isi-ulang-1 .bg-blur-1{
  position: absolute;
  width: 218px;
  height: 218px;
  left: -69px;
  top: 30px;
  background-color: #64748b;
  border-radius: 109px;
  filter: blur(29px);
  opacity: 0.9;
  pointer-events: none;
}
.page-isi-ulang-1 .bg-blur-2{
  position: absolute;
  width: 140px;
  height: 140px;
  right: 61px;
  top: 172px;
  background-color: #94a3b8;
  border-radius: 70px;
  filter: blur(29px);
  opacity: 0.35;
  pointer-events: none;
}
.page-isi-ulang-1 .hero-image{
  position: absolute;
  width: 127px;
  height: 203px;
  right: -2px;
  top: -32px;
  object-fit: cover;
  transform: scaleY(-1);
  pointer-events: none;
  z-index: 1;
}
.page-isi-ulang-1 .hero-header{
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  position: relative;
  z-index: 10;
}
.page-isi-ulang-1 .back-btn{
  width: 36px;
  height: 36px;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 10px;
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 0.2s;
}
.page-isi-ulang-1 .back-btn:active{
  background-color: rgba(255, 255, 255, 0.2);
}
.page-isi-ulang-1 .hero-text{
  padding: 30px 20px 0;
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-isi-ulang-1 .hero-text h1{
  color: #ffffff;
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  line-height: 36px;
}
.page-isi-ulang-1 .hero-text p{
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  margin: 0;
  line-height: 20px;
}

/* CSS for section section:DepositCard */
.page-isi-ulang-1 #section-deposit-card{
  width: 100%;
}
.page-isi-ulang-1 .deposit-container{
  max-width: 412px;
  margin: 0 auto;
  padding: 0 20px;
  margin-top: -34px;
  position: relative;
  z-index: 20;
}
.page-isi-ulang-1 .deposit-card{
  background-color: #ffffff;
  border-radius: 20px;
  padding: 18px 18px 14px 18px;
  box-shadow: 0px 10px 30px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-isi-ulang-1 .amount-input{
  display: flex;
  align-items: baseline;
  gap: 8px;
  border-bottom: 1px solid #0f172a;
  padding-bottom: 10px;
}
.page-isi-ulang-1 .currency{
  color: #94a3b8;
  font-size: 22px;
  font-weight: 700;
}
.page-isi-ulang-1 .amount{
  color: #0f172a;
  font-size: 38px;
  font-weight: 700;
  line-height: 51.76px;
  letter-spacing: -0.5px;
}
.page-isi-ulang-1 .min-amount{
  color: #64748b;
  font-size: 11px;
  font-weight: 500;
}

/* CSS for section section:NoteCard */
.page-isi-ulang-1 #section-note-card{
  width: 100%;
}
.page-isi-ulang-1 .note-container{
  max-width: 412px;
  margin: 0 auto;
  padding: 16px 20px 0;
  position: relative;
  z-index: 21;
}
.page-isi-ulang-1 .note-card{
  background-color: #ffffff;
  border: 1px solid #e5e9f0;
  border-radius: 20px;
  box-shadow: 0px 1px 2px 0px rgba(15, 23, 42, 0.04);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.page-isi-ulang-1 .note-header{
  background-color: #f8fafc;
  border-bottom: 1px solid #f1f5f9;
  padding: 13px 14px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-isi-ulang-1 .note-title{
  color: #334155;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.page-isi-ulang-1 .note-body{
  padding: 11px 9px 11px 15px;
  color: #475569;
  font-size: 12px;
  line-height: 19.5px;
}

/* CSS for section section:ActionBottom */
.page-isi-ulang-1 #section-action-bottom{
  width: 100%;
}
.page-isi-ulang-1 .action-container{
  max-width: 412px;
  margin: 0 auto;
  padding: 18px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 9.5px;
}
.page-isi-ulang-1 .action-hint{
  color: #94a3b8;
  font-size: 12px;
  text-align: center;
  margin: 0;
}
.page-isi-ulang-1 .btn-primary{
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(139deg, #64748b 0%, #334155 45%, #0f172a 100%);
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  transition: opacity 0.2s ease;
}
.page-isi-ulang-1 .btn-primary:active{
  opacity: 0.9;
}
      `}</style>
      <section id="section-hero">
        <div className="hero-container">
          <div className="bg-blur-1"></div>
          <div className="bg-blur-2"></div>
          <img className="hero-image" src="/images/6df4a9405b68c7ae85dbe68fca11be708f3b94b7.png" alt="Decorative background" />
    
          <header className="hero-header">
            <button className="back-btn" aria-label="Go back">
              <img src="/images/31_67.svg" alt="" />
            </button>
          </header>
    
          <div className="hero-text">
            <h1>Mau deposit<br />berapa hari ini?</h1>
            <p>Isi saldo dengan cepat, aman, dan tanpa biaya.</p>
          </div>
        </div>
      </section>
      <section id="section-deposit-card">
        <div className="deposit-container">
          <div className="deposit-card">
            <div className="amount-input">
              <span className="currency">Rp</span>
              <span className="amount">0</span>
            </div>
            <div className="min-amount">
              Minimal isi ulang Rp 50.000
            </div>
          </div>
        </div>
      </section>
      <section id="section-note-card">
        <div className="note-container">
          <div className="note-card">
            <div className="note-header">
              <img src="/images/31_100.svg" alt="" width="14" height="14" />
              <span className="note-title">Catatan deposit</span>
            </div>
            <div className="note-body">
              Nikmati kemudahan transaksi deposit melalui sistem pembayaran yang cepat, praktis, dan otomatis. Kami mendukung metode pembayaran QRIS yang dapat mempermudah transaksi Anda melalui berbagai aplikasi perbankan maupun dompet digital. Dengan minimal deposit sebesar Rp50.000, Anda dapat melakukan transaksi tanpa dikenakan biaya administrasi deposit. Setelah pembayaran berhasil dan terverifikasi oleh sistem, saldo akan masuk secara otomatis dan real-time ke akun Anda.
            </div>
          </div>
        </div>
      </section>
      <section id="section-action-bottom">
        <div className="action-container">
          <p className="action-hint">Metode pembayaran dipilih di langkah berikutnya</p>
          <button className="btn-primary">Lanjut</button>
        </div>
      </section>
    </div>
  );
}
