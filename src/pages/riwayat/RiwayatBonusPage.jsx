export default function RiwayatBonusPage() {
  return (
    <div className="page page-riwayat-bonus">
      <style>{`
/* ---- global (scoped under .page-riwayat-bonus) ---- */
.page-riwayat-bonus{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #eef2f7;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-riwayat-bonus *{
  box-sizing: border-box;
}

.page-riwayat-bonus .container{
  max-width: 412px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-riwayat-bonus) ---- */

/* CSS for section section:Header */
.page-riwayat-bonus #section-header{
  position: relative;
}

.page-riwayat-bonus .global-bg{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  z-index: -1;
  background-color: #f5f7fa;
  overflow: hidden;
  pointer-events: none;
}

.page-riwayat-bonus .blob{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}

.page-riwayat-bonus .blob-1{
  background-color: #60a5fa;
  width: 260px;
  height: 260px;
  opacity: 0.4;
  top: 40px;
  left: -80px;
}

.page-riwayat-bonus .blob-2{
  background-color: #cbd5e1;
  width: 240px;
  height: 240px;
  opacity: 0.9;
  top: 90px;
  left: 262px;
}

.page-riwayat-bonus .blob-3{
  background-color: #93c5fd;
  width: 230px;
  height: 230px;
  opacity: 0.45;
  top: 430px;
  left: -60px;
}

.page-riwayat-bonus .blob-4{
  background-color: #3b82f6;
  width: 260px;
  height: 260px;
  opacity: 0.28;
  top: 600px;
  left: 222px;
}

.page-riwayat-bonus .header-container{
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  height: 60px;
}

.page-riwayat-bonus .back-btn{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  padding: 0;
  outline: none;
}

.page-riwayat-bonus .header-title{
  color: #0f172a;
  font-size: 16px;
  font-weight: 700;
  margin: 0;
}

/* CSS for section section:TotalBonus */
.page-riwayat-bonus #section-total-bonus{
  padding: 4px 25px 16px;
}

.page-riwayat-bonus .total-bonus-card{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  border-radius: 22px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-riwayat-bonus .bonus-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.page-riwayat-bonus .bonus-label{
  color: #64748b;
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
}

.page-riwayat-bonus .bonus-amount{
  color: #16a34a;
  font-size: 25px;
  font-weight: 700;
  line-height: 31px;
  margin: 2px 0 4px 0;
}

.page-riwayat-bonus .bonus-count{
  color: #0f172a;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 15.66px;
}

.page-riwayat-bonus .bonus-count strong{
  color: #0f172a;
  font-weight: 700;
}

.page-riwayat-bonus .bonus-icon{
  width: 84px;
  height: 84px;
  flex-shrink: 0;
}

.page-riwayat-bonus .bonus-icon img{
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* CSS for section section:History */
.page-riwayat-bonus #section-history{
  padding: 8px 25px 40px;
}

.page-riwayat-bonus .history-group{
  margin-bottom: 24px;
}

.page-riwayat-bonus .date-header{
  color: #64748b;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 17.02px;
  margin: 0 0 12px 0;
}

.page-riwayat-bonus .timeline-item{
  display: flex;
  gap: 12px;
  position: relative;
}

.page-riwayat-bonus .timeline-item + .timeline-item{
  margin-top: 10px;
}

.page-riwayat-bonus .timeline-track{
  width: 12px;
  position: relative;
  display: flex;
  justify-content: center;
  flex-shrink: 0;
}

.page-riwayat-bonus .timeline-line{
  width: 2px;
  height: 57px;
  background-color: rgba(255, 255, 255, 0.95);
  box-shadow: 0px 0px 0px 1px rgba(148, 163, 184, 0.2);
  position: absolute;
  top: 10px;
}

.page-riwayat-bonus .timeline-dot{
  width: 12px;
  height: 12px;
  background-color: #16a34a;
  border: 3px solid rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  box-shadow: 0px 2px 6px 0px rgba(15, 23, 42, 0.15);
  position: absolute;
  top: 18px;
  box-sizing: border-box;
}

.page-riwayat-bonus .history-card{
  flex: 1;
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  border-radius: 14px;
  padding: 11px 12px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.page-riwayat-bonus .history-details{
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.page-riwayat-bonus .history-title{
  color: #0f172a;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 18.39px;
  margin: 0;
}

.page-riwayat-bonus .history-desc{
  color: #94a3b8;
  font-size: 10.5px;
  font-weight: 400;
  line-height: 14.3px;
  margin: 0;
}

.page-riwayat-bonus .history-time{
  color: #94a3b8;
  font-size: 10px;
  font-weight: 400;
  line-height: 13.62px;
  margin-top: 2px;
}

.page-riwayat-bonus .history-amount{
  color: #16a34a;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  white-space: nowrap;
}
      `}</style>
      <section id="section-header">
        <div className="global-bg">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
          <div className="blob blob-4"></div>
        </div>
        <div className="container header-container">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/138_6618.svg" alt="" />
          </button>
          <h1 className="header-title">Riwayat bonus</h1>
        </div>
      </section>
      <section id="section-total-bonus">
        <div className="container">
          <div className="total-bonus-card">
            <div className="bonus-info">
              <span className="bonus-label">Total bonus diterima</span>
              <h2 className="bonus-amount">+Rp 7.500.000</h2>
              <span className="bonus-count"><strong>15</strong> bonus diterima</span>
            </div>
            <div className="bonus-icon">
              <img src="/images/5ba7dc1f3883d643508ebcaa721854f68d040be1.png" alt="Bonus Coin" />
            </div>
          </div>
        </div>
      </section>
      <section id="section-history">
        <div className="container">
    
          {/* Group: Hari ini */}
          <div className="history-group">
            <h3 className="date-header">Hari ini</h3>
            <div className="timeline-item">
              <div className="timeline-track">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
              </div>
              <div className="history-card">
                <div className="history-details">
                  <h4 className="history-title">Bonus tantangan</h4>
                  <p className="history-desc">Undang 3 teman sampai aktif</p>
                  <span className="history-time">09:30 WIB</span>
                </div>
                <div className="history-amount">+Rp 500.000</div>
              </div>
            </div>
          </div>

          {/* Group: Kemarin */}
          <div className="history-group">
            <h3 className="date-header">Kemarin</h3>
            <div className="timeline-item">
              <div className="timeline-track">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
              </div>
              <div className="history-card">
                <div className="history-details">
                  <h4 className="history-title">Bonus tantangan</h4>
                  <p className="history-desc">Undang 1 teman pertama</p>
                  <span className="history-time">20:05 WIB</span>
                </div>
                <div className="history-amount">+Rp 500.000</div>
              </div>
            </div>
          </div>

          {/* Group: 2 Des 2026 */}
          <div className="history-group">
            <h3 className="date-header">2 Des 2026</h3>
            <div className="timeline-item">
              <div className="timeline-track">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
              </div>
              <div className="history-card">
                <div className="history-details">
                  <h4 className="history-title">Bonus akun baru</h4>
                  <p className="history-desc">Bonus pertama akun aktif</p>
                  <span className="history-time">10:12 WIB</span>
                </div>
                <div className="history-amount">+Rp 1.000.000</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
