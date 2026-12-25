export default function DetailKomoditiPage() {
  return (
    <div className="page page-detail-komoditi">
      <style>{`
/* ---- global (scoped under .page-detail-komoditi) ---- */
.page-detail-komoditi{
  --color-white: #ffffff;
  --color-bg-light: #f8fafc;
  --color-bg-gray: #f1f5f9;
  --color-bg-green: #f0fdf4;
  --color-border: #cbd5e1;
  --color-text-gray-light: #94a3b8;
  --color-text-gray: #64748b;
  --color-text-gray-dark: #475569;
  --color-text-dark: #0f172a;
  --color-green: #16a34a;
  --color-red: #dc2626;
  --color-glass: rgba(255, 255, 255, 0.1);
  --font-family: 'Noto Sans', sans-serif;
}

.page-detail-komoditi *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-detail-komoditi{
  background-color: #e2e8f0;
}

.page-detail-komoditi{
  font-family: var(--font-family);
  margin: 0 auto;
  width: 100%;
  max-width: 412px;
  min-height: 100vh;
  background-image: url('/images/f76d110554d4728f1d1a638bc072aa5ac2295869.png');
  background-size: cover;
  background-position: top center;
  background-repeat: no-repeat;
  background-color: #f8fafc;
  position: relative;
  padding-bottom: 120px;
  box-shadow: 0 0 20px rgba(0,0,0,0.1);
  overflow-x: hidden;
}

.page-detail-komoditi .glass-panel{
  background-color: var(--color-glass);
  border-radius: 18px;
}

.page-detail-komoditi h1, .page-detail-komoditi h2, .page-detail-komoditi h3, .page-detail-komoditi h4, .page-detail-komoditi h5, .page-detail-komoditi h6{
  color: var(--color-text-dark);
  font-weight: 600;
}
/* ---- sections (scoped under .page-detail-komoditi) ---- */

/* CSS for section section:Header */
.page-detail-komoditi .app-header{
    display: flex;
    align-items: center;
    justify-content: space-between;
    /* Extra right padding keeps the favorite button clear of the refresh button. */
    padding: 16px 62px 16px 20px;
    height: 60px;
  }
  .page-detail-komoditi .icon-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: var(--color-white);
    border: none;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .page-detail-komoditi .favorite-icon path{
    stroke: #334155;
    transition: stroke 0.2s ease, fill 0.2s ease;
  }
  .page-detail-komoditi .icon-btn.active .favorite-icon path{
    stroke: #facc15;
    fill: #facc15;
  }
  .page-detail-komoditi .title-area{
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    margin-left: 16px;
  }
  .page-detail-komoditi .asset-icon{
    width: 32px;
    height: 32px;
    border-radius: 16px;
    background-color: var(--color-bg-light);
    border: 1px solid var(--color-border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 8px;
    line-height: 10.9px;
    color: var(--color-text-gray-light);
    font-weight: 600;
  }
  .page-detail-komoditi .asset-title{
    display: flex;
    flex-direction: column;
  }
  .page-detail-komoditi .asset-title h1{
    font-size: 15px;
    font-weight: 700;
    line-height: 20.43px;
    margin: 0;
  }
  .page-detail-komoditi .asset-title p{
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
    color: var(--color-text-gray-light);
    margin: 0;
    margin-top: 2px;
  }

/* CSS for section section:Hero */
.page-detail-komoditi .hero-content{
    padding: 12px 20px 20px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .page-detail-komoditi .hero-label{
    color: var(--color-text-gray);
    font-size: 12px;
    font-weight: 400;
    line-height: 16.34px;
  }
  .page-detail-komoditi .price-row{
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 2px;
  }
  .page-detail-komoditi .main-price{
    font-size: 28px;
    font-weight: 700;
    line-height: 38.14px;
    letter-spacing: 0;
  }
  .page-detail-komoditi .badge.positive{
    background-color: var(--color-bg-green);
    color: var(--color-green);
    padding: 4px 10px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
  }
  .page-detail-komoditi .daily-gain{
    color: var(--color-green);
    font-size: 12px;
    line-height: 16.34px;
    margin-top: 4px;
    font-weight: 600;
  }

/* CSS for section section:Chart */
.page-detail-komoditi .chart-wrapper{
    padding: 0 20px;
    margin-bottom: 20px;
  }
  .page-detail-komoditi .chart-panel{
    padding: 20px 0 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .page-detail-komoditi .chart-area{
    width: 320px;
    height: 190px;
    position: relative;
    margin-bottom: 10px;
  }
  .page-detail-komoditi .chart-elements{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  .page-detail-komoditi .chart-svg{
    position: absolute;
  }
  .page-detail-komoditi .y-label{
    position: absolute;
    font-size: 8px;
    line-height: 9.68px;
    color: var(--color-text-gray-light);
    font-weight: 400;
  }
  .page-detail-komoditi .current-price-label{
    position: absolute;
    font-size: 8px;
    line-height: 9.68px;
    color: var(--color-white);
    font-weight: 700;
  }
  .page-detail-komoditi .time-selector{
    display: flex;
    background-color: var(--color-bg-gray);
    padding: 4px;
    border-radius: 12px;
    gap: 4px;
    width: 296px;
    justify-content: space-between;
  }
  .page-detail-komoditi .time-btn{
    background: transparent;
    border: none;
    padding: 6px 0;
    width: 44px;
    border-radius: 9px;
    font-size: 11px;
    line-height: 14.98px;
    color: var(--color-text-gray);
    font-weight: 700;
    cursor: pointer;
    text-align: center;
  }
  .page-detail-komoditi .time-btn.active{
    background-color: var(--color-white);
    color: var(--color-text-dark);
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.1);
    font-weight: 700;
  font-size: 11px;
  line-height: 14.98px;
}

/* CSS for section section:Details */
.page-detail-komoditi .details-wrapper{
    padding: 0 20px;
    margin-bottom: 12px;
  }
  .page-detail-komoditi .section-title{
    font-size: 14px;
    margin-bottom: 8px;
  font-weight: 700;
  line-height: 19.07px;
}
  .page-detail-komoditi .details-grid{
    display: grid;
    grid-template-columns: 1fr 1fr;
    row-gap: 12px;
    column-gap: 14px;
    padding: 14px 16px;
  }
  .page-detail-komoditi .detail-item{
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  }
  .page-detail-komoditi .detail-label{
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
    color: var(--color-text-gray-light);
  }
  .page-detail-komoditi .detail-value{
    font-size: 13px;
    line-height: 17.71px;
    color: var(--color-text-dark);
    font-weight: 600;
    overflow-wrap: anywhere;
  }

/* CSS for section section:About */
.page-detail-komoditi .about-wrapper{
    padding: 0 20px;
    margin-bottom: 8px;
  }
  .page-detail-komoditi .about-panel{
    padding: 12px 16px;
  }
  .page-detail-komoditi .about-panel p{
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: var(--color-text-gray-dark);
    margin: 0;
  }

/* CSS for section section:Footer */
.page-detail-komoditi .footer-container{
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 412px;
    z-index: 10;
  }
  .page-detail-komoditi .action-panel{
    padding: 16px 20px 24px;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    background-color: rgba(255, 255, 255, 0.6); /* Slightly more opaque for readability over content */
  }
  .page-detail-komoditi .action-info{
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .page-detail-komoditi .action-label{
    font-size: 12px;
    font-weight: 400;
    line-height: 16.34px;
    color: var(--color-text-gray);
  }
  .page-detail-komoditi .action-price{
    font-size: 13px;
    line-height: 17.71px;
    color: var(--color-green);
    font-weight: 700;
  }
  .page-detail-komoditi .primary-btn{
    width: 100%;
    height: 50px;
    border-radius: 14px;
    border: none;
    background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: var(--color-white);
    font-size: 15px;
    font-weight: 700;
    line-height: 20.43px;
    cursor: pointer;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    transition: opacity 0.2s ease;
  }
  .page-detail-komoditi .primary-btn:active{
    opacity: 0.9;
  }
      `}</style>
      <section id="section-header">
        <header className="app-header">
          <button className="icon-btn">
            <img src="/images/139_7383.svg" alt="Back" />
          </button>
          <div className="title-area">
            <div className="asset-icon">Ikon</div>
            <div className="asset-title">
              <h1>Emas</h1>
              <p>XAU · Logam mulia</p>
            </div>
          </div>
          <button className="icon-btn" aria-label="Favorite">
            <svg className="favorite-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M9.00039 2.25L11.0254 6.45L15.6004 7.125L12.3004 10.35L13.0504 14.925L9.00039 12.75L4.95039 14.925L5.70039 10.35L2.40039 7.125L6.97539 6.45L9.00039 2.25Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </header>
      </section>
      <section id="section-hero">
        <div className="hero-content">
          <p className="hero-label">Modal untuk satu instrumen</p>
          <div className="price-row">
            <h2 className="main-price">Rp 2.152.400</h2>
            <div className="badge positive">+1,24%</div>
          </div>
          <p className="daily-gain">+Rp 26.350 net gains per day</p>
        </div>
      </section>
      <section id="section-chart">
        <div className="chart-wrapper">
          <div className="glass-panel chart-panel">
            <div className="chart-area">
              {/* merged image */}
              <div className="chart-elements">
                {/* Grid lines */}
                <img src="/images/139_7406.svg" className="chart-svg chart-grid-line" style={{ left: '0px', top: '32.78px', width: '266.67px' }} alt="" />
                <img src="/images/139_7408.svg" className="chart-svg chart-grid-line" style={{ left: '0px', top: '72.78px', width: '266.67px' }} alt="" />
                <img src="/images/139_7410.svg" className="chart-svg chart-grid-line" style={{ left: '0px', top: '112.78px', width: '266.67px' }} alt="" />
                <img src="/images/139_7412.svg" className="chart-svg chart-grid-line" style={{ left: '0px', top: '152.78px', width: '266.67px' }} alt="" />
          
                {/* Y-axis labels */}
                <span className="y-label" style={{ left: '272px', top: '27.44px' }}>2.180.000</span>
                <span className="y-label" style={{ left: '272px', top: '67.44px' }}>2.160.000</span>
                <span className="y-label" style={{ left: '272px', top: '107.44px' }}>2.140.000</span>
                <span className="y-label" style={{ left: '272px', top: '147.44px' }}>2.120.000</span>

                {/* Candlesticks (sample representation) */}
                <img src="/images/139_7414.svg" className="chart-svg chart-candle" style={{ left: '5.16px', top: '119.27px' }} alt="" />
                <img src="/images/139_7415.svg" className="chart-svg chart-candle" style={{ left: '1.87px', top: '125.58px' }} alt="" />
                <img src="/images/139_7416.svg" className="chart-svg chart-candle" style={{ left: '15.38px', top: '116.60px' }} alt="" />
                <img src="/images/139_7417.svg" className="chart-svg chart-candle" style={{ left: '12.09px', top: '120.42px' }} alt="" />
                <img src="/images/139_7418.svg" className="chart-svg chart-candle" style={{ left: '25.60px', top: '115.09px' }} alt="" />
                <img src="/images/139_7419.svg" className="chart-svg chart-candle" style={{ left: '22.40px', top: '120.42px' }} alt="" />
                <img src="/images/139_7420.svg" className="chart-svg chart-candle" style={{ left: '35.91px', top: '109.58px' }} alt="" />
                <img src="/images/139_7421.svg" className="chart-svg chart-candle" style={{ left: '32.62px', top: '112.33px' }} alt="" />
          
                {/* Current price line & badge */}
                <img src="/images/139_7466.svg" className="chart-svg chart-price-line" style={{ left: '0px', top: '32.60px', width: '266.67px' }} alt="" />
                <img src="/images/139_7467.svg" className="chart-svg chart-price-badge" style={{ left: '268.44px', top: '24.60px' }} alt="" />
                <span className="current-price-label" style={{ left: '273.33px', top: '27.71px' }}>2.152.400</span>
              </div>
            </div>
      
            <div className="time-selector">
              <button className="time-btn">1J</button>
              <button className="time-btn active">1H</button>
              <button className="time-btn">1M</button>
              <button className="time-btn">1B</button>
              <button className="time-btn">1T</button>
              <button className="time-btn">Semua</button>
            </div>
          </div>
        </div>
      </section>
      <section id="section-details">
        <div className="details-wrapper">
          <h3 className="section-title">Rincian harga</h3>
          <div className="glass-panel details-grid">
            <div className="detail-item">
              <span className="detail-label"></span>
              <span className="detail-value"></span>
            </div>
          </div>
        </div>
      </section>
      <section id="section-about">
        <div className="about-wrapper">
          <h3 className="section-title">Tentang Emas</h3>
          <div className="glass-panel about-panel">
            <p>Emas adalah logam mulia yang sering dipakai sebagai aset lindung nilai. Harganya dipengaruhi nilai tukar dolar, suku bunga, dan kondisi ekonomi global. Di Lorem, kamu bisa latihan transaksi emas memakai dana virtual.</p>
          </div>
        </div>
      </section>
      <section id="section-footer">
        <div className="footer-container">
          <div className="glass-panel action-panel">
            <div className="action-info">
              <span className="action-label">Beli</span>
              <span className="action-price">Rp 2.154.552</span>
            </div>
            <button className="primary-btn">Mulai Transaksi</button>
          </div>
        </div>
      </section>
    </div>
  );
}
