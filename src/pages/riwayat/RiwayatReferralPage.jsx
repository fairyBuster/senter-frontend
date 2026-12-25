export default function RiwayatReferralPage() {
  return (
    <div className="page page-riwayat-referral">
      <style>{`
/* ---- global (scoped under .page-riwayat-referral) ---- */
.page-riwayat-referral{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-riwayat-referral *{
  box-sizing: border-box;
  font-size: 11.5px;
}
/* ---- sections (scoped under .page-riwayat-referral) ---- */

/* CSS for section section:Background */
.page-riwayat-referral .app-background{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  z-index: -1;
  background-color: #eef2f7;
  overflow: hidden;
}
.page-riwayat-referral .bg-blur{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.page-riwayat-referral .bg-blur-1{ 
  top: 40px; 
  left: -80px; 
  width: 260px; 
  height: 260px; 
  background-color: #60a5fa; 
  opacity: 0.4; 
}
.page-riwayat-referral .bg-blur-2{ 
  top: 90px; 
  right: -90px; 
  width: 240px; 
  height: 240px; 
  background-color: #cbd5e1; 
  opacity: 0.9; 
}
.page-riwayat-referral .bg-blur-3{ 
  top: 430px; 
  left: -60px; 
  width: 230px; 
  height: 230px; 
  background-color: #93c5fd; 
  opacity: 0.45; 
}
.page-riwayat-referral .bg-blur-4{ 
  top: 600px; 
  right: -70px; 
  width: 260px; 
  height: 260px; 
  background-color: #3b82f6; 
  opacity: 0.28; 
}

/* CSS for section section:Header */
.page-riwayat-referral #section-header{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}
.page-riwayat-referral .header{
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  height: 60px;
}
.page-riwayat-referral .back-btn{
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
.page-riwayat-referral .page-title{
  font-size: 16px;
  font-weight: 700;
  line-height: 21.79px;
  color: #0f172a;
  margin: 0;
}

/* CSS for section section:Summary */
.page-riwayat-referral #section-summary{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}
.page-riwayat-referral .summary-container{
  padding: 0 16px;
  margin-top: 4px;
}
.page-riwayat-referral .summary-card{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 22px;
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.page-riwayat-referral .summary-label{
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
  color: #64748b;
  margin-bottom: 4px;
}
.page-riwayat-referral .summary-amount{
  font-size: 25px;
  font-weight: 700;
  line-height: 31px;
  color: #16a34a;
  margin-bottom: 8px;
}
.page-riwayat-referral .summary-comparison{
  display: flex;
  align-items: center;
  gap: 6px;
}
.page-riwayat-referral .badge-positive{
  background-color: #dcfce7;
  color: #15803d;
  font-size: 11px;
  font-weight: 700;
  line-height: 14.98px;
  padding: 2px 6px;
  border-radius: 5px;
}
.page-riwayat-referral .comparison-text{
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
  color: #64748b;
}
.page-riwayat-referral .summary-chart{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-riwayat-referral .chart-img{
  width: 100%;
  height: auto;
  display: block;
}
.page-riwayat-referral .chart-labels{
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
  color: #64748b;
  padding: 0 2px;
}
.page-riwayat-referral .summary-stats{
  display: flex;
  border-top: 1px solid rgba(148, 163, 184, 0.25);
  padding-top: 12px;
}
.page-riwayat-referral .stat-item{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-riwayat-referral .stat-item:not(:first-child){
  padding-left: 12px;
}
.page-riwayat-referral .stat-divider{
  width: 1px;
  background-color: rgba(148, 163, 184, 0.25);
  margin: 0 8px;
}
.page-riwayat-referral .stat-label{
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
  color: #64748b;
}
.page-riwayat-referral .stat-value{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.71px;
  color: #0f172a;
}

/* CSS for section section:History */
.page-riwayat-referral #section-history{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  padding-bottom: 40px;
}
.page-riwayat-referral .history-container{
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
}
.page-riwayat-referral .history-group{
  display: flex;
  flex-direction: column;
}
.page-riwayat-referral .history-date{
  font-size: 12.5px;
  line-height: 17.02px;
  color: #64748b;
  margin: 0 0 12px 0;
  font-weight: 700;
}
.page-riwayat-referral .timeline{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-riwayat-referral .timeline-item{
  position: relative;
  padding-left: 18px;
  padding-bottom: 8px;
}
.page-riwayat-referral .timeline-item:last-child{
  padding-bottom: 0;
}
.page-riwayat-referral .timeline-line{
  position: absolute;
  left: 5px;
  top: 24px;
  bottom: -10px;
  width: 2px;
  background-color: rgba(255, 255, 255, 0.95);
  z-index: 1;
}
.page-riwayat-referral .timeline-item:last-child .timeline-line{
  display: none;
}
.page-riwayat-referral .timeline-dot{
  position: absolute;
  left: 0;
  top: 18px;
  width: 12px;
  height: 12px;
  background-color: #16a34a;
  border: 3px solid rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  box-shadow: 0px 2px 6px 0px rgba(15, 23, 42, 0.15);
  z-index: 2;
}
.page-riwayat-referral .history-card{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 14px;
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  padding: 12px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.page-riwayat-referral .history-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-riwayat-referral .history-user{
  font-size: 13.5px;
  font-weight: 700;
  line-height: 18.39px;
  color: #0f172a;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px;
}
.page-riwayat-referral .history-phone{
  font-size: 11.5px;
  font-weight: 500;
  line-height: 15.66px;
  color: #64748b;
  white-space: nowrap;
}
.page-riwayat-referral .history-desc{
  font-size: 10.5px;
  font-weight: 400;
  line-height: 14.3px;
  color: #94a3b8;
}
.page-riwayat-referral .history-time{
  font-size: 10px;
  font-weight: 400;
  line-height: 13.62px;
  color: #94a3b8;
}
.page-riwayat-referral .history-amount{
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  color: #16a34a;
  margin-top: 12px;
}
      `}</style>
      <div className="app-background">
        <div className="bg-blur bg-blur-1"></div>
        <div className="bg-blur bg-blur-2"></div>
        <div className="bg-blur bg-blur-3"></div>
        <div className="bg-blur bg-blur-4"></div>
      </div>
      <section id="section-header">
        <header className="header">
          <button className="back-btn" aria-label="Back">
            <img src="/images/137_5921.svg" alt="" />
          </button>
          <h1 className="page-title">Riwayat referral</h1>
        </header>
      </section>
      <section id="section-summary">
        <div className="summary-container">
          <div className="summary-card">
            <div className="summary-top">
              <div className="summary-label">Total komisi referral</div>
              <div className="summary-amount">+Rp 2.350.000</div>
              <div className="summary-comparison">
                <span className="badge-positive">+48%</span>
                <span className="comparison-text">hari ini dibanding hari kemarin</span>
              </div>
            </div>
      
            <div className="summary-chart">
              <img src="/images/137_5935.svg" alt="Commission Chart" className="chart-img" />
              <div className="chart-labels">
                <span>Jul</span>
                <span>Agu</span>
                <span>Sep</span>
                <span>Okt</span>
                <span>Nov</span>
                <span>Des</span>
              </div>
            </div>

            <div className="summary-stats">
              <div className="stat-item">
                <div className="stat-label">Bulan ini</div>
                <div className="stat-value">—</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-label">Diundang</div>
                <div className="stat-value">—</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-label">Aktif</div>
                <div className="stat-value">—</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-history">
        <div className="history-container">
          {/* Group: Hari ini */}
          <div className="history-group">
            <h2 className="history-date">Hari ini</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
                <div className="history-card">
                  <div className="history-info">
                    <div className="history-user">@budisantoso<span className="history-phone">0812 **** 4471</span></div>
                    <div className="history-desc">5% dari deposit Rp 10.000.000</div>
                    <div className="history-time">20:15 WIB</div>
                  </div>
                  <div className="history-amount">+Rp 500.000</div>
                </div>
              </div>
            </div>
          </div>

          {/* Group: Kemarin */}
          <div className="history-group">
            <h2 className="history-date">Kemarin</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
                <div className="history-card">
                  <div className="history-info">
                    <div className="history-user">@sarilestari<span className="history-phone">0857 **** 1290</span></div>
                    <div className="history-desc">5% dari deposit Rp 2.000.000</div>
                    <div className="history-time">13:40 WIB</div>
                  </div>
                  <div className="history-amount">+Rp 100.000</div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
                <div className="history-card">
                  <div className="history-info">
                    <div className="history-user">@budisantoso<span className="history-phone">0812 **** 4471</span></div>
                    <div className="history-desc">5% dari deposit Rp 2.500.000</div>
                    <div className="history-time">09:02 WIB</div>
                  </div>
                  <div className="history-amount">+Rp 125.000</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
