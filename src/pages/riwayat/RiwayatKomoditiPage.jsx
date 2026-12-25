export default function RiwayatKomoditiPage() {
  return (
    <div className="page page-riwayat-komoditi">
      <style>{`
/* ---- global (scoped under .page-riwayat-komoditi) ---- */
.page-riwayat-komoditi *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-riwayat-komoditi{
  font-family: 'Noto Sans', sans-serif;
  background-color: #eef2f7;
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
}

/* Utility Classes */
.page-riwayat-komoditi .text-xs{ font-size: 10px; line-height: 14px; }
.page-riwayat-komoditi .text-sm{ font-size: 12px; line-height: 16px; }
.page-riwayat-komoditi .text-base{ font-size: 14px; line-height: 20px; }
.page-riwayat-komoditi .text-lg{ font-size: 16px; line-height: 24px; }
.page-riwayat-komoditi .text-xl{ font-size: 20px; line-height: 28px; }

.page-riwayat-komoditi .font-normal{ font-weight: 400; }
.page-riwayat-komoditi .font-medium{ font-weight: 500; }
.page-riwayat-komoditi .font-semibold{ font-weight: 600; }
.page-riwayat-komoditi .font-bold{ font-weight: 700;
  font-size: 16px;
  line-height: 21.79px;
}

.page-riwayat-komoditi .text-gray{ color: #64748b;
  font-size: 11.5px;
}
.page-riwayat-komoditi .text-light-gray{ color: #94a3b8;
  font-size: 10px;
  line-height: 13.62px;
}
.page-riwayat-komoditi .text-dark{ color: #0f172a; }
.page-riwayat-komoditi .text-blue{ color: #004582; }
.page-riwayat-komoditi .text-green{ color: #16a34a;
  font-size: 12.5px;
  line-height: 17.02px;
}
.page-riwayat-komoditi .text-dark-green{ color: #15803d; }

.page-riwayat-komoditi .text-right{ text-align: right; }

/* Badges */
.page-riwayat-komoditi .badge{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-weight: 600;
}
.page-riwayat-komoditi .badge-green{
  background-color: rgba(220, 252, 231, 0.75);
  color: #16a34a;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
}
.page-riwayat-komoditi .badge-light-green{
  background-color: #dcfce7;
  color: #15803d;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: 700;
  line-height: 13.62px;
  border-radius: 5px;
}

/* Glassmorphism Base */
.page-riwayat-komoditi .glass-panel{
  background-color: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
/* ---- sections (scoped under .page-riwayat-komoditi) ---- */

/* CSS for section section:App */
/* Main Layout */
.page-riwayat-komoditi .app-container{
  max-width: 412px;
  margin: 0 auto;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: #f5f7fa;
  padding-bottom: 40px;
}

/* Background Blurs */
.page-riwayat-komoditi .bg-blur-wrapper{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}
.page-riwayat-komoditi .blur-circle{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.page-riwayat-komoditi .blur-1{ top: 60px; left: -80px; width: 260px; height: 260px; background-color: #60a5fa; opacity: 0.45; }
.page-riwayat-komoditi .blur-2{ top: 120px; left: 262px; width: 240px; height: 240px; background-color: #cbd5e1; opacity: 0.9; }
.page-riwayat-komoditi .blur-3{ top: 470px; left: -60px; width: 230px; height: 230px; background-color: #93c5fd; opacity: 0.45; }
.page-riwayat-komoditi .blur-4{ top: 640px; left: 222px; width: 260px; height: 260px; background-color: #3b82f6; opacity: 0.3; }
.page-riwayat-komoditi .blur-5{ top: 900px; left: 20px; width: 240px; height: 240px; background-color: #bae6fd; opacity: 0.55; }
.page-riwayat-komoditi .blur-6{ top: 1050px; left: 232px; width: 220px; height: 220px; background-color: #94a3b8; opacity: 0.45; }

/* Header */
.page-riwayat-komoditi .app-header{
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  height: 60px;
  gap: 12px;
}
.page-riwayat-komoditi .btn-back{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* Summary Section */
.page-riwayat-komoditi .summary-section{
  position: relative;
  z-index: 10;
  padding: 4px 16px 16px;
}
.page-riwayat-komoditi .summary-card{
  border-radius: 22px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-riwayat-komoditi .summary-top{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.page-riwayat-komoditi .mt-1{ margin-top: 4px; }

/* Chart */
.page-riwayat-komoditi .chart-container{
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 96px;
  padding: 0 17px;
  margin-top: 8px;
}
.page-riwayat-komoditi .chart-col{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 42.57px;
}
.page-riwayat-komoditi .chart-bar{
  width: 100%;
  border-radius: 4px 4px 0 0;
  box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.5);
}
.page-riwayat-komoditi .bg-gradient-green{
  background: linear-gradient(180deg, rgb(74, 222, 128) 0%, rgb(22, 163, 74) 100%);
}
.page-riwayat-komoditi .bg-gradient-blue{
  background: linear-gradient(180deg, rgb(98, 152, 255) 0%, rgb(0, 48, 120) 100%);
}
.page-riwayat-komoditi .chart-label{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-riwayat-komoditi .chart-label .day{ font-size: 11.5px; color: #475569; font-weight: 700; line-height: 14px; }
.page-riwayat-komoditi .chart-label .month{ font-size: 9.5px; color: #94a3b8; line-height: 12px; }

/* Summary Stats */
.page-riwayat-komoditi .summary-stats{
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid rgba(148, 163, 184, 0.25);
  padding-top: 12px;
}
.page-riwayat-komoditi .stat-item{
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-riwayat-komoditi .stat-divider{
  width: 1px;
  height: 42px;
  background-color: rgba(148, 163, 184, 0.25);
}

/* History Section */
.page-riwayat-komoditi .history-section{
  position: relative;
  z-index: 10;
  padding: 0 16px;
}
.page-riwayat-komoditi .mt-6{ margin-top: 24px; }
.page-riwayat-komoditi .group-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

/* Timeline */
.page-riwayat-komoditi .timeline{
  position: relative;
  padding-left: 24px; /* Space for line and dot */
}
.page-riwayat-komoditi .timeline-line{
  position: absolute;
  left: 4px; /* Center alignment for the line */
  top: 10px;
  bottom: -30px; /* Extend to next section */
  width: 2px;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 1px;
  z-index: 1;
}
.page-riwayat-komoditi .history-group:last-child .timeline-line{
  bottom: 0; /* Don't extend past last group */
}
.page-riwayat-komoditi .timeline-item{
  position: relative;
  margin-bottom: 10px;
}
.page-riwayat-komoditi .timeline-dot{
  position: absolute;
  left: -29px; /* Position dot over the line */
  top: 20px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: #16a34a;
  border: 3px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0px 2px 6px 0px rgba(15, 23, 42, 0.15);
  z-index: 2;
}

/* History Card */
.page-riwayat-komoditi .history-card{
  border-radius: 16px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-riwayat-komoditi .hc-top{
  display: flex;
  align-items: center;
  gap: 10px;
}
.page-riwayat-komoditi .hc-icon{
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.6);
  border: 1px solid #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.page-riwayat-komoditi .hc-info{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-riwayat-komoditi .hc-category{
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-riwayat-komoditi .hc-amount{
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.page-riwayat-komoditi .hc-mid{
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  padding: 12px 10px;
}
.page-riwayat-komoditi .hc-time-block{
  display: flex;
  flex-direction: column;
}
.page-riwayat-komoditi .hc-time-block > div:first-child{
  white-space: nowrap;
}
@media (max-width: 380px){
  .page-riwayat-komoditi .hc-mid{ padding: 12px 6px; }
  .page-riwayat-komoditi .hc-time-block > div:first-child{ font-size: 9.5px; }
}
.page-riwayat-komoditi .hc-duration{
  display: flex;
  flex-direction: column;
  align-items: center;
}

.page-riwayat-komoditi .hc-bottom{
  padding-left: 13px;
}

/* Figma-exact typography overrides */
.page-riwayat-komoditi .summary-titles .text-sm.text-gray{ font-size: 11.5px; line-height: 15.66px; }
.page-riwayat-komoditi .summary-titles h2{ font-size: 24px; font-weight: 700; line-height: 32px; color: #004582; }
.page-riwayat-komoditi .stat-item .text-sm.text-gray{ font-size: 10.5px; line-height: 14.3px; }
.page-riwayat-komoditi .stat-item .text-base.font-bold{ font-size: 14px; font-weight: 700; line-height: 19.07px; color: #0f172a; }
.page-riwayat-komoditi .group-header h3{ font-size: 13px; font-weight: 700; line-height: 17.71px; }
.page-riwayat-komoditi .hc-icon{ font-size: 9px; font-weight: 400; line-height: 12.26px; color: #94a3b8; }
.page-riwayat-komoditi .hc-info > .text-base.font-bold{ font-size: 14px; font-weight: 700; line-height: 19.07px; color: #0f172a; }
.page-riwayat-komoditi .hc-category .text-sm.text-gray{ font-size: 11.5px; line-height: 15.66px; }
.page-riwayat-komoditi .hc-amount .text-green{ font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-riwayat-komoditi .hc-amount .badge-green{ font-size: 11px; font-weight: 700; line-height: 14.98px; }
.page-riwayat-komoditi .hc-time-block .text-base.font-bold{ font-size: 13px; font-weight: 700; line-height: 17.71px; color: #0f172a; }
.page-riwayat-komoditi .hc-duration .text-gray{ font-size: 10px; font-weight: 700; line-height: 13.62px; }
.page-riwayat-komoditi .hc-bottom{ font-size: 10.5px; line-height: 14.3px; color: #94a3b8; }
      `}</style>
      <div className="app-container">
        {/* Background Blurs */}
        <div className="bg-blur-wrapper">
          <div className="blur-circle blur-1"></div>
          <div className="blur-circle blur-2"></div>
          <div className="blur-circle blur-3"></div>
          <div className="blur-circle blur-4"></div>
          <div className="blur-circle blur-5"></div>
          <div className="blur-circle blur-6"></div>
        </div>

        {/* Header */}
        <header className="app-header">
          <button className="btn-back">
            <img src="/images/129_4520.svg" alt="Back" />
          </button>
          <h1 className="header-title text-base font-bold">Riwayat hasil komoditi</h1>
        </header>

        {/* Summary Section */}
        <section className="summary-section">
          <div className="glass-panel summary-card">
      
            <div className="summary-top">
              <div className="summary-titles">
                <p className="text-sm text-gray">Mengumpulkan hasil hingga</p>
                <h2 className="text-xl text-blue font-bold mt-1">+Rp 6.420.000</h2>
              </div>
              <div className="badge badge-green">+18,4%</div>
            </div>

            <div className="chart-container">
              <div className="chart-col">
                <div className="chart-bar bg-gradient-green" style={{ height: '22.08px' }}></div>
                <div className="chart-label">
                  <span className="day">11</span>
                  <span className="month">Des</span>
                </div>
              </div>
              <div className="chart-col">
                <div className="chart-bar bg-gradient-blue" style={{ height: '10.55px' }}></div>
                <div className="chart-label">
                  <span className="day">12</span>
                  <span className="month">Des</span>
                </div>
              </div>
              <div className="chart-col">
                <div className="chart-bar bg-gradient-green" style={{ height: '38.39px' }}></div>
                <div className="chart-label">
                  <span className="day">13</span>
                  <span className="month">Des</span>
                </div>
              </div>
              <div className="chart-col">
                <div className="chart-bar bg-gradient-green" style={{ height: '28.80px' }}></div>
                <div className="chart-label">
                  <span className="day">14</span>
                  <span className="month">Des</span>
                </div>
              </div>
              <div className="chart-col">
                <div className="chart-bar bg-gradient-blue" style={{ height: '16.31px' }}></div>
                <div className="chart-label">
                  <span className="day">15</span>
                  <span className="month">Des</span>
                </div>
              </div>
              <div className="chart-col">
                <div className="chart-bar bg-gradient-green" style={{ height: '64.50px' }}></div>
                <div className="chart-label">
                  <span className="day">16</span>
                  <span className="month">Des</span>
                </div>
              </div>
              <div className="chart-col">
                <div className="chart-bar bg-gradient-green" style={{ height: '20.16px' }}></div>
                <div className="chart-label">
                  <span className="day">17</span>
                  <span className="month">Des</span>
                </div>
              </div>
            </div>

            <div className="summary-stats">
              <div className="stat-item">
                <span className="text-sm text-gray">Kategori 1</span>
                <span className="text-base font-bold mt-1">36</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="text-sm text-gray">Kategori 2</span>
                <span className="text-base font-bold mt-1">10</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="text-sm text-gray">Kategori 3</span>
                <span className="text-base font-bold mt-1">5</span>
              </div>
            </div>

          </div>
        </section>

        {/* History List Section */}
        <section className="history-section">
    
          {/* Group: Hari ini */}
          <div className="history-group">
            <div className="group-header">
              <h3 className="text-base font-bold">Hari ini</h3>
              <span className="text-base text-green font-bold">+Rp 1.145.000</span>
            </div>
      
            <div className="timeline">
              <div className="timeline-line"></div>
        
              {/* Item 1 */}
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="glass-panel history-card">
                  <div className="hc-top">
                    <div className="hc-icon text-sm text-light-gray">Ikon</div>
                    <div className="hc-info">
                      <div className="text-base font-bold">Nama produk</div>
                      <div className="hc-category">
                        <span className="text-sm text-gray">Kategori</span>
                        <span className="badge badge-light-green">Automatic executed</span>
                      </div>
                    </div>
                    <div className="hc-amount">
                      <div className="text-base text-green font-bold">+Rp 1.785.000</div>
                      <div className="badge badge-green">+0,48%</div>
                    </div>
                  </div>
                  <div className="hc-mid">
                    <div className="hc-time-block">
                      <div className="text-sm text-light-gray">Buka · 09:12:00</div>
                      <div className="text-base font-bold mt-1">2.341,50</div>
                    </div>
                    <div className="hc-duration">
                      <img src="/images/129_4632.svg" alt="arrow" />
                      <span className="text-sm text-gray mt-1">24j 05m</span>
                    </div>
                    <div className="hc-time-block text-right">
                      <div className="text-sm text-light-gray">Tutup · 21:40:00</div>
                      <div className="text-base font-bold mt-1">2.352,80</div>
                    </div>
                  </div>
                  <div className="hc-bottom text-sm text-light-gray">
                    Lot 0,10 · ID posisi TR-2612100031 · Automatic executed
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="glass-panel history-card">
                  <div className="hc-top">
                    <div className="hc-icon text-sm text-light-gray">Ikon</div>
                    <div className="hc-info">
                      <div className="text-base font-bold">Nama Produk</div>
                      <div className="hc-category">
                        <span className="text-sm text-gray">Kategori</span>
                        <span className="badge badge-light-green">Automatic executed</span>
                      </div>
                    </div>
                    <div className="hc-amount">
                      <div className="text-base text-green font-bold">+Rp 1.785.000</div>
                      <div className="badge badge-green">+0,48%</div>
                    </div>
                  </div>
                  <div className="hc-mid">
                    <div className="hc-time-block">
                      <div className="text-sm text-light-gray">Buka · 10:05:00</div>
                      <div className="text-base font-bold mt-1">78,40</div>
                    </div>
                    <div className="hc-duration">
                      <img src="/images/129_4668.svg" alt="arrow" />
                      <span className="text-sm text-gray mt-1">24j 08m</span>
                    </div>
                    <div className="hc-time-block text-right">
                      <div className="text-sm text-light-gray">Tutup · 14:20:00</div>
                      <div className="text-base font-bold mt-1">78,95</div>
                    </div>
                  </div>
                  <div className="hc-bottom text-sm text-light-gray">
                    Lot 1,00 · ID posisi TR-2612100027 · Automatic executed
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Group: Kemarin */}
          <div className="history-group mt-6">
            <div className="group-header">
              <h3 className="text-base font-bold">Kemarin</h3>
              <span className="text-base text-green font-bold">+Rp 5.275.000</span>
            </div>
      
            <div className="timeline">
              <div className="timeline-line"></div>
        
              {/* Item 3 */}
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="glass-panel history-card">
                  <div className="hc-top">
                    <div className="hc-icon text-sm text-light-gray">Ikon</div>
                    <div className="hc-info">
                      <div className="text-base font-bold">Nama Produk</div>
                      <div className="hc-category">
                        <span className="text-sm text-gray">Kategori</span>
                        <span className="badge badge-light-green">Automatic executed</span>
                      </div>
                    </div>
                    <div className="hc-amount">
                      <div className="text-base text-green font-bold">+Rp 2.844.000</div>
                      <div className="badge badge-green">+1,24%</div>
                    </div>
                  </div>
                  <div className="hc-mid">
                    <div className="hc-time-block">
                      <div className="text-sm text-light-gray">Buka · 08:30:00</div>
                      <div className="text-base font-bold mt-1">29,12</div>
                    </div>
                    <div className="hc-duration">
                      <img src="/images/129_4712.svg" alt="arrow" />
                      <span className="text-sm text-gray mt-1">24j 01m</span>
                    </div>
                    <div className="hc-time-block text-right">
                      <div className="text-sm text-light-gray">Tutup · 16:55:00</div>
                      <div className="text-base font-bold mt-1">29,48</div>
                    </div>
                  </div>
                  <div className="hc-bottom text-sm text-light-gray">
                    Lot 0,50 · ID posisi TR-2612090015 · Automatic executed
                  </div>
                </div>
              </div>

              {/* Item 4 */}
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="glass-panel history-card">
                  <div className="hc-top">
                    <div className="hc-icon text-sm text-light-gray">Ikon</div>
                    <div className="hc-info">
                      <div className="text-base font-bold">Nama Produk</div>
                      <div className="hc-category">
                        <span className="text-sm text-gray">Kategori</span>
                        <span className="badge badge-light-green">Automatic executed</span>
                      </div>
                    </div>
                    <div className="hc-amount">
                      <div className="text-base text-green font-bold">+Rp 2.431.000</div>
                      <div className="badge badge-green">+2,18%</div>
                    </div>
                  </div>
                  <div className="hc-mid">
                    <div className="hc-time-block">
                      <div className="text-sm text-light-gray">Buka · 13:10:00</div>
                      <div className="text-base font-bold mt-1">340,20</div>
                    </div>
                    <div className="hc-duration">
                      <img src="/images/129_4748.svg" alt="arrow" />
                      <span className="text-sm text-gray mt-1">24j 09m</span>
                    </div>
                    <div className="hc-time-block text-right">
                      <div className="text-sm text-light-gray">Tutup · 20:45:00</div>
                      <div className="text-base font-bold mt-1">347,60</div>
                    </div>
                  </div>
                  <div className="hc-bottom text-sm text-light-gray">
                    Lot 2,00 · ID posisi TR-2612090009 · Automatic executed
                  </div>
                </div>
              </div>

            </div>
          </div>

        </section>
      </div>
    </div>
  );
}
