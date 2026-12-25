export default function TantanganPage() {
  return (
    <div className="page page-tantangan">
      <style>{`
/* ---- global (scoped under .page-tantangan) ---- */
.page-tantangan *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-tantangan{
  font-family: 'Noto Sans', sans-serif;
  background-color: #e6eaf0;
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  display: flex;
  justify-content: center;
}

.page-tantangan .app-container{
  width: 100%;
  max-width: 414px;
  min-height: 100vh;
  background-color: #f5f7fa;
  position: relative;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}

/* Typography Utilities */
.page-tantangan .text-primary{ color: #0f172a; }
.page-tantangan .text-secondary{ color: #64748b; }
.page-tantangan .text-success{ color: #16a34a; }
.page-tantangan .text-success-dark{ color: #15803d; }
.page-tantangan .text-blue{ color: #1d4ed8; }
.page-tantangan .text-white{ color: #ffffff; }

.page-tantangan .font-medium{ font-weight: 500; }
.page-tantangan .font-semibold{ font-weight: 700;
  font-size: 14.5px;
}
.page-tantangan .font-bold{ font-weight: 700; }

.page-tantangan .text-xs{ font-size: 12px; line-height: 16px; }
.page-tantangan .text-sm{ font-size: 14px; line-height: 20px;
  font-weight: 400;
  color: #64748b;
}
.page-tantangan .text-base{ font-size: 16px; line-height: 24px; }
.page-tantangan .text-lg{ font-size: 18px; line-height: 28px; }
.page-tantangan .text-xl{ font-size: 20px; line-height: 28px; }

/* Glassmorphism Utilities */
.page-tantangan .glass-panel{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
/* ---- sections (scoped under .page-tantangan) ---- */

/* CSS for section section:Background */
.page-tantangan .bg-layer{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .page-tantangan .blur-circle{
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
  }
  .page-tantangan .blur-1{
    width: 260px; height: 260px;
    background-color: #475569;
    opacity: 0.35;
    top: 30px; left: -90px;
  }
  .page-tantangan .blur-2{
    width: 240px; height: 240px;
    background-color: #94a3b8;
    opacity: 0.6;
    top: 120px; right: -60px;
  }
  .page-tantangan .blur-3{
    width: 240px; height: 240px;
    background-color: #64748b;
    opacity: 0.35;
    top: 520px; left: -70px;
  }
  .page-tantangan .blur-4{
    width: 260px; height: 260px;
    background-color: #1e3a8a;
    opacity: 0.22;
    top: 820px; right: -80px;
  }
  .page-tantangan .blur-5{
    width: 240px; height: 240px;
    background-color: #cbd5e1;
    opacity: 0.8;
    top: 1150px; left: -60px;
  }

/* CSS for section section:Header */
.page-tantangan .header-section{
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    padding: 16px 24px;
    gap: 16px;
    margin-top: 12px;
  }
  .page-tantangan .back-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;
  }
  .page-tantangan .header-title{
    color: #0f172a;
    margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 21.79px;
}

/* CSS for section section:Hero */
.page-tantangan .hero-section{
    position: relative;
    z-index: 10;
    padding: 0 24px;
    margin-bottom: 16px;
  }
  .page-tantangan .hero-card{
    border-radius: 22px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .page-tantangan .hero-top{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .page-tantangan .hero-text{
    flex: 1;
    padding-right: 12px;
  }
  .page-tantangan .mb-1{ margin-bottom: 8px;
  font-size: 17px;
  line-height: 23px;
}
  .page-tantangan .hero-image{
    width: 94px;
    height: 110px;
    flex-shrink: 0;
  }
  .page-tantangan .hero-image img{
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .page-tantangan .hero-stats{
    display: flex;
    gap: 8px;
  }
  .page-tantangan .stat-box{
    flex: 1;
    background-color: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .page-tantangan .hero-progress-area{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-tantangan .progress-segments{
    display: flex;
    gap: 4px;
    height: 8px;
  }
  .page-tantangan .segment{
    flex: 1;
    border-radius: 4px;
  }
  .page-tantangan .segment-completed{ background-color: #94a3b8; }
  .page-tantangan .segment-ready{ 
    background: linear-gradient(to right, #4ade80, #16a34a); 
    box-shadow: 0px 0px 10px 0px rgba(22, 163, 74, 0.45), 0px 0px 0px 2px rgba(255, 255, 255, 0.9);
  }
  .page-tantangan .segment-locked{ background-color: rgba(148, 163, 184, 0.28); }
  .page-tantangan .progress-labels{
    display: flex;
    justify-content: space-between;
  }
  .page-tantangan .cta-button{
    background: linear-gradient(105deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border: none;
    border-radius: 13px;
    height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    width: 100%;
    cursor: pointer;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.18), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
  }

/* CSS for section section:Legend */
.page-tantangan .legend-section{
    position: relative;
    z-index: 10;
    display: flex;
    justify-content: center;
    gap: 8px;
    padding: 0 24px;
    margin-bottom: 24px;
  }
  .page-tantangan .legend-item{
    background-color: rgba(255, 255, 255, 0.55);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 10px;
    padding: 6px 10px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .page-tantangan .dot{
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .page-tantangan .dot-gray{ background-color: #94a3b8; }
  .page-tantangan .dot-green{ background-color: #16a34a; }
  .page-tantangan .dot-blue{ background-color: #3b82f6; }

/* CSS for section section:Challenges */
.page-tantangan .challenges-section{
    position: relative;
    z-index: 10;
    padding: 0 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-tantangan .section-title{
    margin-bottom: 4px;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 17.02px;
}
  .page-tantangan .challenges-list{
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-tantangan .challenge-card{
    border-radius: 18px;
    padding: 18px 14px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-tantangan .card-ready{
    border: 1px solid rgba(74, 222, 128, 0.75);
    box-shadow: 0px 10px 26px 0px rgba(22, 163, 74, 0.18), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  }
  .page-tantangan .card-header{
    display: flex;
    gap: 12px;
  }
  .page-tantangan .card-icon-box{
    width: 44px;
    height: 44px;
    background-color: rgba(255, 255, 255, 0.7);
    border: 1px solid #cbd5e1;
    border-radius: 13px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
  }
  .page-tantangan .card-ready .card-icon-box{
    border-color: #86efac;
  }
  .page-tantangan .card-icon-box img{
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .page-tantangan .card-content{
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .page-tantangan .mt-1{ margin-top: 4px; }
  
  .page-tantangan .badge{
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border-radius: 11px;
  }
  .page-tantangan .badge-gray{ background-color: rgba(226, 232, 240, 0.9); }
  .page-tantangan .badge-green{ 
    background: linear-gradient(to right, #4ade80, #16a34a);
    box-shadow: 0px 4px 10px 0px rgba(22, 163, 74, 0.3);
  }
  .page-tantangan .badge-blue{ background-color: rgba(219, 234, 254, 0.9); }

  .page-tantangan .card-progress{
    display: flex;
    align-items: center;
    gap: 10px;
    padding-left: 56px; /* Align with content */
  }
  .page-tantangan .progress-track{
    flex: 1;
    height: 7px;
    background-color: rgba(148, 163, 184, 0.25);
    border-radius: 4px;
    overflow: hidden;
  }
  .page-tantangan .progress-fill{
    height: 100%;
    border-radius: 4px;
  }
  .page-tantangan .fill-gray{ background-color: #94a3b8; }
  .page-tantangan .fill-green{ background: linear-gradient(to right, #4ade80, #16a34a); }
  .page-tantangan .fill-blue{ background: linear-gradient(to right, #93c5fd, #3b82f6); }

  .page-tantangan .card-divider{
    height: 1px;
    background-color: rgba(148, 163, 184, 0.22);
    margin: 4px 0;
  }

  .page-tantangan .card-footer{
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .page-tantangan .reward-col{
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-tantangan .status-box{
    background-color: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 11px;
    padding: 6px 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .page-tantangan .status-box-light{
    background-color: rgba(241, 245, 249, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 11px;
    padding: 6px 12px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .page-tantangan .btn-claim{
    background: linear-gradient(to right, #4ade80, #15803d);
    border: none;
    border-radius: 12px;
    padding: 0 18px;
    height: 40px;
    display: flex;
    align-items: center;
    cursor: pointer;
    box-shadow: 0px 6px 14px 0px rgba(22, 163, 74, 0.3), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.35);
  }

/* CSS for section section:Footer */
.page-tantangan .footer-section{
    position: relative;
    z-index: 10;
    padding: 24px 30px 40px 30px;
    text-align: left;
  }
  .page-tantangan .footer-section p{
    line-height: 17px;
  font-size: 11px;
  color: #94a3b8;
}
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-tantangan{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-tantangan > section:not(#section-bottom-nav){ width: 100%; max-width: 414px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-tantangan > section .app-container{ min-height: 0; }

/* ---- Figma-exact typography overrides ---- */
.page-tantangan .hero-text .text-sm.text-secondary{ font-size: 11.5px; font-weight: 400; line-height: 17px; color: #64748b; }
.page-tantangan .stat-box .text-xs.text-secondary{ font-size: 10.5px; font-weight: 400; line-height: 14.3px; color: #64748b; }
.page-tantangan .stat-box .font-semibold{ font-size: 14.5px; font-weight: 700; line-height: 19.75px; }
.page-tantangan .progress-labels .text-xs{ font-size: 11px; line-height: 14.98px; }
.page-tantangan .progress-labels .text-xs.text-secondary{ font-weight: 400; color: #64748b; }
.page-tantangan .progress-labels .text-xs.font-medium{ font-weight: 700; color: #15803d; }
.page-tantangan .cta-button .text-sm{ font-size: 13px; font-weight: 700; line-height: 17.71px; color: #ffffff; text-align: center; }
.page-tantangan .legend-item .text-xs.text-secondary{ font-size: 10px; font-weight: 600; line-height: 13.62px; color: #475569; text-align: center; }
.page-tantangan .card-icon-box .text-xs{ font-size: 9.5px; font-weight: 400; line-height: 12.94px; color: #94a3b8; text-align: center; }
.page-tantangan .badge-gray .text-xs.text-secondary{ font-size: 10px; font-weight: 700; line-height: 13.62px; color: #64748b; }
.page-tantangan .badge-green .text-xs{ font-size: 10px; font-weight: 700; line-height: 13.62px; color: #ffffff; }
.page-tantangan .badge-blue .text-xs{ font-size: 10px; font-weight: 700; line-height: 13.62px; color: #1d4ed8; }
.page-tantangan .card-content h4{ font-size: 13.5px; font-weight: 700; line-height: 18px; color: #0f172a; }
.page-tantangan .challenge-card:has(.badge-gray) .card-content h4{ color: #475569; }
.page-tantangan .card-content p.text-xs{ font-size: 11px; font-weight: 400; line-height: 15px; color: #64748b; }
.page-tantangan .card-progress > span.text-xs{ font-size: 11px; font-weight: 700; line-height: 14.98px; color: #475569; text-align: right; }
.page-tantangan .card-progress > span.text-xs.text-success-dark{ color: #15803d; }
.page-tantangan .reward-col > .text-xs{ font-size: 10.5px; font-weight: 400; line-height: 14.3px; color: #94a3b8; }
.page-tantangan .reward-col .font-semibold.text-sm{ font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-tantangan .reward-col .font-semibold.text-sm.text-secondary{ color: #64748b; }
.page-tantangan .reward-col .font-semibold.text-sm.text-success{ color: #16a34a; }
.page-tantangan .status-box .text-xs.font-medium{ font-size: 11.5px; font-weight: 700; line-height: 15.66px; }
.page-tantangan .status-box .text-xs.text-secondary{ font-size: 10px; font-weight: 400; line-height: 13.62px; color: #94a3b8; }
.page-tantangan .status-box-light .text-xs.text-secondary{ font-size: 11.5px; font-weight: 700; line-height: 15.66px; color: #64748b; }
.page-tantangan .btn-claim .text-xs{ font-size: 13px; font-weight: 700; line-height: 17.71px; color: #ffffff; }
      `}</style>
      <div id="section-background" className="bg-layer">
        <div className="blur-circle blur-1"></div>
        <div className="blur-circle blur-2"></div>
        <div className="blur-circle blur-3"></div>
        <div className="blur-circle blur-4"></div>
        <div className="blur-circle blur-5"></div>
      </div>
      <section id="section-header" className="header-section">
        <button className="back-btn glass-panel" aria-label="Go back">
          <img src="/images/140_7591.svg" alt="Back" />
        </button>
        <h1 className="header-title font-semibold text-lg">Tantangan</h1>
      </section>
      <section id="section-hero" className="hero-section">
        <div className="hero-card glass-panel">
          <div className="hero-top">
            <div className="hero-text">
              <h2 className="font-bold text-xl text-primary mb-1">Ajak teman,<br />kumpulkan hadiahnya</h2>
              <p className="text-sm text-secondary">Makin banyak teman aktif, makin besar hadiah yang bisa kamu klaim.</p>
            </div>
            <div className="hero-image">
              <img src="/images/fa475a4f914b54d4044fea37feb0e2c9882bc45e.png" alt="Illustration of a person and a gift" />
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <span className="text-xs text-secondary">Teman aktif</span>
              <span className="font-semibold text-primary">5 teman</span>
            </div>
            <div className="stat-box">
              <span className="text-xs text-secondary">Hadiah diklaim</span>
              <span className="font-semibold text-success">+Rp 1.000.000</span>
            </div>
          </div>

          <div className="hero-progress-area">
            <div className="progress-segments">
              <div className="segment segment-completed"></div>
              <div className="segment segment-completed"></div>
              <div className="segment segment-ready"></div>
              <div className="segment segment-locked"></div>
              <div className="segment segment-locked"></div>
              <div className="segment segment-locked"></div>
            </div>
            <div className="progress-labels">
              <span className="text-xs text-secondary">2 dari 6 tantangan diklaim</span>
              <span className="text-xs font-medium text-success-dark">1 siap diklaim</span>
            </div>
          </div>

          <button className="cta-button">
            <img src="/images/140_7629.svg" alt="Invite icon" />
            <span className="font-medium text-sm text-white">Undang teman sekarang</span>
          </button>
        </div>
      </section>
      <section id="section-legend" className="legend-section">
        <div className="legend-item">
          <div className="dot dot-gray"></div>
          <span className="text-xs text-secondary">Sudah diklaim</span>
        </div>
        <div className="legend-item">
          <div className="dot dot-green"></div>
          <span className="text-xs text-secondary">Siap diklaim</span>
        </div>
        <div className="legend-item">
          <div className="dot dot-blue"></div>
          <span className="text-xs text-secondary">Belum tercapai</span>
        </div>
      </section>
      <section id="section-challenges" className="challenges-section">
        <h3 className="section-title font-medium text-base text-secondary">Daftar tantangan</h3>
  
        <div className="challenges-list">
          {/* Card 1: Completed */}
          <article className="challenge-card glass-panel">
            <div className="card-header">
              <div className="card-icon-box" aria-hidden="true">
                <img src="/images/fa475a4f914b54d4044fea37feb0e2c9882bc45e.png" alt="" />
              </div>
              <div className="card-content">
                <div className="badge badge-gray">
                  <img src="/images/140_7652.svg" alt="Check" />
                  <span className="text-xs text-secondary">Diklaim</span>
                </div>
                <h4 className="font-semibold text-sm text-primary mt-1">Undang 1 teman pertama</h4>
                <p className="text-xs text-secondary mt-1">Ajak satu teman daftar sampai akunnya aktif.</p>
              </div>
            </div>
            <div className="card-progress">
              <div className="progress-track"><div className="progress-fill fill-gray" style={{ width: '100%' }}></div></div>
              <span className="text-xs text-secondary">1/1</span>
            </div>
            <div className="card-divider"></div>
            <div className="card-footer">
              <div className="reward-col">
                <span className="text-xs text-secondary">Hadiah</span>
                <span className="font-semibold text-sm text-secondary">+Rp 500.000</span>
              </div>
              <div className="action-col status-box">
                <img src="/images/140_7669.svg" alt="Check" />
                <div>
                  <div className="text-xs font-medium" style={{ color: '#334155' }}>Sudah diklaim</div>
                  <div className="text-xs text-secondary" style={{ fontSize: '10px' }}>2 Des 2026</div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: Completed */}
          <article className="challenge-card glass-panel">
            <div className="card-header">
              <div className="card-icon-box" aria-hidden="true"></div>
              <div className="card-content">
                <div className="badge badge-gray">
                  <img src="/images/140_7682.svg" alt="Check" />
                  <span className="text-xs text-secondary">Diklaim</span>
                </div>
                <h4 className="font-semibold text-sm text-primary mt-1">Undang 3 teman sampai aktif</h4>
                <p className="text-xs text-secondary mt-1">Tiga teman kamu daftar dan akunnya aktif.</p>
              </div>
            </div>
            <div className="card-progress">
              <div className="progress-track"><div className="progress-fill fill-gray" style={{ width: '100%' }}></div></div>
              <span className="text-xs text-secondary">3/3</span>
            </div>
            <div className="card-divider"></div>
            <div className="card-footer">
              <div className="reward-col">
                <span className="text-xs text-secondary">Hadiah</span>
                <span className="font-semibold text-sm text-secondary">+Rp 500.000</span>
              </div>
              <div className="action-col status-box">
                <img src="/images/140_7699.svg" alt="Check" />
                <div>
                  <div className="text-xs font-medium" style={{ color: '#334155' }}>Sudah diklaim</div>
                  <div className="text-xs text-secondary" style={{ fontSize: '10px' }}>17 Des 2026</div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 3: Ready */}
          <article className="challenge-card glass-panel card-ready">
            <div className="card-header">
              <div className="card-icon-box" aria-hidden="true"></div>
              <div className="card-content">
                <div className="badge badge-green">
                  <span className="text-xs font-medium text-white">Siap diklaim</span>
                </div>
                <h4 className="font-semibold text-sm text-primary mt-1">Undang 5 teman sampai aktif</h4>
                <p className="text-xs text-secondary mt-1">Lima teman kamu daftar dan akunnya aktif.</p>
              </div>
            </div>
            <div className="card-progress">
              <div className="progress-track"><div className="progress-fill fill-green" style={{ width: '100%' }}></div></div>
              <span className="text-xs font-medium text-success-dark">5/5</span>
            </div>
            <div className="card-divider"></div>
            <div className="card-footer">
              <div className="reward-col">
                <span className="text-xs text-secondary">Hadiah</span>
                <span className="font-semibold text-sm text-success">+Rp 750.000</span>
              </div>
              <div className="action-col">
                <button className="btn-claim">
                  <span className="text-xs font-medium text-white">Klaim hadiah</span>
                </button>
              </div>
            </div>
          </article>

          {/* Card 4: Locked */}
          <article className="challenge-card glass-panel">
            <div className="card-header">
              <div className="card-icon-box" aria-hidden="true"></div>
              <div className="card-content">
                <div className="badge badge-blue">
                  <span className="text-xs font-medium text-blue">Belum tercapai</span>
                </div>
                <h4 className="font-semibold text-sm text-primary mt-1">Undang 10 teman sampai aktif</h4>
                <p className="text-xs text-secondary mt-1">Sepuluh teman kamu daftar dan akunnya aktif.</p>
              </div>
            </div>
            <div className="card-progress">
              <div className="progress-track"><div className="progress-fill fill-blue" style={{ width: '50%' }}></div></div>
              <span className="text-xs text-secondary">5/10</span>
            </div>
            <div className="card-divider"></div>
            <div className="card-footer">
              <div className="reward-col">
                <span className="text-xs text-secondary">Hadiah</span>
                <span className="font-semibold text-sm text-success">+Rp 1.500.000</span>
              </div>
              <div className="action-col status-box-light">
                <img src="/images/140_7749.svg" alt="Lock" />
                <span className="text-xs text-secondary">Kurang 5 teman</span>
              </div>
            </div>
          </article>

          {/* Card 5: Locked */}
          <article className="challenge-card glass-panel">
            <div className="card-header">
              <div className="card-icon-box" aria-hidden="true"></div>
              <div className="card-content">
                <div className="badge badge-blue">
                  <span className="text-xs font-medium text-blue">Belum tercapai</span>
                </div>
                <h4 className="font-semibold text-sm text-primary mt-1">Undang 25 teman sampai aktif</h4>
                <p className="text-xs text-secondary mt-1">Dua puluh lima teman daftar dan akunnya aktif.</p>
              </div>
            </div>
            <div className="card-progress">
              <div className="progress-track"><div className="progress-fill fill-blue" style={{ width: '20%' }}></div></div>
              <span className="text-xs text-secondary">5/25</span>
            </div>
            <div className="card-divider"></div>
            <div className="card-footer">
              <div className="reward-col">
                <span className="text-xs text-secondary">Hadiah</span>
                <span className="font-semibold text-sm text-success">+Rp 4.000.000</span>
              </div>
              <div className="action-col status-box-light">
                <img src="/images/140_7774.svg" alt="Lock" />
                <span className="text-xs text-secondary">Kurang 20 teman</span>
              </div>
            </div>
          </article>

          {/* Card 6: Locked */}
          <article className="challenge-card glass-panel">
            <div className="card-header">
              <div className="card-icon-box" aria-hidden="true"></div>
              <div className="card-content">
                <div className="badge badge-blue">
                  <span className="text-xs font-medium text-blue">Belum tercapai</span>
                </div>
                <h4 className="font-semibold text-sm text-primary mt-1">Undang 50 teman sampai aktif</h4>
                <p className="text-xs text-secondary mt-1">Lima puluh teman daftar dan akunnya aktif.</p>
              </div>
            </div>
            <div className="card-progress">
              <div className="progress-track"><div className="progress-fill fill-blue" style={{ width: '10%' }}></div></div>
              <span className="text-xs text-secondary">5/50</span>
            </div>
            <div className="card-divider"></div>
            <div className="card-footer">
              <div className="reward-col">
                <span className="text-xs text-secondary">Hadiah</span>
                <span className="font-semibold text-sm text-success">+Rp 10.000.000</span>
              </div>
              <div className="action-col status-box-light">
                <img src="/images/140_7799.svg" alt="Lock" />
                <span className="text-xs text-secondary">Kurang 45 teman</span>
              </div>
            </div>
          </article>

        </div>
      </section>
      <section id="section-footer" className="footer-section">
        <p className="text-xs text-secondary">
          Teman dihitung aktif setelah daftar dan menyelesaikan verifikasi akun. Hadiah berupa saldo dan masuk ke Riwayat bonus setelah diklaim.
        </p>
      </section>
    </div>
  );
}
