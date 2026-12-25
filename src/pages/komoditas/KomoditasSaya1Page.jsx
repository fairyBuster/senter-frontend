import BottomNav from '../../components/BottomNav.jsx';

export default function KomoditasSaya1Page() {
  return (
    <div className="page page-komoditas-saya-1">
      <style>{`
/* ---- global (scoped under .page-komoditas-saya-1) ---- */
.page-komoditas-saya-1{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e1e7ef;
  display: flex;
  flex-direction: column;
  align-items: center;
  -webkit-font-smoothing: antialiased;
}
.page-komoditas-saya-1 *{
  box-sizing: border-box;
}
.page-komoditas-saya-1 p, .page-komoditas-saya-1 h1, .page-komoditas-saya-1 h2, .page-komoditas-saya-1 h3, .page-komoditas-saya-1 h4, .page-komoditas-saya-1 h5, .page-komoditas-saya-1 h6{
  margin: 0;
}
.page-komoditas-saya-1 .glass-panel{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
/* ---- sections (scoped under .page-komoditas-saya-1) ---- */

/* CSS for section section:Background */
.page-komoditas-saya-1 #section-background{
    position: fixed;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 412px;
    height: 100vh;
    background-color: #f5f7fa;
    z-index: -1;
    overflow: hidden;
  }
  .page-komoditas-saya-1 .bg-blur{
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    z-index: 1;
  }
  .page-komoditas-saya-1 .bg-blur-1{ background-color: #1e3a8a; opacity: 0.35; width: 260px; height: 260px; top: 20px; left: -90px; }
  .page-komoditas-saya-1 .bg-blur-2{ background-color: #93c5fd; opacity: 0.5; width: 240px; height: 240px; top: 120px; right: -50px; }
  .page-komoditas-saya-1 .bg-blur-3{ background-color: #0f172a; opacity: 0.22; width: 240px; height: 240px; top: 560px; left: -70px; }
  .page-komoditas-saya-1 .bg-blur-4{ background-color: #3b82f6; opacity: 0.3; width: 260px; height: 260px; top: 900px; right: -50px; }
  .page-komoditas-saya-1 .bg-blur-5{ background-color: #bfdbfe; opacity: 0.7; width: 240px; height: 240px; top: 1250px; left: -60px; }

/* CSS for section section:Header */
.page-komoditas-saya-1 #section-header{
    width: 100%;
    max-width: 412px;
    margin: 0 auto;
    padding: 18px 20px 10px 20px;
    position: relative;
  }
  .page-komoditas-saya-1 .page-title{
    font-size: 22px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 4px;
  }
  .page-komoditas-saya-1 .page-subtitle{
    font-size: 12px;
    color: #64748b;
  }

/* CSS for section section:MainStats */
.page-komoditas-saya-1 #section-main-stats{
    width: 100%;
    max-width: 412px;
    margin: 0 auto;
    padding: 10px 20px;
    position: relative;
  }
  .page-komoditas-saya-1 .main-stats-card{
    border-radius: 20px;
    padding: 21px 17px;
    position: relative;
    display: flex;
  }
  .page-komoditas-saya-1 .stats-left{
    position: relative;
    z-index: 2;
    width: 100%;
  }
  .page-komoditas-saya-1 .mb-18{ margin-bottom: 18px; }
  .page-komoditas-saya-1 .stat-label{
    font-size: 11px;
    color: #64748b;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 4px;
  }
  .page-komoditas-saya-1 .icon-info{ width: 16px; height: 16px; cursor: pointer; }
  .page-komoditas-saya-1 .stat-value-large{
    font-size: 22px;
    font-weight: 700;
    line-height: 29.96px;
    color: #0f172a;
  }
  .page-komoditas-saya-1 .stat-row{
    display: flex;
    align-items: center;
  }
  .page-komoditas-saya-1 .stat-col{
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-komoditas-saya-1 .pl-15{ padding-left: 15px; }
  .page-komoditas-saya-1 .stat-value-green{
    font-size: 15px;
    font-weight: 700;
    line-height: 20.43px;
    color: #16a34a;
  }
  .page-komoditas-saya-1 .stat-value-dark{
    font-size: 15px;
    font-weight: 700;
    line-height: 20.43px;
    color: #0f172a;
  }
  .page-komoditas-saya-1 .stat-value-large,
  .page-komoditas-saya-1 .stat-value-green,
  .page-komoditas-saya-1 .stat-value-dark{
    transition: filter 0.2s;
  }
  .page-komoditas-saya-1.balance-hidden .stat-value-large,
  .page-komoditas-saya-1.balance-hidden .stat-value-green,
  .page-komoditas-saya-1.balance-hidden .stat-value-dark{
    filter: blur(9px);
  }
  .page-komoditas-saya-1 .divider-vertical{
    width: 1px;
    height: 37px;
    background-color: rgba(148, 163, 184, 0.25);
    margin: 0 15px;
  }
  .page-komoditas-saya-1 .floating-cards{
    position: absolute;
    top: -73px;
    right: -15px;
    width: 120px;
    height: 160px;
    z-index: 1;
    pointer-events: none;
  }

/* CSS for section section:Distribution */
.page-komoditas-saya-1 #section-distribution{
    width: 100%;
    max-width: 412px;
    margin: 0 auto;
    padding: 10px 20px;
    position: relative;
  }
  .page-komoditas-saya-1 .distribution-card{
    border-radius: 16px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-komoditas-saya-1 .dist-title{
    font-size: 12px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-komoditas-saya-1 .progress-bar{
    display: flex;
    gap: 2px;
    height: 10px;
    border-radius: 5px;
    overflow: hidden;
    width: 100%;
  }
  .page-komoditas-saya-1 .progress-segment{ height: 100%; }
  .page-komoditas-saya-1 .bg-orange-1{ background-color: #f59e0b; }
  .page-komoditas-saya-1 .bg-orange-2{ background-color: #ea580c; }
  .page-komoditas-saya-1 .bg-green{ background-color: #16a34a; }
  
  .page-komoditas-saya-1 .legend-row{
    display: flex;
    gap: 12px;
    align-items: center;
    margin-top: 2px;
  }
  .page-komoditas-saya-1 .legend-item{
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .page-komoditas-saya-1 .dot{
    width: 8px;
    height: 8px;
    border-radius: 4px;
  }
  .page-komoditas-saya-1 .legend-text{
    font-size: 11px;
    line-height: 14.98px;
    color: #475569;
  }
  .page-komoditas-saya-1 .distribution-empty{
    font-size: 11px;
    line-height: 14.98px;
    color: #94a3b8;
  }

/* CSS for section section:Tabs */
.page-komoditas-saya-1 #section-tabs{
    width: 100%;
    max-width: 412px;
    margin: 0 auto;
    padding: 10px 20px;
    position: relative;
  }
  .page-komoditas-saya-1 .tabs-container{
    border-radius: 14px;
    padding: 4px;
    display: flex;
    gap: 4px;
  }
  .page-komoditas-saya-1 .tab-item{
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    height: 36px;
    border-radius: 12px;
    cursor: pointer;
  }
  .page-komoditas-saya-1 .tab-item.active{
    background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
    box-shadow: 0px 6px 14px 0px rgba(15, 23, 42, 0.18);
  }
  .page-komoditas-saya-1 .tab-text{
    font-size: 14px;
    font-weight: 600;
  }
  .page-komoditas-saya-1 .tab-item.active .tab-text{ color: #ffffff;
  font-size: 12px;
  font-weight: 700;
}
  .page-komoditas-saya-1 .tab-item:not(.active) .tab-text{ color: #64748b;
  font-size: 12px;
  font-weight: 700;
}
  
  .page-komoditas-saya-1 .tab-badge{
    height: 24px;
    padding: 0 8px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 11px;
    font-weight: 700;
    line-height: 14.98px;
  }
  .page-komoditas-saya-1 .active-badge{
    background-color: rgba(255, 255, 255, 0.18);
    color: #ffffff;
  }
  .page-komoditas-saya-1 .inactive-badge{
    background-color: rgba(255, 255, 255, 0.7);
    color: #64748b;
  }

/* CSS for section section:ProductDetails */
.page-komoditas-saya-1 #section-product-details{
    width: 100%;
    max-width: 412px;
    margin: 0 auto;
    padding: 10px 20px 100px 20px;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-komoditas-saya-1 .product-card{
    border-radius: 18px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  /* Header */
  .page-komoditas-saya-1 .product-header{
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .page-komoditas-saya-1 .product-icon-box{
    width: 42px;
    height: 42px;
    border-radius: 21px;
    background-color: rgba(255, 255, 255, 0.7);
    border: 1px solid #cbd5e1;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
  }
  .page-komoditas-saya-1 .icon-text{
    font-size: 9px;
    font-weight: 600;
    line-height: 12.26px;
    color: #94a3b8;
  }
  .page-komoditas-saya-1 .product-info{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-komoditas-saya-1 .product-title-row{
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .page-komoditas-saya-1 .product-name{
    font-size: 15px;
    font-weight: 700;
    line-height: 20.43px;
    color: #0f172a;
  }
  .page-komoditas-saya-1 .tag-buy{
    background-color: rgba(220, 252, 231, 0.85);
    color: #15803d;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 6px;
  }
  .page-komoditas-saya-1 .product-desc{
    font-size: 11px;
    line-height: 14.98px;
    color: #94a3b8;
  }
  .page-komoditas-saya-1 .product-price{
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
  }
  .page-komoditas-saya-1 .price-val{
    font-size: 14px;
    font-weight: 700;
    color: #16a34a;
  }
  .page-komoditas-saya-1 .price-pct{
    background-color: rgba(220, 252, 231, 0.85);
    color: #15803d;
    font-size: 10px;
    font-weight: 700;
    line-height: 20px;
    padding: 2px 7px;
    border-radius: 6px;
  }

  /* Slider */
  .page-komoditas-saya-1 .slider-section{
    background-color: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-komoditas-saya-1 .slider-labels{
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    color: #64748b;
  }
  .page-komoditas-saya-1 .slider-track{
    height: 8px;
    border-radius: 4px;
    background: linear-gradient(90deg, #fca5a5 0%, #e2e8f0 45%, #86efac 100%);
    position: relative;
    display: flex;
    align-items: center;
  }
  .page-komoditas-saya-1 .slider-thumb{
    position: absolute;
    left: 55%;
    width: 16px;
    height: 16px;
    background-color: #0f172a;
    border: 3px solid #ffffff;
    border-radius: 8px;
    box-shadow: 0px 1px 4px 0px rgba(15, 23, 42, 0.3);
    transform: translateX(-50%);
    z-index: 2;
  }
  .page-komoditas-saya-1 .slider-thumb-line{
    position: absolute;
    left: 40%;
    width: 2px;
    height: 14px;
    background-color: #64748b;
    transform: translateX(-50%);
    z-index: 1;
  }

  /* Grid */
  .page-komoditas-saya-1 .stats-grid{
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px 0;
    padding-top: 12px;
    border-top: 1px solid rgba(148, 163, 184, 0.22);
  }
  .page-komoditas-saya-1 .grid-item{
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .page-komoditas-saya-1 .stats-grid .grid-item:nth-child(3n + 2){
    padding-left: 6px;
  }
  .page-komoditas-saya-1 .grid-label{
    font-size: 11px;
    line-height: 14.98px;
    color: #94a3b8;
  }
  .page-komoditas-saya-1 .stats-grid .grid-item:nth-child(6) .grid-label{
    font-size: 10px;
    line-height: 13.62px;
  }
  .page-komoditas-saya-1 .grid-val{
    font-size: 13px;
    font-weight: 600;
    line-height: 17.71px;
    color: #0f172a;
  }
  .page-komoditas-saya-1 .stats-grid .grid-item:nth-child(6) .grid-val{
    font-size: 11.5px;
    line-height: 15.66px;
  }

  /* Footer */
  .page-komoditas-saya-1 .card-footer{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 12px;
    border-top: 1px solid rgba(148, 163, 184, 0.22);
    cursor: pointer;
  }
  .page-komoditas-saya-1 .footer-text{
    font-size: 12px;
    font-weight: 700;
    color: #334155;
  }
  .page-komoditas-saya-1 .icon-arrow{
    width: 14px;
    height: 14px;
  }
      `}</style>
      <section id="section-background">
        <div className="app-bg">
          <div className="bg-blur bg-blur-1"></div>
          <div className="bg-blur bg-blur-2"></div>
          <div className="bg-blur bg-blur-3"></div>
          <div className="bg-blur bg-blur-4"></div>
          <div className="bg-blur bg-blur-5"></div>
        </div>
      </section>
      <section id="section-header">
        <div className="header-content">
          <h1 className="page-title">Instrumen saat ini</h1>
          <p className="page-subtitle">Pantau posisi yang sedang kamu pegang.</p>
        </div>
      </section>
      <section id="section-main-stats">
        <div className="glass-panel main-stats-card">
          <div className="stats-left">
            <div className="stat-group mb-18">
              <div className="stat-label">
                Nilai posisi
                <img src="/images/140_8663.svg" alt="info" className="icon-info" />
              </div>
              <div className="stat-value-large">Rp 10.842.800</div>
            </div>
            <div className="stat-row">
              <div className="stat-col">
                <div className="stat-label">Net gains realized</div>
                <div className="stat-value-green">+Rp 27.296</div>
              </div>
              <div className="divider-vertical"></div>
              <div className="stat-col pl-15">
                <div className="stat-label">Posisi terbuka</div>
                <div className="stat-value-dark">3 komoditi</div>
              </div>
            </div>
          </div>
          <img src="/images/af7c8b46515887c5cb9c123eb1f7b7ae1ee5ad2e.png" alt="Cards" className="floating-cards" />
        </div>
      </section>
      <section id="section-distribution">
        <div className="glass-panel distribution-card">
          <h3 className="dist-title">Sebaran posisi</h3>
          <div className="progress-bar">
            <div className="progress-segment bg-orange-1" style={{ flex: '1.25' }}></div>
            <div className="progress-segment bg-orange-2" style={{ flex: '1' }}></div>
            <div className="progress-segment bg-green" style={{ flex: '0.87' }}></div>
          </div>
          <div className="legend-row">
            <div className="legend-item">
              <span className="dot bg-orange-1"></span>
              <span className="legend-text">Kategori 1</span>
            </div>
            <div className="legend-item">
              <span className="dot bg-orange-2"></span>
              <span className="legend-text">Kategori 2</span>
            </div>
            <div className="legend-item">
              <span className="dot bg-green"></span>
              <span className="legend-text">Kategori 3</span>
            </div>
          </div>
        </div>
      </section>
      <section id="section-tabs">
        <div className="glass-panel tabs-container">
          <div className="tab-item active">
            <span className="tab-text">Posisi terbuka</span>
            <div className="tab-badge active-badge">3</div>
          </div>
          <div className="tab-item">
            <span className="tab-text">Sudah ditutup</span>
            <div className="tab-badge inactive-badge">5</div>
          </div>
        </div>
      </section>
      <section id="section-product-details">
        <div className="glass-panel product-card">
    
          <div className="product-header">
            <div className="product-icon-box">
              <span className="icon-text">Ikon</span>
            </div>
            <div className="product-info">
              <div className="product-title-row">
                <h3 className="product-name">Nama Produk</h3>
                <div className="tag-buy">Beli</div>
              </div>
              <p className="product-desc">XAU · Logam mulia</p>
            </div>
            <div className="product-price">
              <div className="price-val">+Rp 47.696</div>
              <div className="price-pct">+1,11%</div>
            </div>
          </div>

          <div className="slider-section">
            <div className="slider-labels">
              <span>Batas minimal 2.120.000</span>
              <span>Batas maksimal 2.200.000</span>
            </div>
            <div className="slider-track">
              <div className="slider-thumb-line"></div>
              <div className="slider-thumb"></div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="grid-item">
              <div className="grid-label">Modal aktivasi</div>
              <div className="grid-val">Rp 2.150.248</div>
            </div>
            <div className="grid-item">
              <div className="grid-label">Rencana margin</div>
              <div className="grid-val">Rp 2.178.229</div>
            </div>
            <div className="grid-item">
              <div className="grid-label">Waktu tersisa</div>
              <div className="grid-val">5 hari</div>
            </div>
            <div className="grid-item">
              <div className="grid-label">Instrumen</div>
              <div className="grid-val">Nama produk</div>
            </div>
            <div className="grid-item">
              <div className="grid-label">Buka dari harga</div>
              <div className="grid-val">Rp 2.124.419</div>
            </div>
            <div className="grid-item">
              <div className="grid-label">Dibuka</div>
              <div className="grid-val">11 Des, 09:12</div>
            </div>
          </div>

          <div className="card-footer">
            <span className="footer-text">Lihat detail posisi</span>
            <img src="/images/140_8766.svg" alt="arrow right" className="icon-arrow" />
          </div>

        </div>
      </section>
      <BottomNav />
    </div>
  );
}
