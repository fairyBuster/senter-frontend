export default function AbsenHarianPage() {
  return (
    <div className="page page-absen-harian">
      <style>{`
/* ---- global (scoped under .page-absen-harian) ---- */
.page-absen-harian{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  display: flex;
  justify-content: center;
  position: relative;
}

.page-absen-harian::before{
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #ffffff;
  z-index: 50;
  pointer-events: none;
}

.page-absen-harian .app-container{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.page-absen-harian *{
  box-sizing: border-box;
}

.page-absen-harian p, .page-absen-harian h1, .page-absen-harian h2, .page-absen-harian h3, .page-absen-harian h4, .page-absen-harian h5, .page-absen-harian h6{
  margin: 0;
}
/* ---- sections (scoped under .page-absen-harian) ---- */

/* CSS for section section:Header */
.page-absen-harian .header{
    display: flex;
    align-items: center;
    justify-content: space-between;
    /* Extra right padding keeps the history link clear of the refresh button. */
    padding: 16px 60px 12px 16px;
    height: 64px;
    background-color: transparent;
    position: relative;
    z-index: 10;
  }

  .page-absen-harian .back-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: #ffffff;
    border: none;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
  }

  .page-absen-harian .back-btn img{
    width: 18px;
    height: 18px;
  }

  .page-absen-harian .page-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    flex-grow: 1;
    margin-left: 12px;
  }

  .page-absen-harian .history-link{
    font-size: 12px;
    font-weight: 700;
    color: #334155;
    text-decoration: none;
  }

/* CSS for section section:Hero */
.page-absen-harian .hero-container{
    padding: 4px 25px 0;
    position: relative;
  }

  .page-absen-harian .blur-circle{
    position: absolute;
    border-radius: 50%;
    z-index: 0;
  }

  .page-absen-harian .blur-top-left{
    width: 156px;
    height: 130px;
    background-color: #60a5fa;
    filter: blur(28px);
    opacity: 0.95;
    top: 0px;
    left: 16px;
  }

  .page-absen-harian .blur-bottom-right{
    width: 157px;
    height: 135px;
    background-color: #93c5fd;
    filter: blur(29px);
    opacity: 0.86;
    top: 96px;
    right: 8px;
  }

  .page-absen-harian .hero-card{
    background: linear-gradient(135deg, rgba(51, 65, 85, 0.62) 0%, rgba(15, 23, 42, 0.78) 100%);
    background-origin: border-box;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 22px;
    padding: 18px;
    position: relative;
    z-index: 1;
    backdrop-filter: blur(4px);
    box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.21), 0px 14px 30px 0px rgba(15, 23, 42, 0.22);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .page-absen-harian .hero-content{
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .page-absen-harian .hero-icon{
    width: 119px;
    height: 114px;
    object-fit: contain;
  }

  .page-absen-harian .hero-text{
    display: flex;
    flex-direction: column;
  }

  .page-absen-harian .hero-subtitle{
    font-size: 11px;
    line-height: 14.98px;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 0;
  }

  .page-absen-harian .hero-title{
    font-size: 26px;
    font-weight: 700;
    line-height: 32px;
    color: #ffffff;
    margin-bottom: 0;
  }

  .page-absen-harian .hero-bonus{
    font-size: 12px;
    line-height: 16.34px;
    color: #ffffff;
    margin-top: 4px;
  }

  .page-absen-harian .absen-btn{
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border: none;
    border-radius: 13.5px;
    height: 48px;
    width: 100%;
    position: relative;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0px 8px 16px -2px rgba(15, 23, 42, 0.36), -1px 0px 0px 0px rgba(255, 255, 255, 0.16), 1px 0px 0px 0px rgba(255, 255, 255, 0.2), 0px 1px 0px 0px rgba(255, 255, 255, 0.26);
  }

  .page-absen-harian .absen-btn-overlay{
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0);
    border-radius: 13.5px;
    box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.47);
  }

  .page-absen-harian .absen-btn span{
    position: relative;
    z-index: 1;
    color: #ffffff;
    font-size: 14px;
    font-weight: 700;
  }

/* CSS for section section:Calendar */
.page-absen-harian .calendar-container{
    padding: 4px 25px 0;
    position: relative;
    z-index: 2;
  }

  .page-absen-harian .blur-cal-left{
    width: 172px;
    height: 132px;
    left: -61px;
    top: 78px;
    background-color: #60a5fa;
    filter: blur(28px);
    opacity: 0.73;
  }

  .page-absen-harian .blur-cal-right{
    width: 171px;
    height: 143px;
    left: 245px;
    top: 225px;
    background-color: #93c5fd;
    filter: blur(25px);
    opacity: 0.71;
  }

  .page-absen-harian .calendar-card{
    position: relative;
    z-index: 1;
    background-color: rgba(255, 255, 255, 0.1);
    background-image:
      linear-gradient(to bottom, rgba(255, 255, 255, 0.27) 0px, rgba(255, 255, 255, 0.26) 1px, rgba(255, 255, 255, 0.24) 3px, rgba(255, 255, 255, 0.17) 4.5px, rgba(255, 255, 255, 0.085) 6.5px, rgba(255, 255, 255, 0.025) 8px, rgba(255, 255, 255, 0) 9.5px),
      radial-gradient(50px 2.2px at 290px 0.8px, rgba(60, 135, 205, 0.032) 0%, rgba(60, 135, 205, 0.032) 50%, rgba(60, 135, 205, 0.027) 65%, rgba(60, 135, 205, 0.018) 84%, rgba(60, 135, 205, 0) 100%),
      radial-gradient(9px 17px at 358px 15px, rgba(60, 135, 205, 0.075) 0%, rgba(60, 135, 205, 0.07) 20%, rgba(60, 135, 205, 0.058) 42%, rgba(60, 135, 205, 0.042) 62%, rgba(60, 135, 205, 0.03) 85%, rgba(60, 135, 205, 0.016) 107%, rgba(60, 135, 205, 0) 140%),
      linear-gradient(to right, rgba(15, 23, 42, 0.035) 0px, rgba(15, 23, 42, 0) 14px),
      linear-gradient(to left, rgba(255, 255, 255, 0.62) 0px, rgba(255, 255, 255, 0.5) 4px, rgba(255, 255, 255, 0) 16px),
      linear-gradient(to top, rgba(251, 253, 255, 1) 0px, rgba(251, 253, 255, 0.85) 4px, rgba(251, 253, 255, 0.55) 9px, rgba(251, 253, 255, 0) 16px);
    border-radius: 20px;
    padding: 26px 14px 14px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .page-absen-harian .calendar-card::after{
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 20px;
    padding: 1px;
    background:
      conic-gradient(from 0deg at 342px 20px, rgba(72, 100, 165, 0) 0deg, rgba(72, 100, 165, 0.1) 8deg, rgba(72, 100, 165, 0.24) 16deg, rgba(72, 100, 165, 0.25) 30deg, rgba(72, 100, 165, 0.2) 46deg, rgba(72, 100, 165, 0.15) 58deg, rgba(72, 100, 165, 0.09) 70deg, rgba(72, 100, 165, 0.04) 80deg, rgba(72, 100, 165, 0) 88deg),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.92) 6%, rgba(255, 255, 255, 0.88) 8%, rgba(255, 255, 255, 0.83) 9%, rgba(255, 255, 255, 0.78) 10%, rgba(255, 255, 255, 0.75) 11%, rgba(255, 255, 255, 0.73) 12%, rgba(255, 255, 255, 0.71) 13.5%, rgba(255, 255, 255, 0.68) 15%, rgba(255, 255, 255, 0.62) 16.5%, rgba(255, 255, 255, 0.6) 17.5%, rgba(255, 255, 255, 0.59) 19%, rgba(255, 255, 255, 0.56) 20.3%, rgba(255, 255, 255, 0.57) 22%, rgba(255, 255, 255, 0.53) 24%, rgba(255, 255, 255, 0.51) 26%, rgba(255, 255, 255, 0.52) 29%, rgba(255, 255, 255, 0.5) 31%, rgba(255, 255, 255, 0.5) 34%, rgba(255, 255, 255, 0.48) 36.5%, rgba(255, 255, 255, 0.48) 42%, rgba(255, 255, 255, 0.55) 44%, rgba(255, 255, 255, 0.62) 46%, rgba(255, 255, 255, 0.73) 48%, rgba(255, 255, 255, 0.78) 49%, rgba(255, 255, 255, 0.75) 50.5%, rgba(255, 255, 255, 0.66) 51.7%, rgba(255, 255, 255, 0.65) 54%, rgba(255, 255, 255, 0.58) 57%, rgba(255, 255, 255, 0.53) 58.5%, rgba(255, 255, 255, 0.54) 66%, rgba(255, 255, 255, 0.57) 68%, rgba(255, 255, 255, 0.6) 70%, rgba(255, 255, 255, 0.66) 72%, rgba(255, 255, 255, 0.72) 74%, rgba(255, 255, 255, 0.73) 76%, rgba(255, 255, 255, 0.82) 78%, rgba(255, 255, 255, 0.85) 80%, rgba(255, 255, 255, 0.8) 82%, rgba(255, 255, 255, 0.92) 84%, rgba(255, 255, 255, 0.92) 94%, rgba(255, 255, 255, 0.88) 97%, rgba(255, 255, 255, 0.72) 98.3%, rgba(255, 255, 255, 0.4) 99.3%, rgba(255, 255, 255, 0.08) 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    pointer-events: none;
    z-index: 2;
  }

  .page-absen-harian .calendar-header{
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .page-absen-harian .nav-btn{
    width: 32px;
    height: 32px;
    border-radius: 10px;
    background-color: #f1f5f9;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .page-absen-harian .month-info{
    text-align: center;
  }

  .page-absen-harian .month-title{
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
  }

  .page-absen-harian .today-date{
    font-size: 11px;
    line-height: 14.98px;
    color: #94a3b8;
    margin-top: 2px;
  }

  .page-absen-harian .calendar-legend{
    background-color: #f8fafc;
    border-radius: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 28px 6px;
    position: relative;
    z-index: 1;
  }

  .page-absen-harian .legend-item{
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .page-absen-harian .legend-dot{
    width: 8px;
    height: 8px;
    border-radius: 4px;
  }

  .page-absen-harian .dot-hadir{ background-color: #0f172a; }
  .page-absen-harian .dot-terlewat{ background-color: #fca5a5; }
  .page-absen-harian .dot-tersisa{ background-color: #cbd5e1; }

  .page-absen-harian .legend-count{
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    color: #0f172a;
  }

  .page-absen-harian .legend-label{
    font-size: 11px;
    color: #64748b;
  }

  .page-absen-harian .legend-divider{
    width: 1px;
    height: 16px;
    background-color: #e2e8f0;
  }

  .page-absen-harian .calendar-grid{
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
    margin-top: 4px;
    position: relative;
    z-index: 1;
  }

  .page-absen-harian .weekday{
    font-size: 10px;
    line-height: 13.62px;
    color: #94a3b8;
    text-align: center;
    padding-bottom: 5px;
  font-weight: 600;
}

  .page-absen-harian .calendar-grid .weekday:nth-child(6),
  .page-absen-harian .calendar-grid .weekday:nth-child(7){
    color: #64748b;
  }

  .page-absen-harian .day{
    height: 46px;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 6px 0 0 6px;
    position: relative;
  }

  .page-absen-harian .day.empty{
    background: transparent;
  }

  .page-absen-harian .day.hadir, .page-absen-harian .day.terlewat{
    background-color: #ffffff;
    box-shadow: inset 0px 0px 0px 1px #e2e8f0;
  }

  .page-absen-harian .day.future{
    background-color: #f8fafc;
  }

  .page-absen-harian .day-num{
    font-size: 12px;
    font-weight: 600;
    line-height: 13px;
    color: #0f172a;
    margin-top: 0;
  }

  .page-absen-harian .day.terlewat .day-num{
    color: #dc2626;
  font-weight: 600;
}

  .page-absen-harian .day.future .day-num{
    color: #cbd5e1;
  font-weight: 600;
}

  .page-absen-harian .day-indicator{
    position: absolute;
    left: 50%;
    bottom: 6px;
    transform: translateX(-50%);
    width: 32px;
    height: 4px;
    border-radius: 2px;
  }

  .page-absen-harian .indicator-hadir{
    background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  }

  .page-absen-harian .indicator-terlewat{
    background-color: #fca5a5;
  }

  .page-absen-harian .day.today{
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    box-shadow: 0px 6px 14px 0px rgba(15, 23, 42, 0.25), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    justify-content: flex-start;
    padding: 6px 0 0 6px;
  }

  .page-absen-harian .day.today .day-num{
    color: #ffffff;
    margin-top: 0;
    font-size: 13px;
  font-weight: 600;
}

  .page-absen-harian .today-label{
    font-size: 8.5px;
    line-height: 11.58px;
    color: #ffffff;
    margin-top: 10px;
  font-weight: 700;
  letter-spacing: -0.1px;
}

  .page-absen-harian .calendar-footer{
    position: relative;
    z-index: 1;
    padding-top: 14px;
    margin-top: 4px;
  }

  .page-absen-harian .calendar-footer::before{
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: repeating-linear-gradient(90deg, rgba(226, 232, 240, 1) 0px, rgba(226, 232, 240, 1) 1.245px, rgba(226, 232, 240, 0.98) 1.345px, rgba(226, 232, 240, 0.917) 1.445px, rgba(226, 232, 240, 0.8) 1.545px, rgba(226, 232, 240, 0.6) 1.645px, rgba(226, 232, 240, 0.436) 1.695px, rgba(226, 232, 240, 0) 1.745px, rgba(226, 232, 240, 0) 3.362px, rgba(226, 232, 240, 0.436) 3.412px, rgba(226, 232, 240, 0.6) 3.462px, rgba(226, 232, 240, 0.8) 3.562px, rgba(226, 232, 240, 0.917) 3.662px, rgba(226, 232, 240, 0.98) 3.762px, rgba(226, 232, 240, 1) 3.862px, rgba(226, 232, 240, 1) 4.9834px);
  }

  .page-absen-harian .calendar-footer p{
    font-size: 12px;
    color: #64748b;
    line-height: 18px;
    padding-right: 16px;
  }

  .page-absen-harian .highlight-green{
    color: #16a34a;
    font-weight: 700;
  }

/* CSS for section section:Rules */
.page-absen-harian .rules-container{
    padding: 21px 25px 20px;
  }

  .page-absen-harian .rules-title{
    font-size: 15px;
    font-weight: 700;
    line-height: 20px;
    color: #0f172a;
    margin-bottom: 4px;
  }

  .page-absen-harian .rules-card{
    background-color: #ffffff;
    border-radius: 18px;
    padding: 20px 16px 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .page-absen-harian .rule-text{
    font-size: 13px;
    color: #475569;
    line-height: 21px;
    padding-right: 47px;
  }
  
  .page-absen-harian .rule-text strong{
    font-weight: 700;
    color: #0f172a;
  }
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-absen-harian{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-absen-harian > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-absen-harian > section .app-container{ min-height: 0; }
      `}</style>
      <section id="section-header">
        <header className="header">
          <button className="back-btn">
            <img src="/images/82_2770.svg" alt="Back" />
          </button>
          <h1 className="page-title">Absen harian</h1>
          <a href="#" className="history-link">Riwayat</a>
        </header>
      </section>
      <section id="section-hero">
        <div className="hero-container">
          {/* Background Blurs */}
          <div className="blur-circle blur-top-left"></div>
          <div className="blur-circle blur-bottom-right"></div>
    
          <div className="hero-card">
            <div className="hero-content">
              <img src="/images/ca561d76d53e9b82187d1d7198676395902c94f3.png" alt="Calendar Icon" className="hero-icon" />
              <div className="hero-text">
                <p className="hero-subtitle">Absen beruntun</p>
                <h2 className="hero-title">6 hari</h2>
                <p className="hero-bonus">Bonus hari ke-7: +Rp 100rb</p>
              </div>
            </div>
            <button className="absen-btn">
              <div className="absen-btn-overlay"></div>
              <span>Absen Sekarang</span>
            </button>
          </div>
        </div>
      </section>
      <section id="section-calendar">
        <div className="calendar-container">
          <div className="calendar-card">
            {/* Background Blurs */}
            <div className="blur-circle blur-cal-left"></div>
            <div className="blur-circle blur-cal-right"></div>

            {/* Calendar Header */}
            <div className="calendar-header">
              <button className="nav-btn">
                <img src="/images/82_2796.svg" alt="Prev" />
              </button>
              <div className="month-info">
                <h3 className="month-title">Lorem 2026</h3>
                <p className="today-date">Hari ini, Minggu 13 Des</p>
              </div>
              <button className="nav-btn">
                <img src="/images/82_2804.svg" alt="Next" />
              </button>
            </div>

            {/* Legend */}
            <div className="calendar-legend">
              <div className="legend-item">
                <div className="legend-dot dot-hadir"></div>
                <span className="legend-count">10</span>
                <span className="legend-label">Hadir</span>
              </div>
              <div className="legend-divider"></div>
              <div className="legend-item">
                <div className="legend-dot dot-terlewat"></div>
                <span className="legend-count">2</span>
                <span className="legend-label">Terlewat</span>
              </div>
              <div className="legend-divider"></div>
              <div className="legend-item">
                <div className="legend-dot dot-tersisa"></div>
                <span className="legend-count">18</span>
                <span className="legend-label">Tersisa</span>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="calendar-grid">
              {/* Weekdays */}
              <div className="weekday">Sen</div>
              <div className="weekday">Sel</div>
              <div className="weekday">Rab</div>
              <div className="weekday">Kam</div>
              <div className="weekday">Jum</div>
              <div className="weekday">Sab</div>
              <div className="weekday">Min</div>

              {/* Row 1 */}
              <div className="day empty"></div>
              <div className="day hadir">
                <span className="day-num">1</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">2</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day terlewat">
                <span className="day-num">3</span>
                <div className="day-indicator indicator-terlewat"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">4</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">5</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day terlewat">
                <span className="day-num">6</span>
                <div className="day-indicator indicator-terlewat"></div>
              </div>

              {/* Row 2 */}
              <div className="day hadir">
                <span className="day-num">7</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">8</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">9</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">10</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">11</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day hadir">
                <span className="day-num">12</span>
                <div className="day-indicator indicator-hadir"></div>
              </div>
              <div className="day today">
                <span className="day-num">13</span>
                <span className="today-label">Hari ini</span>
              </div>

              {/* Row 3 */}
              <div className="day future"><span className="day-num">14</span></div>
              <div className="day future"><span className="day-num">15</span></div>
              <div className="day future"><span className="day-num">16</span></div>
              <div className="day future"><span className="day-num">17</span></div>
              <div className="day future"><span className="day-num">18</span></div>
              <div className="day future"><span className="day-num">19</span></div>
              <div className="day future"><span className="day-num">20</span></div>

              {/* Row 4 */}
              <div className="day future"><span className="day-num">21</span></div>
              <div className="day future"><span className="day-num">22</span></div>
              <div className="day future"><span className="day-num">23</span></div>
              <div className="day future"><span className="day-num">24</span></div>
              <div className="day future"><span className="day-num">25</span></div>
              <div className="day future"><span className="day-num">26</span></div>
              <div className="day future"><span className="day-num">27</span></div>

              {/* Row 5 */}
              <div className="day future"><span className="day-num">28</span></div>
              <div className="day future"><span className="day-num">29</span></div>
              <div className="day future"><span className="day-num">30</span></div>
              <div className="day future"><span className="day-num">31</span></div>
              <div className="day empty"></div>
              <div className="day empty"></div>
              <div className="day empty"></div>
            </div>

            <div className="calendar-footer">
              <p>Absen hari ini untuk menutup 7 hari beruntun dan dapat <span className="highlight-green">+Rp 100rb.</span></p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-rules">
        <div className="rules-container">
          <h3 className="rules-title">Aturan absen</h3>
          <div className="rules-card">
            <p className="rule-text">
              Lakukan absensi setiap hari dan dapatkan bonus absensi sebesar Rp1.000 setiap kali berhasil melakukan absen. Pastikan Anda tidak melewatkan satu hari pun agar kesempatan mendapatkan bonus harian tetap maksimal. Jadikan absensi sebagai rutinitas harian Anda dan kumpulkan bonus secara konsisten dari hari ke hari. Jangan sampai ketinggalan, karena setiap hari merupakan kesempatan baru untuk mendapatkan bonus tambahan. Seluruh bonus absensi diberikan sesuai dengan ketukan absen harian Anda.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
