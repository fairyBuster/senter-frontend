import BannerKoin from '../../components/paket/BannerKoin.jsx';
import BottomNav from '../../components/BottomNav.jsx';

export default function KomoditiPage() {
  return (
    <div className="page page-komoditi">
      <style>{`
/* ---- global (scoped under .page-komoditi) ---- */
.page-komoditi{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #eef2f6;
  background-image: url('/images/f76d110554d4728f1d1a638bc072aa5ac2295869.png');
  background-size: 412px auto;
  background-repeat: no-repeat;
  background-position: top center;
}

.page-komoditi section{
  max-width: 412px;
  margin: 0 auto;
  box-sizing: border-box;
  position: relative;
}

.page-komoditi h1, .page-komoditi h2, .page-komoditi h3, .page-komoditi p{
  margin: 0;
}

.page-komoditi *{
  box-sizing: border-box;
  font-size: 10px;
}

.page-komoditi .text-green{ color: #16a34a; }
.page-komoditi .text-red{ color: #dc2626; }
.page-komoditi .text-blue{ color: #67bbff; }
/* ---- sections (scoped under .page-komoditi) ---- */

/* CSS for section section:Header */
.page-komoditi .header-section{
  /* Extra right padding keeps the search button clear of the refresh button. */
  padding: 18px 60px 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.page-komoditi .title-group{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-komoditi .main-title{
  color: #0f172a;
  font-size: 22px;
  font-weight: 700;
  line-height: 29.96px;
}
.page-komoditi .subtitle{
  color: #64748b;
  font-size: 12px;
  font-weight: 400;
  line-height: 16.34px;
}
.page-komoditi .search-btn{
  width: 40px;
  height: 40px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
}

/* CSS for section section:Wallet */
.page-komoditi .wallet-section{
  padding: 12px 20px;
}
.page-komoditi .wallet-card{
  background: linear-gradient(148deg, #293044 0%, #323254 45%, #353d66 100%);
  border-radius: 20px;
  padding: 23.5px 16px 20px;
  position: relative;
}
.page-komoditi .wallet-info{
  position: relative;
  z-index: 2;
}
.page-komoditi .wallet-title{
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
}
.page-komoditi .wallet-desc{
  color: rgba(255, 255, 255, 0.7);
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  margin-top: 2px;
}
.page-komoditi .balances{
  display: flex;
  margin-top: 17px;
}
.page-komoditi .balance-item{
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-komoditi .balance-label{
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
}
.page-komoditi .balance-label img{
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}
.page-komoditi .balance-label span{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
}
.page-komoditi .balance-value{
  color: #ffffff;
  font-size: 17px;
  font-weight: 700;
  line-height: 23.15px;
}
.page-komoditi .balance-value.text-green{
  color: #00df52;
}
.page-komoditi .balance-value.text-blue{
  color: #67bbff;
}
.page-komoditi .balance-value.text-yellow{
  color: #ffdc67;
}
.page-komoditi .balance-value.text-mint{
  color: #b7ffc1;
}
.page-komoditi .balance-divider{
  flex-shrink: 0;
  width: 1px;
  background-color: rgba(255, 255, 255, 0.18);
  margin: 0 14px 0 0;
}
.page-komoditi .balances-secondary{
  margin-top: 17px;
}
.page-komoditi .wallet-actions{
  display: flex;
  gap: 8px;
  margin-top: 14px;
  position: relative;
  z-index: 2;
}
.page-komoditi .btn-primary{
  width: 136px;
  flex: none;
  height: 40px;
  border-radius: 11px;
  background: linear-gradient(90deg, #58687e 0%, #172033 100%);
  color: #ffffff;
  border: none;
  font-weight: 700;
  font-size: 12px;
  line-height: 16.34px;
  cursor: pointer;
}
.page-komoditi .btn-secondary{
  width: 138px;
  flex: none;
  height: 40px;
  border-radius: 11px;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #ffffff;
  font-weight: 700;
  font-size: 12px;
  line-height: 16.34px;
  cursor: pointer;
}
.page-komoditi .wallet-graphic{
  position: absolute;
  top: -33px;
  right: -16px;
  width: 178px;
  height: 121px;
  pointer-events: none;
  z-index: 1;
}

/* CSS for section section:Categories */
.page-komoditi .categories-section{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-komoditi .coins-image{
  width: 100%;
  height: auto;
  margin-top: 8px;
  margin-bottom: 4px;
}
.page-komoditi .category-pills{
  display: flex;
  gap: 8px;
  padding: 0 20px;
  width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}
.page-komoditi .category-pills::-webkit-scrollbar{
  display: none;
}
.page-komoditi .pill{
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 2px;
  min-height: 48px;
  padding: 8px 12px;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  white-space: nowrap;
  color: #475569;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
}
.page-komoditi .pill-name{
  font-size: 14px;
  line-height: 18px;
  font-weight: 700;
}
.page-komoditi .pill-count{
  font-size: 11px;
  line-height: 14px;
  font-weight: 400;
  color: #94a3b8;
}
.page-komoditi .pill.active{
  background: linear-gradient(90deg, #002274 0%, #808080 100%);
  color: #ffffff;
}
.page-komoditi .pill.active .pill-count{
  color: rgba(255, 255, 255, 0.8);
}
/* CSS for section section:Instruments */
.page-komoditi .instruments-section{
  padding: 16px 14px 90px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-komoditi .instrument-card{
  background-color: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 20px;
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 4px 12px rgba(0,0,0,0.02);
}
.page-komoditi .card-header{
  display: flex;
  align-items: center;
  gap: 10px;
}
.page-komoditi .icon-box{
  width: 42px;
  height: 42px;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 9px;
  font-weight: 600;
  line-height: 12.26px;
  color: #94a3b8;
}
.page-komoditi .name-group{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-komoditi .name-row{
  display: flex;
  align-items: center;
  gap: 6px;
}
.page-komoditi .name{
  color: #0f172a;
  font-weight: 700;
  font-size: 15px;
  line-height: 20.43px;
}
.page-komoditi .ticker{
  background-color: #f1f5f9;
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 10px;
  color: #475569;
  font-weight: 700;
  line-height: 13.62px;
}
.page-komoditi .desc{
  color: #94a3b8;
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
}
.page-komoditi .price-group{
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}
.page-komoditi .price{
  color: #0f172a;
  font-weight: 700;
  font-size: 14px;
  line-height: 19.07px;
}
.page-komoditi .change{
  padding: 0 6px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
  line-height: 20px;
}
.page-komoditi .change.positive{
  background-color: #f0fdf4;
  color: #16a34a;
}
.page-komoditi .change.negative{
  background-color: #fef2f2;
  color: #dc2626;
}
.page-komoditi .card-body{
  display: flex;
  gap: 12px;
}
.page-komoditi .chart-container{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-komoditi .chart-container img{
  width: 100%;
  height: 70px;
  object-fit: contain;
}
.page-komoditi .chart-container svg.chart-svg{
  width: 100%;
  height: 70px;
  display: block;
}
.page-komoditi .chart-label{
  color: #94a3b8;
  font-size: 10px;
  font-weight: 400;
  line-height: 13.62px;
  margin-top: 4px;
}
.page-komoditi .stats-container{
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-left: 1px solid #f1f5f9;
  padding-left: 12px;
}
.page-komoditi .stat-row{
  display: flex;
  flex-direction: column;
}
.page-komoditi .stat-label{
  color: #94a3b8;
  font-size: 10px;
  font-weight: 400;
  line-height: 13.62px;
}
.page-komoditi .stat-value{
  color: #0f172a;
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}
.page-komoditi .sentiment-container{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-komoditi .sentiment-labels{
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  line-height: 14.98px;
}
.page-komoditi .sentiment-labels span{
  font-size: 11px;
  line-height: 14.98px;
}
.page-komoditi .sentiment-labels > span:first-child{
  color: #64748b;
  font-weight: 400;
}
.page-komoditi .sentiment-labels > span:last-child{
  font-weight: 700;
}
.page-komoditi .sentiment-labels .text-green{
  color: #16a34a;
  font-weight: 700;
}
.page-komoditi .sentiment-labels .text-red{
  color: #dc2626;
  font-weight: 700;
}
.page-komoditi .sentiment-bar{
  height: 6px;
  background-color: #fca5a5;
  border-radius: 3px;
  overflow: hidden;
}
.page-komoditi .sentiment-fill{
  height: 100%;
  background-color: #22c55e;
  border-radius: 3px;
}
.page-komoditi .info-box{
  background-color: #f8fafc;
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-komoditi .info-box p{
  flex: 1;
  min-width: 0;
  color: #475569;
  font-size: 12px;
  font-weight: 400;
  line-height: 16.34px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
}
.page-komoditi .btn-action{
  height: 46px;
  border-radius: 14px;
  background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  color: #ffffff;
  border: none;
  font-weight: 700;
  font-size: 14px;
  line-height: 19.07px;
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22);
  cursor: pointer;
}
.page-komoditi .btn-action.is-unavailable{
  background: linear-gradient(90deg, #e2e8f0 0%, #cbd5e1 100%);
  color: #475569;
  box-shadow: none;
  cursor: not-allowed;
}
      `}</style>
      <section id="section-header" className="header-section">
        <div className="title-group">
          <h1 className="main-title">Pilih instrumen</h1>
          <p className="subtitle">Pilih komoditi dan latih strategimu.</p>
        </div>
        <div className="search-btn">
          <img src="/images/49_1186.svg" alt="Search" />
        </div>
      </section>
      <section id="section-wallet" className="wallet-section">
        <div className="wallet-card">
          <div className="wallet-info">
            <h2 className="wallet-title">Dompet instrumen</h2>
            <p className="wallet-desc">Digunakan untuk transaksi harian kamu</p>
            <div className="balances">
              <div className="balance-item">
                <div className="balance-label">
                  <span>Saldo tersedia</span>
                  <img src="/images/49_1202.svg" alt="Eye" />
                </div>
                <div className="balance-value text-green">Rp 96.500.000</div>
              </div>
              <div className="balance-divider"></div>
              <div className="balance-item">
                <div className="balance-label">Dipakai di posisi</div>
                <div className="balance-value text-blue">Rp 3.500.000</div>
              </div>
            </div>
            <div className="balances balances-secondary">
              <div className="balance-item">
                <div className="balance-label">Saldo isi ulang</div>
                <div className="balance-value text-yellow">Rp 500.000</div>
              </div>
              <div className="balance-divider"></div>
              <div className="balance-item">
                <div className="balance-label">Posisi saya saat ini</div>
                <div className="balance-value text-mint">2 komoditi</div>
              </div>
            </div>
            <div className="wallet-actions">
              <button className="btn-primary">Isi ulang</button>
              <button className="btn-secondary">Tarik saldo</button>
            </div>
          </div>
          {/* <img src="/images/292ed367f4b4309fec497e543b5103c3428d63d2.png" alt="Wallet Graphic" className="wallet-graphic" /> */}
        </div>
      </section>
      <section id="section-categories" className="categories-section">
        <BannerKoin className="coins-image" />
        <div className="category-pills">
          <div className="pill active">
            <span className="pill-name">Kategori</span>
            <span className="pill-count">0 penawaran</span>
          </div>
        </div>
      </section>
      <section id="section-instruments" className="instruments-section">
        {/* Card 1: Emas */}
        <div className="instrument-card">
          <div className="card-header">
            <div className="icon-box">Ikon</div>
            <div className="name-group">
              <div className="name-row">
                <span className="name">Emas</span>
                <span className="ticker">XAU</span>
              </div>
              <span className="desc">Logam mulia · per gram</span>
            </div>
            <div className="price-group">
              <span className="price">Rp 2.152.400</span>
              <span className="change positive">+1,24%</span>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <img src="/images/49_1257.svg" alt="Chart Emas" />
              <span className="chart-label">Pergerakan 7 hari</span>
            </div>
            <div className="stats-container">
              <div className="stat-row">
                <span className="stat-label">Tertinggi</span>
                <span className="stat-value">Rp 2.178.229</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Terendah</span>
                <span className="stat-value">Rp 2.124.419</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Volume 24J</span>
                <span className="stat-value">18,4 rb lot</span>
              </div>
            </div>
          </div>
          <div className="sentiment-container">
            <div className="sentiment-labels">
              <span>Ketersediaan stok</span>
              <span><span className="text-green">68% terbeli</span> · <span className="text-red">32% tersedia</span></span>
            </div>
            <div className="sentiment-bar">
              <div className="sentiment-fill" style={{ width: '68%' }}></div>
            </div>
          </div>
          <div className="info-box">
            <img src="/images/49_1316.svg" alt="Info" />
            <p>Aset lindung nilai yang harganya dipengaruhi dolar dan suku bunga.</p>
            <img src="/images/49_1321.svg" alt="Arrow" />
          </div>
          <button className="btn-action">Lihat instrumen</button>
        </div>

        {/* Card 2: Perak */}
        <div className="instrument-card">
          <div className="card-header">
            <div className="icon-box">Ikon</div>
            <div className="name-group">
              <div className="name-row">
                <span className="name">Perak</span>
                <span className="ticker">XAG</span>
              </div>
              <span className="desc">Logam mulia · per gram</span>
            </div>
            <div className="price-group">
              <span className="price">Rp 26.850</span>
              <span className="change positive">+0,86%</span>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <img src="/images/49_1344.svg" alt="Chart Perak" />
              <span className="chart-label">Pergerakan 7 hari</span>
            </div>
            <div className="stats-container">
              <div className="stat-row">
                <span className="stat-label">Tertinggi</span>
                <span className="stat-value">Rp 27.172</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Terendah</span>
                <span className="stat-value">Rp 26.501</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Volume 24J</span>
                <span className="stat-value">9,2 rb lot</span>
              </div>
            </div>
          </div>
          <div className="sentiment-container">
            <div className="sentiment-labels">
              <span>Ketersediaan stok</span>
              <span><span className="text-green">61% terbeli</span> · <span className="text-red">39% tersedia</span></span>
            </div>
            <div className="sentiment-bar">
              <div className="sentiment-fill" style={{ width: '61%' }}></div>
            </div>
          </div>
          <div className="info-box">
            <img src="/images/49_1403.svg" alt="Info" />
            <p>Dipakai di perhiasan dan industri, pergerakannya sering ikut emas.</p>
            <img src="/images/49_1408.svg" alt="Arrow" />
          </div>
          <button className="btn-action">Lihat instrumen</button>
        </div>

        {/* Card 3: Platinum */}
        <div className="instrument-card">
          <div className="card-header">
            <div className="icon-box">Ikon</div>
            <div className="name-group">
              <div className="name-row">
                <span className="name">Platinum</span>
                <span className="ticker">XPT</span>
              </div>
              <span className="desc">Logam mulia · per gram</span>
            </div>
            <div className="price-group">
              <span className="price">Rp 512.300</span>
              <span className="change negative">-0,42%</span>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <img src="/images/49_1431.svg" alt="Chart Platinum" />
              <span className="chart-label">Pergerakan 7 hari</span>
            </div>
            <div className="stats-container">
              <div className="stat-row">
                <span className="stat-label">Tertinggi</span>
                <span className="stat-value">Rp 518.448</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Terendah</span>
                <span className="stat-value">Rp 505.640</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Volume 24J</span>
                <span className="stat-value">3,1 rb lot</span>
              </div>
            </div>
          </div>
          <div className="sentiment-container">
            <div className="sentiment-labels">
              <span>Ketersediaan stok</span>
              <span><span className="text-green">44% terbeli</span> · <span className="text-red">56% tersedia</span></span>
            </div>
            <div className="sentiment-bar">
              <div className="sentiment-fill" style={{ width: '44%' }}></div>
            </div>
          </div>
          <div className="info-box">
            <img src="/images/49_1490.svg" alt="Info" />
            <p>Banyak dipakai untuk komponen otomotif dan katalis industri.</p>
            <img src="/images/49_1495.svg" alt="Arrow" />
          </div>
          <button className="btn-action">Lihat instrumen</button>
        </div>
      </section>
      <BottomNav />
    </div>
  );
}
