export default function TarikDana1Page() {
  return (
    <div className="page page-tarik-dana-1">
      <style>{`
/* ---- global (scoped under .page-tarik-dana-1) ---- */
.page-tarik-dana-1{
  font-family: 'Noto Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  margin: 0;
  padding: 0 0 138.44px 0;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow-x: hidden;
}

.page-tarik-dana-1 .mobile-container{
  max-width: 412px;
  margin: 0 auto;
  width: 100%;
  position: relative;
}

.page-tarik-dana-1 *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-tarik-dana-1) ---- */

/* CSS for section section:Header */
.page-tarik-dana-1 #section-header{
  position: relative;
  z-index: 10;
}
.page-tarik-dana-1 #section-header .mobile-container{
  height: 60px;
}
.page-tarik-dana-1 .bg-blob{
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  z-index: 0;
  pointer-events: none;
}
.page-tarik-dana-1 .blob-1{ background: radial-gradient(closest-side, rgba(59,130,246,0.434) 0%, rgba(59,130,246,0.332) 20%, rgba(59,130,246,0.344) 45%, rgba(59,130,246,0.162) 65%, rgba(59,130,246,0.046) 85%, rgba(59,130,246,0) 100%); width: 232.1px; height: 180.2px; top: 31.5px; left: -47.4px; opacity: 1; filter: none; }
.page-tarik-dana-1 .blob-2{ background: radial-gradient(closest-side, rgba(59,130,246,0.46) 0%, rgba(59,130,246,0.42) 30%, rgba(59,130,246,0.282) 50%, rgba(59,130,246,0.233) 62%, rgba(59,130,246,0.159) 72%, rgba(59,130,246,0.079) 84%, rgba(59,130,246,0) 100%); width: 211px; height: 224.3px; top: 97.9px; right: -23.2px; opacity: 1; filter: none; }
.page-tarik-dana-1 .blob-3{ background: radial-gradient(closest-side, rgba(59,130,246,0.074) 0%, rgba(59,130,246,0.051) 42%, rgba(59,130,246,0.019) 75%, rgba(59,130,246,0) 100%); width: 35.1px; height: 103.8px; top: 119.6px; left: -6.2px; opacity: 1; filter: none; }
.page-tarik-dana-1 .blob-glow{ background: radial-gradient(closest-side, rgba(147,197,253,0.704) 0%, rgba(147,197,253,0.511) 20%, rgba(147,197,253,0.419) 35%, rgba(147,197,253,0.193) 50%, rgba(147,197,253,0.092) 65%, rgba(147,197,253,0.025) 80%, rgba(147,197,253,0) 100%); width: 279.6px; height: 136.6px; top: -7.3px; left: -43.5px; opacity: 1; filter: none; }
.page-tarik-dana-1 .app-header{
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  height: 60px;
  padding: 0 16px;
  gap: 12px;
}
.page-tarik-dana-1 .back-btn{
  width: 36px;
  height: 36px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
  padding: 0;
}
.page-tarik-dana-1 .page-title{
  color: #0f172a;
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 0 4px;
}
.page-tarik-dana-1 .header-right{
  flex: 1;
  display: flex;
  justify-content: flex-end;
}
.page-tarik-dana-1 .history-link{
  background: #ffffff;
  border-radius: 17px;
  height: 34px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  text-decoration: none;
}
.page-tarik-dana-1 .history-link span{
  color: #334155;
  font-size: 12px;
  font-weight: 700;
}

/* CSS for section section:Account */
.page-tarik-dana-1 #section-account{
  position: relative;
  z-index: 10;
  margin-top: 20px;
}
.page-tarik-dana-1 .account-card-wrapper{
  position: relative;
  width: 372px;
  height: 178px;
  margin: 0 auto;
}
.page-tarik-dana-1 .account-card-gradient{
  position: absolute;
  top: 0;
  left: 0;
  width: 372px;
  height: 120px;
  border-radius: 24px;
  background: linear-gradient(135deg, #94a3b8 0%, #475569 60%, #1e293b 100%);
}
.page-tarik-dana-1 .account-card-white{
  position: absolute;
  top: 14px;
  left: 14px;
  width: 344px;
  height: 90px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.1);
  padding: 19px 16px 9px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-tarik-dana-1 .account-label{
  color: #64748b;
  font-size: 11px;
  font-weight: 600;
}
.page-tarik-dana-1 .bank-info{
  display: flex;
  align-items: center;
  gap: 10px;
}
.page-tarik-dana-1 .bank-logo-wrapper{
  width: 62px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.page-tarik-dana-1 .bank-logo{
  width: 62px;
  height: 28px;
  object-fit: contain;
}
.page-tarik-dana-1 .bank-details{
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.page-tarik-dana-1 .bank-name{
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
}
.page-tarik-dana-1 .account-number{
  color: #64748b;
  font-size: 12px;
}
.page-tarik-dana-1 .account-card-bottom{
  position: absolute;
  top: 82px;
  left: -5px;
  width: 382px;
  height: 96px;
  z-index: 2;
}
.page-tarik-dana-1 .bottom-bg-svg{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.page-tarik-dana-1 .bottom-content{
  position: absolute;
  top: 32px;
  left: 25px;
  width: 341px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.page-tarik-dana-1 .balance-info{
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.page-tarik-dana-1 .balance-label{
  color: rgba(255, 255, 255, 0.65);
  font-size: 12px;
  position: relative;
  top: 1px;
}
.page-tarik-dana-1 .balance-amount{
  color: #ffffff;
  font-size: 20px;
  font-weight: 700;
}
.page-tarik-dana-1 .change-account-btn{
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 15px;
  height: 30px;
  padding: 0 11.5px;
  background: transparent;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
}

/* CSS for section section:Withdrawal */
.page-tarik-dana-1 #section-withdrawal{
  position: relative;
  z-index: 10;
}
.page-tarik-dana-1 .withdrawal-card{
  width: 362px;
  margin: 20px auto 0;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  padding: 28px 16px 17px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.page-tarik-dana-1 .withdrawal-label{
  color: #64748b;
  font-size: 12px;
  font-weight: 600;
}
.page-tarik-dana-1 .amount-input-wrapper{
  display: flex;
  align-items: baseline;
  gap: 6px;
  position: relative;
  top: -1px;
}
.page-tarik-dana-1 .currency{
  color: #94a3b8;
  font-size: 20px;
  font-weight: 700;
}
.page-tarik-dana-1 .amount-value{
  color: #0f172a;
  font-size: 34px;
  font-weight: 700;
  line-height: 46.31px;
}
.page-tarik-dana-1 .divider{
  width: 100%;
  height: 2px;
  background-color: #0f172a;
  border: none;
  margin: 0;
}
.page-tarik-dana-1 .min-withdrawal{
  color: #94a3b8;
  font-size: 11px;
  position: relative;
  top: 1px;
}

/* CSS for section section:Notes */
.page-tarik-dana-1 #section-notes{
  position: relative;
  z-index: 1;
  flex-grow: 1;
}
.page-tarik-dana-1 .bg-shape-mid{
  position: absolute;
  top: -2.81px;
  left: -103.5px;
  width: 422.5px;
  height: 394px;
  max-width: none;
  transform: scaleX(-1);
  z-index: 0;
  pointer-events: none;
}
.page-tarik-dana-1 .notes-card{
  position: relative;
  z-index: 10;
  width: 380px;
  margin: 20px auto 0;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  padding: 24px 16px 13.94px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-tarik-dana-1 .notes-header{
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-tarik-dana-1 .notes-icon{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  position: relative;
  top: -1px;
}
.page-tarik-dana-1 .notes-title{
  color: #64748b;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  position: relative;
  top: -1.9px;
}
.page-tarik-dana-1 .notes-text{
  color: #475569;
  font-size: 12px;
  line-height: 18.77px;
  margin: 0;
  padding-left: 2px;
  max-width: 295px;
  position: relative;
  top: -0.25px;
}

/* CSS for section section:BottomBar */
.page-tarik-dana-1 #section-bottom-bar{
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  z-index: 20;
}
.page-tarik-dana-1 .bottom-action-bar{
  position: relative;
  width: 100%;
  background:
    radial-gradient(ellipse 49.3px 11.9px at 111.4px 33.1px, rgba(21, 0, 55, 0.081) 0%, rgba(21, 0, 55, 0.074) 15%, rgba(21, 0, 55, 0.057) 30%, rgba(21, 0, 55, 0.037) 45%, rgba(21, 0, 55, 0.020) 60%, rgba(21, 0, 55, 0.009) 75%, rgba(21, 0, 55, 0.003) 90%, rgba(21, 0, 55, 0) 100%),
    radial-gradient(ellipse 33.2px 14.6px at 49.7px 33.9px, rgba(13, 0, 31, 0.081) 0%, rgba(13, 0, 31, 0.074) 15%, rgba(13, 0, 31, 0.057) 30%, rgba(13, 0, 31, 0.037) 45%, rgba(13, 0, 31, 0.020) 60%, rgba(13, 0, 31, 0.009) 75%, rgba(13, 0, 31, 0.003) 90%, rgba(13, 0, 31, 0) 100%),
    radial-gradient(ellipse 30.2px 12.5px at 30.7px 4.2px, rgba(75, 10, 124, 0.221) 0%, rgba(75, 10, 124, 0.202) 15%, rgba(75, 10, 124, 0.156) 30%, rgba(75, 10, 124, 0.100) 45%, rgba(75, 10, 124, 0.054) 60%, rgba(75, 10, 124, 0.025) 75%, rgba(75, 10, 124, 0.009) 90%, rgba(75, 10, 124, 0) 100%),
    radial-gradient(ellipse 51.9px 8.2px at 102.6px 4.8px, rgba(59, 33, 168, 0.142) 0%, rgba(59, 33, 168, 0.130) 15%, rgba(59, 33, 168, 0.100) 30%, rgba(59, 33, 168, 0.064) 45%, rgba(59, 33, 168, 0.035) 60%, rgba(59, 33, 168, 0.016) 75%, rgba(59, 33, 168, 0.006) 90%, rgba(59, 33, 168, 0) 100%),
    radial-gradient(ellipse 20.3px 15.5px at 141px 5.4px, rgba(26, 7, 41, 0.100) 0%, rgba(26, 7, 41, 0.092) 15%, rgba(26, 7, 41, 0.070) 30%, rgba(26, 7, 41, 0.045) 45%, rgba(26, 7, 41, 0.025) 60%, rgba(26, 7, 41, 0.011) 75%, rgba(26, 7, 41, 0.004) 90%, rgba(26, 7, 41, 0) 100%),
    radial-gradient(ellipse 121.7px 32.9px at 75.3px 13px, rgba(36, 16, 169, 0.043) 0%, rgba(36, 16, 169, 0.039) 15%, rgba(36, 16, 169, 0.030) 30%, rgba(36, 16, 169, 0.020) 45%, rgba(36, 16, 169, 0.011) 60%, rgba(36, 16, 169, 0.005) 75%, rgba(36, 16, 169, 0.002) 90%, rgba(36, 16, 169, 0) 100%),
    radial-gradient(ellipse 8.1px 35.1px at 3.6px 27.4px, rgba(13, 6, 47, 0.124) 0%, rgba(13, 6, 47, 0.114) 15%, rgba(13, 6, 47, 0.087) 30%, rgba(13, 6, 47, 0.056) 45%, rgba(13, 6, 47, 0.031) 60%, rgba(13, 6, 47, 0.014) 75%, rgba(13, 6, 47, 0.005) 90%, rgba(13, 6, 47, 0) 100%),
    radial-gradient(ellipse 10.6px 10.2px at 2px 5px, rgba(255, 254, 255, 0.352) 0%, rgba(255, 254, 255, 0.322) 15%, rgba(255, 254, 255, 0.248) 30%, rgba(255, 254, 255, 0.160) 45%, rgba(255, 254, 255, 0.087) 60%, rgba(255, 254, 255, 0.039) 75%, rgba(255, 254, 255, 0.015) 90%, rgba(255, 254, 255, 0) 100%),
    radial-gradient(ellipse 17.8px 31.4px at 21.4px 45.4px, rgba(252, 251, 254, 0.241) 0%, rgba(252, 251, 254, 0.221) 15%, rgba(252, 251, 254, 0.170) 30%, rgba(252, 251, 254, 0.109) 45%, rgba(252, 251, 254, 0.059) 60%, rgba(252, 251, 254, 0.027) 75%, rgba(252, 251, 254, 0.010) 90%, rgba(252, 251, 254, 0) 100%),
    radial-gradient(ellipse 65px 2.1px at 85.1px 3.5px, rgba(22, 0, 152, 0.081) 0%, rgba(22, 0, 152, 0.074) 15%, rgba(22, 0, 152, 0.057) 30%, rgba(22, 0, 152, 0.037) 45%, rgba(22, 0, 152, 0.020) 60%, rgba(22, 0, 152, 0.009) 75%, rgba(22, 0, 152, 0.003) 90%, rgba(22, 0, 152, 0) 100%),
    radial-gradient(ellipse 22.5px 11.2px at 38px 20.9px, rgba(41, 0, 92, 0.060) 0%, rgba(41, 0, 92, 0.055) 15%, rgba(41, 0, 92, 0.042) 30%, rgba(41, 0, 92, 0.027) 45%, rgba(41, 0, 92, 0.015) 60%, rgba(41, 0, 92, 0.007) 75%, rgba(41, 0, 92, 0.003) 90%, rgba(41, 0, 92, 0) 100%),
    radial-gradient(ellipse 48.4px 8.6px at 82.4px 42.3px, rgba(0, 0, 16, 0.063) 0%, rgba(0, 0, 16, 0.058) 15%, rgba(0, 0, 16, 0.044) 30%, rgba(0, 0, 16, 0.029) 45%, rgba(0, 0, 16, 0.015) 60%, rgba(0, 0, 16, 0.007) 75%, rgba(0, 0, 16, 0.003) 90%, rgba(0, 0, 16, 0) 100%),
    linear-gradient(90deg, rgba(255, 255, 255, 0) calc(100% - 16px), rgba(255, 255, 255, 0.85) 100%),
    linear-gradient(180deg, rgba(15, 23, 42, 0) 0px, rgba(15, 23, 42, 0.028) 2.6px, rgba(15, 23, 42, 0.023) 4.5px, rgba(15, 23, 42, 0.014) 7px, rgba(15, 23, 42, 0.008) 10px, rgba(15, 23, 42, 0.004) 13px, rgba(15, 23, 42, 0) 17px),
    rgba(255, 255, 255, 0.12);
  padding: 20px 20px 23.5px;
  display: flex;
  flex-direction: column;
  gap: 23.25px;
}
.page-tarik-dana-1 .bottom-action-bar::after{
  content: '';
  position: absolute;
  left: 20px;
  top: 63.44px;
  width: 372px;
  height: 1px;
  background: rgba(255, 255, 255, 0.246);
  pointer-events: none;
}
.page-tarik-dana-1 .bar-backdrop{
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: #f5f7fa;
  pointer-events: none;
}
.page-tarik-dana-1 .bar-backdrop img{
  position: absolute;
  left: -104.5px;
  top: -317.04px;
  width: 422.5px;
  height: 394px;
  max-width: none;
  transform: scaleX(-1);
  filter: blur(8.5px);
}
.page-tarik-dana-1 .summary{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-tarik-dana-1 .summary-text{
  color: #000000;
  font-size: 13px;
}
.page-tarik-dana-1 .summary-amount{
  color: #0f172a;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  position: relative;
  top: 1px;
}
.page-tarik-dana-1 .submit-btn{
  width: 100%;
  height: 51.25px;
  border-radius: 14px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  box-shadow: 0px 8px 14px 0px rgba(15, 23, 42, 0.22);
  border: none;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
      `}</style>
      <section id="section-header">
        <div className="mobile-container">
          <div className="bg-blob blob-1"></div>
          <div className="bg-blob blob-2"></div>
          <div className="bg-blob blob-3"></div>
          <div className="bg-blob blob-glow"></div>
          <header className="app-header">
            <button className="back-btn" aria-label="Go back">
              <img src="/images/32_1243.svg" alt="" />
            </button>
            <h1 className="page-title">Tarik dana</h1>
            <div className="header-right">
              <a href="#section-history" className="history-link">
                <img src="/images/32_1249.svg" alt="" />
                <span>Riwayat</span>
              </a>
            </div>
          </header>
        </div>
      </section>
      <section id="section-account">
        <div className="mobile-container">
          <div className="account-card-wrapper">
            <div className="account-card-gradient"></div>
            <div className="account-card-white">
              <span className="account-label">Rekening tujuan</span>
              <div className="bank-info">
                <div className="bank-logo-wrapper">
                  <img src="/images/daee1043e6814926b793a24b20a5e546beaee9b1.png" alt="Bank BCA Logo" className="bank-logo" />
                </div>
                <div className="bank-details">
                  <span className="bank-name">Bank Lorem</span>
                  <span className="account-number">•••• 4821 · a.n. Lore****</span>
                </div>
              </div>
            </div>
            <div className="account-card-bottom">
              <img src="/images/32_1268.svg" className="bottom-bg-svg" alt="" />
              <div className="bottom-content">
                <div className="balance-info">
                  <span className="balance-label">Saldo tersedia</span>
                  <span className="balance-amount">Rp 96.500.000</span>
                </div>
                <button className="change-account-btn">Ganti rekening</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-withdrawal">
        <div className="mobile-container">
          <div className="withdrawal-card">
            <span className="withdrawal-label">Jumlah penarikan</span>
            <div className="amount-input-wrapper">
              <span className="currency">Rp</span>
              <span className="amount-value">5.000.000</span>
            </div>
            <hr className="divider" />
            <span className="min-withdrawal">Minimal penarikan Rp 40.000</span>
          </div>
        </div>
      </section>
      <section id="section-notes">
        <div className="mobile-container">
          <img src="/images/e0feec00849cb9a82e72d0a0f9e417a0f04c89f9.png" className="bg-shape-mid" alt="" />
          <div className="notes-card">
            <div className="notes-header">
              <div className="notes-icon">
                <img src="/images/32_1288.svg" alt="" />
              </div>
              <span className="notes-title">Catatan</span>
            </div>
            <p className="notes-text">Sentra Komoditas menyediakan layanan penarikan saldo dengan sistem yang cepat, praktis, dan otomatis. Dengan dukungan kerja sama bersama sejumlah bank di Indonesia, proses penarikan dirancang untuk memberikan kemudahan dan kenyamanan dalam setiap transaksi.</p>
            <p className="notes-text">Pengajuan penarikan dapat dilakukan dengan nominal minimal Rp40.000. Layanan penarikan tersedia selama 24 jam setiap hari, termasuk akhir pekan, hari libur nasional, dan hari besar nasional. Anda dapat mengajukan penarikan kapan saja tanpa terikat jam operasional.</p>
            <p className="notes-text">Setiap pengajuan penarikan akan diproses secara otomatis oleh sistem. Pastikan informasi rekening penerima, nomor rekening, serta nama pemilik rekening telah diisi dengan benar.</p>
            <p className="notes-text">Sentra Komoditas mengutamakan kecepatan, keamanan, dan kenyamanan dalam setiap transaksi penarikan. Waktu penerimaan dana berlangsung cepat & otomatis</p>
          </div>
        </div>
      </section>
      <section id="section-bottom-bar">
        <div className="mobile-container">
          <div className="bottom-action-bar">
            <div className="bar-backdrop" aria-hidden="true">
              <img src="/images/e0feec00849cb9a82e72d0a0f9e417a0f04c89f9.png" alt="" />
            </div>
            <div className="summary">
              <span className="summary-text">Dana diterima · potongan biaya</span>
              <span className="summary-amount">Rp 5.000.000</span>
            </div>
            <button className="submit-btn">Tarik Sekarang</button>
          </div>
        </div>
      </section>
    </div>
  );
}
