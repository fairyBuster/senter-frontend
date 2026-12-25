export default function RiwayatIsiSaldoPage() {
  return (
    <div className="page page-riwayat-isi-saldo">
      <style>{`
/* ---- global (scoped under .page-riwayat-isi-saldo) ---- */
.page-riwayat-isi-saldo{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
  box-sizing: border-box;
}

.page-riwayat-isi-saldo *, .page-riwayat-isi-saldo *::before, .page-riwayat-isi-saldo *::after{
  box-sizing: inherit;
}
/* ---- sections (scoped under .page-riwayat-isi-saldo) ---- */

/* CSS for section section:Background */
.page-riwayat-isi-saldo .bg-blurs{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  overflow: hidden;
  z-index: 0;
  pointer-events: none;
}
.page-riwayat-isi-saldo .blur-circle{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.page-riwayat-isi-saldo .blur-1{
  width: 260px; height: 260px;
  left: -80px; top: 40px;
  background-color: #60a5fa;
  opacity: 0.4;
}
.page-riwayat-isi-saldo .blur-2{
  width: 240px; height: 240px;
  left: 262px; top: 90px;
  background-color: #cbd5e1;
  opacity: 0.9;
}
.page-riwayat-isi-saldo .blur-3{
  width: 230px; height: 230px;
  left: -60px; top: 430px;
  background-color: #93c5fd;
  opacity: 0.45;
}
.page-riwayat-isi-saldo .blur-4{
  width: 260px; height: 260px;
  left: 222px; top: 600px;
  background-color: #3b82f6;
  opacity: 0.28;
}

/* CSS for section section:Header */
.page-riwayat-isi-saldo .app-header{
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  padding: 16px 25px;
  gap: 16px;
}
.page-riwayat-isi-saldo .back-btn{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  cursor: pointer;
  padding: 0;
}
.page-riwayat-isi-saldo .header-title{
  font-size: 16px;
  font-weight: 700;
  line-height: 21.79px;
  color: #0f172a;
  margin: 0;
}

/* CSS for section section:Summary */
.page-riwayat-isi-saldo #section-summary{
  position: relative;
  z-index: 1;
}
.page-riwayat-isi-saldo .summary-container{
  padding: 4px 25px 16px 25px;
}
.page-riwayat-isi-saldo .summary-card{
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 22px;
  padding: 16px;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
.page-riwayat-isi-saldo .summary-top{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.page-riwayat-isi-saldo .summary-info{
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 5px;
}
.page-riwayat-isi-saldo .summary-label{
  color: #64748b;
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
}
.page-riwayat-isi-saldo .summary-amount{
  color: #0f172a;
  font-size: 25px;
  font-weight: 700;
  line-height: 31px;
  margin: 0;
}
.page-riwayat-isi-saldo .summary-desc{
  color: #0f172a;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 15.66px;
  margin-top: 2px;
}
.page-riwayat-isi-saldo .summary-image{
  margin-top: -8px;
  margin-right: -8px;
}
.page-riwayat-isi-saldo .summary-image img{
  width: 84px;
  height: 84px;
  object-fit: contain;
  transform-origin: 50% 80%;
  animation: risWalletGerak 2.8s ease-in-out infinite;
  will-change: transform;
}
@keyframes risWalletGerak{
  0%, 100%{ transform: translateY(0) rotate(-3deg); }
  50%{ transform: translateY(-6px) rotate(3deg); }
}
@media (prefers-reduced-motion: reduce){
  .page-riwayat-isi-saldo .summary-image img{ animation: none; }
}
.page-riwayat-isi-saldo .summary-chart{
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 24px;
  height: 80px;
}
.page-riwayat-isi-saldo .chart-bar-group{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  width: 46px;
}
.page-riwayat-isi-saldo .chart-bar{
  width: 100%;
  border-radius: 4px 4px 0 0;
}
.page-riwayat-isi-saldo .chart-date{
  color: #64748b;
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
}

/* CSS for section section:History */
.page-riwayat-isi-saldo #section-history{
  position: relative;
  z-index: 1;
}
.page-riwayat-isi-saldo .history-container{
  padding: 0 25px 24px 25px;
}
.page-riwayat-isi-saldo .history-group{
  margin-bottom: 16px;
}
.page-riwayat-isi-saldo .history-date{
  color: #64748b;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 17.02px;
  margin-bottom: 8px;
  padding-left: 28px;
}
.page-riwayat-isi-saldo .history-list{
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-riwayat-isi-saldo .history-line{
  position: absolute;
  left: 8px;
  top: 10px;
  bottom: -10px;
  width: 2px;
  background: rgba(255, 255, 255, 0.95);
  z-index: 1;
}
.page-riwayat-isi-saldo .history-item{
  position: relative;
  padding-left: 28px;
}
.page-riwayat-isi-saldo .history-dot{
  position: absolute;
  left: 3px;
  top: 50%;
  transform: translateY(-50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #16a34a;
  border: 3px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0px 2px 6px 0px rgba(15, 23, 42, 0.15);
  z-index: 2;
  box-sizing: border-box;
}
.page-riwayat-isi-saldo .history-card{
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 14px;
  padding: 11px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
.page-riwayat-isi-saldo .history-card-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-riwayat-isi-saldo .history-amount{
  color: #000;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
}
.page-riwayat-isi-saldo .history-details{
  color: #94a3b8;
  font-size: 10.5px;
  font-weight: 400;
  line-height: 14.3px;
}
.page-riwayat-isi-saldo .history-icon{
  width: 26px;
  height: 22px;
  background: rgba(220, 252, 231, 0.8);
  border-radius: 7px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-riwayat-isi-saldo .history-icon img{
  width: 11px;
  height: 11px;
}
      `}</style>
      <section id="section-background">
        <div className="bg-blurs">
          <div className="blur-circle blur-1"></div>
          <div className="blur-circle blur-2"></div>
          <div className="blur-circle blur-3"></div>
          <div className="blur-circle blur-4"></div>
        </div>
      </section>
      <section id="section-header">
        <header className="app-header">
          <button className="back-btn">
            <img src="/images/135_5597.svg" alt="Back" />
          </button>
          <h1 className="header-title">Riwayat isi saldo</h1>
        </header>
      </section>
      <section id="section-summary">
        <div className="summary-container">
          <div className="summary-card">
            <div className="summary-top">
              <div className="summary-info">
                <span className="summary-label">Total isi saldo</span>
                <h2 className="summary-amount">Rp 0</h2>
                <span className="summary-desc">0 transaksi · rata-rata Rp 0</span>
              </div>
              <div className="summary-image">
                <img src="/images/d459a70e95ad4e055c7f892d57b5aaf01e1a6bc8.png" alt="Wallet Illustration" />
              </div>
            </div>
            <div className="summary-chart"></div>
          </div>
        </div>
      </section>
      <section id="section-history">
        <div className="history-container sntr-hidden">
          {/* Group 1 */}
          <div className="history-group">
            <div className="history-date">Hari ini</div>
            <div className="history-list">
              <div className="history-line"></div>
              <div className="history-item">
                <div className="history-dot"></div>
                <div className="history-card">
                  <div className="history-card-info">
                    <span className="history-amount">+Rp 5.000.000</span>
                    <span className="history-details">QRIS · 23:02 WIB · ID DP-26****0018</span>
                  </div>
                  <div className="history-icon">
                    <img src="/images/135_5650.svg" alt="Success" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Group 2 */}
          <div className="history-group">
            <div className="history-date">8 Des 2026</div>
            <div className="history-list">
              <div className="history-line"></div>
              <div className="history-item">
                <div className="history-dot"></div>
                <div className="history-card">
                  <div className="history-card-info">
                    <span className="history-amount">+Rp 10.000.000</span>
                    <span className="history-details">QRIS · 09:48 WIB · ID DP-26****0004</span>
                  </div>
                  <div className="history-icon">
                    <img src="/images/135_5666.svg" alt="Success" />
                  </div>
                </div>
              </div>
              <div className="history-item">
                <div className="history-dot"></div>
                <div className="history-card">
                  <div className="history-card-info">
                    <span className="history-amount">+Rp 2.500.000</span>
                    <span className="history-details">QRIS · 08:15 WIB · ID DP-26****0002</span>
                  </div>
                  <div className="history-icon">
                    <img src="/images/135_5677.svg" alt="Success" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Group 3 */}
          <div className="history-group">
            <div className="history-date">2 Des 2026</div>
            <div className="history-list">
              <div className="history-line"></div>
              <div className="history-item">
                <div className="history-dot"></div>
                <div className="history-card">
                  <div className="history-card-info">
                    <span className="history-amount">+Rp 1.000.000</span>
                    <span className="history-details">QRIS · 19:20 WIB · ID DP-26****0009</span>
                  </div>
                  <div className="history-icon">
                    <img src="/images/135_5693.svg" alt="Success" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
