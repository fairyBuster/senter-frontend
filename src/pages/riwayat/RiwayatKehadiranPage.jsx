export default function RiwayatKehadiranPage() {
  return (
    <div className="page page-riwayat-kehadiran">
      <style>{`
/* ---- global (scoped under .page-riwayat-kehadiran) ---- */
.page-riwayat-kehadiran *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-riwayat-kehadiran{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  margin: 0 auto;
  max-width: 412px;
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

/* Background Blurs */
.page-riwayat-kehadiran .bg-blur{
  position: absolute;
  border-radius: 50%;
  z-index: 0;
  pointer-events: none;
}

.page-riwayat-kehadiran .blur-1{
  top: 40px;
  left: -80px;
  width: 260px;
  height: 260px;
  background-color: #60a5fa;
  filter: blur(100px);
  opacity: 0.4;
}

.page-riwayat-kehadiran .blur-2{
  top: 90px;
  right: -90px;
  width: 240px;
  height: 240px;
  background-color: #cbd5e1;
  filter: blur(100px);
  opacity: 0.9;
}

.page-riwayat-kehadiran .blur-3{
  top: 430px;
  left: -60px;
  width: 230px;
  height: 230px;
  background-color: #93c5fd;
  filter: blur(100px);
  opacity: 0.45;
}

.page-riwayat-kehadiran .blur-4{
  top: 600px;
  right: -70px;
  width: 260px;
  height: 260px;
  background-color: #3b82f6;
  filter: blur(100px);
  opacity: 0.28;
}
/* ---- sections (scoped under .page-riwayat-kehadiran) ---- */

/* CSS for section section:Header */
.page-riwayat-kehadiran .app-header{
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  height: 60px;
}
.page-riwayat-kehadiran .back-button{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  outline: none;
}
.page-riwayat-kehadiran .page-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}

/* CSS for section section:Summary */
.page-riwayat-kehadiran .summary-card{
  margin: 4px 25px 16px;
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 22px;
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  padding: 17px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-riwayat-kehadiran .summary-top{
  display: flex;
  align-items: center;
  gap: 14px;
}
.page-riwayat-kehadiran .clock-graphic{
  width: 110px;
  height: 110px;
  position: relative;
  flex-shrink: 0;
}
.page-riwayat-kehadiran .clock-part{
  position: absolute;
}
.page-riwayat-kehadiran .clock-text{
  position: absolute;
  font-size: 8.8px;
  line-height: 10.65px;
  color: #94a3b8;
  font-weight: 400;
  font-family: 'Inter', sans-serif;
}
.page-riwayat-kehadiran .clock-hand{
  position: absolute;
  left: 53.9px;
  width: 2.2px;
  background-color: #0f172a;
  border-radius: 2px;
  transform-origin: 50% 100%;
  opacity: 0;
  z-index: 2;
}
.page-riwayat-kehadiran .clock-hour{
  top: 32px;
  height: 23px;
  transform: rotate(var(--hour-deg, 0deg));
}
.page-riwayat-kehadiran .clock-minute{
  top: 25px;
  height: 30px;
  transform: rotate(var(--minute-deg, 0deg));
}
.page-riwayat-kehadiran .clock-hub{
  position: absolute;
  left: 51.5px;
  top: 51.5px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #0f172a;
  opacity: 0;
  z-index: 3;
}
.page-riwayat-kehadiran .clock-graphic.is-ready .clock-hand,
.page-riwayat-kehadiran .clock-graphic.is-ready .clock-hub{
  opacity: 1;
}
.page-riwayat-kehadiran .summary-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-riwayat-kehadiran .info-label{
  font-size: 11.5px;
  line-height: 15.66px;
  color: #64748b;
  margin-bottom: 2px;
}
.page-riwayat-kehadiran .info-time{
  font-size: 25px;
  font-weight: 700;
  line-height: 31px;
  color: #0f172a;
  margin-bottom: 2px;
}
.page-riwayat-kehadiran .info-range{
  font-size: 11px;
  color: #64748b;
  line-height: 15px;
}
.page-riwayat-kehadiran .summary-divider{
  display: flex;
  border-top: 1px solid rgba(148, 163, 184, 0.25);
  padding-top: 12px;
}
.page-riwayat-kehadiran .stat-item{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-riwayat-kehadiran .stat-item.border-left{
  border-left: 1px solid rgba(148, 163, 184, 0.25);
  padding-left: 11px;
}
.page-riwayat-kehadiran .stat-label{
  font-size: 11.5px;
  line-height: 15.66px;
  color: #64748b;
}
.page-riwayat-kehadiran .stat-value{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.71px;
  color: #0f172a;
}
.page-riwayat-kehadiran .text-green{
  color: #16a34a;
}

/* CSS for section section:History */
.page-riwayat-kehadiran .history-container{
  padding: 0 25px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-riwayat-kehadiran .day-group{
  display: flex;
  flex-direction: column;
}
.page-riwayat-kehadiran .day-title{
  font-size: 12.5px;
  font-weight: 700;
  line-height: 17.02px;
  color: #64748b;
  margin-bottom: 8px;
}
.page-riwayat-kehadiran .timeline-row{
  display: flex;
  gap: 12px;
  position: relative;
}
.page-riwayat-kehadiran .timeline-indicator{
  width: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}
.page-riwayat-kehadiran .timeline-line{
  position: absolute;
  top: 24px;
  bottom: -40px;
  width: 2px;
  background-color: rgba(255, 255, 255, 0.95);
  z-index: 1;
}
.page-riwayat-kehadiran .timeline-dot{
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #16a34a;
  border: 3px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0px 2px 6px 0px rgba(15, 23, 42, 0.15);
  position: relative;
  z-index: 2;
  margin-top: 18px;
}
.page-riwayat-kehadiran .history-card{
  flex: 1;
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 14px;
  padding: 11px 12px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
.page-riwayat-kehadiran .history-details{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-riwayat-kehadiran .history-title{
  font-size: 13.5px;
  font-weight: 700;
  line-height: 18.39px;
  color: #0f172a;
  margin-bottom: 2px;
}
.page-riwayat-kehadiran .history-date{
  font-size: 10.5px;
  line-height: 14.3px;
  color: #94a3b8;
}
.page-riwayat-kehadiran .history-time{
  font-size: 10px;
  line-height: 13.62px;
  color: #94a3b8;
}
.page-riwayat-kehadiran .history-bonus{
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  color: #16a34a;
  margin-top: 2px;
}
      `}</style>
      {/* Background Blurs */}
      <div className="bg-blur blur-1"></div>
      <div className="bg-blur blur-2"></div>
      <div className="bg-blur blur-3"></div>
      <div className="bg-blur blur-4"></div>

      <section id="section-header" style={{ position: 'relative', zIndex: '10' }}>
        <header className="app-header">
          <button className="back-button" aria-label="Go back">
            <img src="/images/138_6282.svg" alt="" />
          </button>
          <h1 className="page-title">Riwayat kehadiran</h1>
        </header>
      </section>
      <section id="section-summary" style={{ position: 'relative', zIndex: '10' }}>
        <div className="summary-card">
          <div className="summary-top">
            <div className="clock-graphic">
              {/* merged image */}
              <img src="/images/138_6290.svg" className="clock-part" style={{ left: '3.3px', top: '3.3px', width: '103.4px', height: '103.4px' }} alt="" />
              <img src="/images/138_6291.svg" className="clock-part" style={{ left: '55px', top: '6.6px', width: '0px', height: '4.4px' }} alt="" />
              <img src="/images/138_6292.svg" className="clock-part" style={{ left: '77px', top: '13.1px', width: '2.2px', height: '3.85px' }} alt="" />
              <div className="clock-hand clock-hour"></div>
              <div className="clock-hand clock-minute"></div>
              <div className="clock-hub"></div>
              <div className="clock-text" style={{ left: '49px', top: '23px' }}>12</div>
              <div className="clock-text" style={{ left: '77px', top: '49.5px' }}>3</div>
              <div className="clock-text" style={{ left: '51.25px', top: '75.9px' }}>6</div>
              <div className="clock-text" style={{ left: '25.9px', top: '49.5px' }}>9</div>
            </div>
            <div className="summary-info">
              <p className="info-label">Biasanya kamu absen jam</p>
              <p className="info-time">08.14</p>
              <p className="info-range">Paling pagi 07.40<br />Paling siang 09.20</p>
            </div>
          </div>
          <div className="summary-divider">
            <div className="stat-item">
              <p className="stat-label">Total bonus</p>
              <p className="stat-value text-green">Rp 1.450.000</p>
            </div>
            <div className="stat-item border-left">
              <p className="stat-label">Total hadir</p>
              <p className="stat-value">24 hari</p>
            </div>
            <div className="stat-item border-left">
              <p className="stat-label">Beruntun</p>
              <p className="stat-value">7 hari</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-history" style={{ position: 'relative', zIndex: '10' }}>
        <div className="history-container">
    
          {/* Day Group: Hari ini */}
          <div className="day-group">
            <h2 className="day-title">Hari ini</h2>
            <div className="timeline-row">
              <div className="timeline-indicator">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
              </div>
              <div className="history-card">
                <div className="history-details">
                  <h3 className="history-title">Absen hari ke-24</h3>
                  <p className="history-date">Jumat, 11 Des 2026</p>
                  <p className="history-time">Check-in 08:02 WIB</p>
                </div>
                <div className="history-bonus">+Rp 100.000</div>
              </div>
            </div>
          </div>

          {/* Day Group: Kemarin */}
          <div className="day-group">
            <h2 className="day-title">Kemarin</h2>
            <div className="timeline-row">
              <div className="timeline-indicator">
                <div className="timeline-line"></div>
                <div className="timeline-dot"></div>
              </div>
              <div className="history-card">
                <div className="history-details">
                  <h3 className="history-title">Absen hari ke-23</h3>
                  <p className="history-date">Kamis, 10 Des 2026</p>
                  <p className="history-time">Check-in 07:45 WIB</p>
                </div>
                <div className="history-bonus">+Rp 50.000</div>
              </div>
            </div>
          </div>

          {/* Day Group: 9 Des 2026 */}
          <div className="day-group">
            <h2 className="day-title">9 Des 2026</h2>
            <div className="timeline-row">
              <div className="timeline-indicator">
                <div className="timeline-line" style={{ bottom: '0' }}></div>
                <div className="timeline-dot"></div>
              </div>
              <div className="history-card">
                <div className="history-details">
                  <h3 className="history-title">Absen hari ke-22</h3>
                  <p className="history-date">Rabu, 9 Des 2026</p>
                  <p className="history-time">Check-in 09:20 WIB</p>
                </div>
                <div className="history-bonus">+Rp 50.000</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
