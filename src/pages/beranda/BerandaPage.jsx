import BottomNav from '../../components/BottomNav.jsx';

export default function BerandaPage() {
  return (
    <div className="page page-beranda">
      <style>{`
/* ---- global (scoped under .page-beranda) ---- */
.page-beranda{
  --bg-main: #f5f7fa;
  --text-dark: #0f172a;
  --text-gray: #64748b;
  --text-light-gray: #94a3b8;
  --primary-blue: #2563eb;
  --green: #4ade80;
  --yellow: #fbbf24;
  --white: #ffffff;
  --card-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
}

.page-beranda{
  font-family: 'Noto Sans', sans-serif;
  background-color: #e2e8f0;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-beranda .app-container{
  max-width: 412px;
  width: 100%;
  background-color: var(--bg-main);
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  padding-bottom: 80px; /* Space for bottom nav */
  box-shadow: 0 0 20px rgba(0,0,0,0.1);
}

.page-beranda *{
  box-sizing: border-box;
  font-size: 13px;
}

.page-beranda h1, .page-beranda h2, .page-beranda h3, .page-beranda h4, .page-beranda h5, .page-beranda h6, .page-beranda p{
  margin: 0;
}

.page-beranda button{
  font-family: 'Noto Sans', sans-serif;
  border: none;
  cursor: pointer;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
}
.page-beranda button:focus,
.page-beranda button:focus-visible,
.page-beranda button:active{
  outline: none;
}

.page-beranda a{
  text-decoration: none;
  color: inherit;
}
/* ---- sections (scoped under .page-beranda) ---- */

/* CSS for section section:Header */
.page-beranda #section-header .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
}
.page-beranda .site-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* Extra right padding keeps the action icons clear of the refresh button. */
  padding: 16px 60px 20px 20px;
}
.page-beranda .profile-info{
  display: flex;
  align-items: center;
  gap: 10px;
}
.page-beranda .avatar{
  width: 35px;
  height: 35px;
  border-radius: 50%;
  object-fit: cover;
}
.page-beranda .user-details{
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.page-beranda .username{
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  color: var(--text-dark);
}
.page-beranda .greeting{
  font-size: 12px;
  font-weight: 400;
  line-height: 16.34px;
  color: var(--text-gray);
}
.page-beranda .header-actions{
  display: flex;
  align-items: center;
  gap: 2px;
}
.page-beranda .action-icon{
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}
.page-beranda .action-icon img{
  width: 22px;
  height: auto;
}
.page-beranda .notification .badge{
  position: absolute;
  top: 4px;
  right: 4px;
  background-color: var(--primary-blue);
  color: var(--white);
  font-size: 10px;
  font-weight: 600;
  width: 16px;
  height: 16px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* CSS for section section:Search */
.page-beranda #section-search .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
}
.page-beranda .search-wrapper{
  padding: 0 20px;
  margin-bottom: 30px;
}
.page-beranda .search-bar{
  display: flex;
  align-items: center;
  background-color: var(--white);
  height: 44px;
  border-radius: 12px;
  padding: 0 14px;
  box-shadow: var(--card-shadow);
  gap: 10px;
}
.page-beranda .search-icon, .page-beranda .scan-icon{
  width: 18px;
  height: 18px;
}
.page-beranda .search-input{
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  font-weight: 400;
  line-height: 19.07px;
  color: var(--text-gray);
  font-family: 'Noto Sans', sans-serif;
}
.page-beranda .search-input::placeholder{
  color: var(--text-gray);
}

/* CSS for section section:Balance */
.page-beranda #section-balance .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
  z-index: 10;
}
.page-beranda .balance-container{
  position: relative;
  margin: 0 20px;
  z-index: 2;
}
.page-beranda .bg-blob{
  position: absolute;
  border-radius: 50%;
  z-index: -1;
}
.page-beranda .blob-1{
  top: -30px; left: -30px;
  width: 170px; height: 170px;
  background-color: #294e47;
  filter: blur(56px);
}
.page-beranda .blob-2{
  top: 0px; right: -20px;
  width: 160px; height: 160px;
  background-color: #000000;
  filter: blur(56px);
}
.page-beranda .blob-3{
  bottom: -20px; left: 60px;
  width: 180px; height: 140px;
  background-color: #0ea5e9;
  filter: blur(56px);
  opacity: 0.8;
}

.page-beranda .balance-content{
  display: flex;
  flex-direction: column;
}

.page-beranda .balance-row{
  background-color: rgba(15, 23, 42, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(4px);
  border-radius: 20px;
  /* 16px under the next row stays hidden, so content sits in the visible 44px strip */
  padding: 14px 18px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  box-shadow: 0px 10px 28px 0px rgba(15, 23, 42, 0.25);
  margin-bottom: -16px; /* Create the stacked effect */
  position: relative;
}
.page-beranda .balance-row:nth-child(1){ z-index: 1; }
.page-beranda .balance-row:nth-child(2){ z-index: 2; }
.page-beranda .balance-row:nth-child(3){ z-index: 3; }
.page-beranda .balance-row:nth-child(4){ z-index: 4; }

.page-beranda .row-label{
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}
.page-beranda .row-value{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.71px;
}
.page-beranda .text-yellow{ color: var(--yellow); }
.page-beranda .text-green{ color: var(--green); }
.page-beranda .text-white{ color: var(--white); }

.page-beranda .main-balance-card{
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.82) 0%, rgba(30, 41, 99, 0.78) 100%);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(4px);
  border-radius: 22px;
  padding: 18px 18px 14px;
  box-shadow: inset 0px 1px 0px 1px rgba(255, 255, 255, 0.12), 0px 18px 44px 0px rgba(15, 23, 42, 0.4);
  position: relative;
  z-index: 5;
  margin-top: 0;
  -webkit-user-select: none;
  user-select: none;
}

.page-beranda .main-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.page-beranda .main-label{
  color: rgba(255, 255, 255, 0.75);
  font-size: 12px;
  font-weight: 400;
  line-height: 16.34px;
}
.page-beranda .history-link{
  color: var(--white);
  font-size: 11px;
  font-weight: 700;
  line-height: 14.98px;
  letter-spacing: 2px;
}

.page-beranda .main-amount-wrapper{
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}
.page-beranda .main-amount{
  color: var(--white);
  font-size: 30px;
  font-weight: 700;
  line-height: 36px;
  letter-spacing: 0;
}
.page-beranda .hide-balance-btn{
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  width: 32px;
  height: 32px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-beranda .hide-balance-btn img{
  width: 16px;
  height: 16px;
}

.page-beranda .main-subtitle{
  margin-bottom: 20px;
  line-height: 16.34px;
}
.page-beranda .main-subtitle .text-green{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}

.page-beranda.balance-hidden .balance-row .row-value,
.page-beranda.balance-hidden .main-amount,
.page-beranda.balance-hidden .main-subtitle span,
.page-beranda .balance-container.balance-hidden .balance-row .row-value,
.page-beranda .balance-container.balance-hidden .main-amount,
.page-beranda .balance-container.balance-hidden .main-subtitle span{
  filter: blur(9px);
  transition: filter 0.2s;
}

.page-beranda .main-actions{
  display: flex;
  gap: 8px;
}
.page-beranda .btn-primary{
  flex: 1;
  background: linear-gradient(180deg, #58687e 0%, #172033 100%);
  color: var(--white);
  height: 40px;
  border-radius: 11px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
}
.page-beranda .btn-secondary{
  flex: 1;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: var(--white);
  height: 40px;
  border-radius: 11px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
}

/* CSS for section section:Decorative */
.page-beranda #section-decorative .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
}
.page-beranda .decorative-wrapper{
  margin-top: 31px;
  margin-bottom: 31px;
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  pointer-events: none;
}
.page-beranda .ribbon-img{
  width: 100%;
  max-width: 412px;
  height: auto;
  object-fit: cover;
}

/* CSS for section section:Onboarding */
.page-beranda #section-onboarding .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
  z-index: 3;
}
.page-beranda .onboarding-card{
  background-color: var(--white);
  border-radius: 18px;
  padding: 16px;
  margin: 0 20px 8px 20px;
  box-shadow: var(--card-shadow);
  position: relative;
  z-index: 3;
}
.page-beranda .progress-header{
  margin-bottom: 6px;
}
.page-beranda .progress-text{
  color: var(--text-gray);
  font-size: 13px;
  font-weight: 400;
  line-height: 17.71px;
}
.page-beranda .progress-bars{
  display: flex;
  gap: 6px;
  margin-bottom: 16px;
}
.page-beranda .bar{
  height: 4px;
  flex: 1;
  border-radius: 4px;
}
.page-beranda .bar.active{
  background-color: var(--primary-blue);
}
.page-beranda .bar.inactive{
  background-color: #e2e8f0;
}
.page-beranda .onboarding-title{
  color: var(--text-dark);
  font-size: 18px;
  font-weight: 700;
  line-height: 25px;
  margin-bottom: 16px;
}
.page-beranda .btn-dark-gradient{
  width: 100%;
  height: 49px;
  background: linear-gradient(180deg, #5f6f85 0%, #121b2e 100%);
  color: var(--white);
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  line-height: 19.07px;
  margin-bottom: 16px;
}
.page-beranda .article-snippet{
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-beranda .snippet-icon{
  width: 43px;
  height: 38px;
  object-fit: contain;
}
.page-beranda .snippet-text{
  flex: 1;
  color: #1e293b;
  font-size: 13px;
  font-weight: 600;
  line-height: 19px;
}
.page-beranda .btn-light-small{
  background-color: #e2e8f0;
  color: var(--text-dark);
  height: 32px;
  padding: 0 14px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
}

/* CSS for section section:Challenge */
.page-beranda #section-challenge .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
}
.page-beranda .challenge-card{
  background-color: var(--white);
  border-radius: 18px;
  padding: 12px 16px;
  margin: 0 20px 20px 20px;
  box-shadow: var(--card-shadow);
}
.page-beranda .challenge-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.page-beranda .challenge-title{
  color: var(--text-gray);
  font-size: 13px;
  font-weight: 400;
  line-height: 17.71px;
}
.page-beranda .close-icon{
  width: 16px;
  height: 16px;
  cursor: pointer;
}
.page-beranda .challenge-body{
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.page-beranda .rocket-icon{
  width: 28px;
  height: auto;
}
.page-beranda .challenge-desc{
  flex: 1;
  color: #1e293b;
  font-size: 13px;
  font-weight: 600;
  line-height: 19px;
}
.page-beranda .pagination-dots{
  display: flex;
  justify-content: center;
  gap: 4px;
}
.page-beranda .dot{
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: #cbd5e1;
}
.page-beranda .dot.active{
  width: 12px;
  background-color: var(--text-dark);
}

/* CSS for section section:Widgets */
.page-beranda #section-widgets .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
}
.page-beranda .widgets-container{
  display: flex;
  gap: 10px;
  padding: 0 20px;
  margin-bottom: 32px;
}
.page-beranda .widget-card{
  background-color: var(--white);
  border-radius: 18px;
  padding: 14px;
  flex: 1;
  box-shadow: var(--card-shadow);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  min-height: 190px;
}
.page-beranda .widget-header{
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.page-beranda .kamus-header{
  justify-content: space-between;
}
.page-beranda .widget-icon{
  width: 22px;
  height: 22px;
}
.page-beranda .widget-title{
  color: var(--text-gray);
  font-size: 13px;
  font-weight: 400;
  line-height: 17.71px;
}
.page-beranda .arrow-icon{
  width: 16px;
  height: 16px;
}
.page-beranda .widget-price{
  color: #0f172a;
  font-size: 17px;
  font-weight: 700;
  line-height: 23.15px;
  margin-bottom: 4px;
}
.page-beranda .widget-change{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}
.page-beranda .widget-change.text-green{
  color: #34d399;
}
.page-beranda .oil-widget .widget-icon,
.page-beranda .oil-widget .widget-title,
.page-beranda .oil-widget .widget-price,
.page-beranda .oil-widget .widget-change{
  transition: opacity 0.22s ease;
}
.page-beranda .oil-widget.is-swapping .widget-icon,
.page-beranda .oil-widget.is-swapping .widget-title,
.page-beranda .oil-widget.is-swapping .widget-price,
.page-beranda .oil-widget.is-swapping .widget-change{
  opacity: 0;
}
.page-beranda .widget-chart{
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: auto;
}
.page-beranda .kamus-desc{
  color: #1e293b;
  font-size: 13px;
  font-weight: 400;
  line-height: 19px;
  margin-bottom: auto;
}
.page-beranda .kamus-actions{
  display: flex;
  gap: 12px;
  margin-top: 16px;
}
.page-beranda .action-btn{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.page-beranda .action-btn img{
  width: 32px;
  height: auto;
}
.page-beranda .action-btn span{
  color: var(--text-gray);
  font-size: 10px;
  font-weight: 400;
  line-height: 13.62px;
}

/* CSS for section section:Tabs */
.page-beranda #section-tabs .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 0;
  box-shadow: none;
}
.page-beranda .tabs-wrapper{
  display: flex;
  gap: 20px;
  padding: 0 20px;
  border-bottom: 1px solid #e8edf3;
  margin-bottom: 16px;
  overflow-x: auto;
  scrollbar-width: none; /* Firefox */
}
.page-beranda .tabs-wrapper::-webkit-scrollbar{
  display: none; /* Chrome, Safari */
}
.page-beranda .tab{
  color: var(--text-light-gray);
  font-size: 13px;
  font-weight: 600;
  line-height: 17.71px;
  padding-bottom: 12px;
  position: relative;
  white-space: nowrap;
  cursor: pointer;
}
.page-beranda .tab.active{
  color: var(--text-dark);
  font-weight: 600;
}
.page-beranda .tab-indicator{
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--primary-blue);
  border-radius: 2px;
}

/* CSS for section section:Articles */
.page-beranda #section-articles .app-container{
  background: transparent;
  min-height: auto;
  padding-bottom: 80px; /* Ensure space for bottom nav */
  box-shadow: none;
}
.page-beranda .articles-list{
  padding: 0 20px;
  display: flex;
  flex-direction: column;
}
.page-beranda .article-item{
  display: flex;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid #e5e9f0;
  cursor: pointer;
}
.page-beranda .article-item:last-child{
  border-bottom: none;
}
.page-beranda .article-image{
  display: block;
  width: 96px;
  height: 72px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: 10px;
  background: linear-gradient(135deg, #e8eef7 0%, #dbe6f3 100%);
}
.page-beranda .article-content{
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.page-beranda .article-category{
  color: var(--primary-blue);
  font-size: 11px;
  font-weight: 700;
  line-height: 14.98px;
}
.page-beranda .article-title{
  color: var(--text-dark);
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
}
.page-beranda .article-meta{
  color: var(--text-light-gray);
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  margin-top: 4px;
}

/* ---- stack fix (multi-section flex-row body) ---- */
.page-beranda{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-beranda > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-beranda > section .app-container{ min-height: 0; }
      `}</style>
      <section id="section-header">
        <div className="app-container">
          <header className="site-header">
            <div className="profile-info">
              <img src="/images/c1719bdc92ad96730d0479e6e3550de60721c58c.png" alt="Profile Avatar" className="avatar" />
              <div className="user-details">
                <div className="username">@loremipsum</div>
                <div className="greeting">Selamat datang kembali</div>
              </div>
            </div>
            <div className="header-actions">
              <div className="action-icon">
                <img src="/images/3e69dff1231250dd43476e8ce2479241fc1eabd8.png" alt="Clock" />
              </div>
              <div className="action-icon">
                <img src="/images/694f91a0a511f7de0589855c9fd65b9b374a2966.png" alt="Bell" />
              </div>
              <div className="action-icon notification">
                <img src="/images/b3900a08b1525a0e75191c1659f7d38cdb413584.png" alt="Alert" />
                <span className="badge">3</span>
              </div>
            </div>
          </header>
        </div>
      </section>
      <section id="section-search">
        <div className="app-container">
          <div className="search-wrapper">
            <div className="search-bar">
              <img src="/images/20_266.svg" alt="Search" className="search-icon" />
              <input type="text" placeholder="Komoditas sedang ramai dipelajari" className="search-input" />
              <img src="/images/20_272.svg" alt="Scan" className="scan-icon" />
            </div>
          </div>
        </div>
      </section>
      <section id="section-balance">
        <div className="app-container">
          <div className="balance-container">
            {/* Background Blur Blobs */}
            <div className="bg-blob blob-1"></div>
            <div className="bg-blob blob-2"></div>
            <div className="bg-blob blob-3"></div>
      
            {/* Balance Rows */}
            <div className="balance-content">
              <div className="balance-row">
                <span className="row-label">Isi ulang</span>
                <span className="row-value text-yellow">+Rp 500.000</span>
              </div>
              <div className="balance-row">
                <span className="row-label">Margin open</span>
                <span className="row-value text-green">+Rp 1.250.000</span>
              </div>
              <div className="balance-row">
                <span className="row-label">Dipakai posisi</span>
                <span className="row-value text-white">Rp 3.500.000</span>
              </div>
              <div className="balance-row">
                <span className="row-label">Tersedia</span>
                <span className="row-value text-white">Rp 96.500.000</span>
              </div>
        
              {/* Main Balance Card */}
              <div className="main-balance-card">
                <div className="main-header">
                  <span className="main-label">Total keseluruhan</span>
                  <a href="#" className="history-link">Lihat riwayat transaksi</a>
                </div>
                <div className="main-amount-wrapper">
                  <h2 className="main-amount">Rp 100.000.000</h2>
                  <button className="hide-balance-btn">
                    <img src="/images/20_308.svg" alt="Hide" />
                  </button>
                </div>
                <div className="main-subtitle">
                  <span className="text-green">+Rp 1.250.000 (1,25%) hari ini</span>
                </div>
                <div className="main-actions">
                  <button className="btn-primary">Isi ulang</button>
                  <button className="btn-secondary">Tarik saldo</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-decorative">
        <div className="app-container">
          <div className="decorative-wrapper">
            <div className="spiral" aria-hidden="true"></div>
          </div>
        </div>
      </section>
      <section id="section-onboarding">
        <div className="app-container">
          <div className="onboarding-card">
            <div className="progress-header">
              <span className="progress-text">Mulai dari sini!</span>
            </div>
            <div className="progress-bars">
              <div className="bar active"></div>
              <div className="bar active"></div>
              <div className="bar inactive"></div>
            </div>
            <h3 className="onboarding-title">Coba beli aset komoditas, saham dan stable coin pertamamu sekarang</h3>
            <button className="btn-dark-gradient">Lihat persediaan komoditas</button>
            <div className="article-snippet">
              <img src="/images/e122966364639f905e98b1c375af63093a6d8e33.png" alt="Article Icon" className="snippet-icon" />
              <p className="snippet-text">Istilah dasar trading:<br />panduan untuk pemula</p>
              <button className="btn-light-small">Baca</button>
            </div>
          </div>
        </div>
      </section>
      <section id="section-challenge">
        <div className="app-container">
          <div className="challenge-card">
            <div className="challenge-header">
              <span className="challenge-title">Tantangan harian</span>
              <img src="/images/20_353.svg" alt="Close" className="close-icon" />
            </div>
            <div className="challenge-body">
              <img src="/images/716f5143ab16c379243fd1ea0926f7071bfaac11.png" alt="Rocket" className="rocket-icon" />
              <p className="challenge-desc">Selesaikan 3 latihan hari ini<br />dan dapatkan lencana<br />Pemula Rajin</p>
              <button className="btn-light-small">Mulai</button>
            </div>
           
          </div>
        </div>
      </section>
      <section id="section-widgets">
        <div className="app-container">
          <div className="widgets-container">
            {/* Oil Widget */}
            <div className="widget-card oil-widget">
              <div className="widget-header">
                <img src="/images/02e301af1f1502824912a164bb7cd8d9502c7a2a.png" alt="Oil" className="widget-icon" />
                <span className="widget-title">Oil</span>
              </div>
              <div className="widget-price-info">
                <h4 className="widget-price">Rp 1.320.500</h4>
                <span className="widget-change text-green">▲ 0,42%</span>
              </div>
              <img src="/images/20_378.svg" alt="Chart" className="widget-chart" />
            </div>
      
            {/* Kamus Widget */}
            <div className="widget-card kamus-widget">
              <div className="widget-header kamus-header">
                <span className="widget-title">Kamus singkat</span>
                <img src="/images/20_385.svg" alt="Arrow Right" className="arrow-icon" />
              </div>
              <p className="kamus-desc">Lihat istilah yang belum pernah terpikirkan.</p>
              <div className="kamus-actions">
                <div className="action-btn">
                  <img src="/images/e3c6586fdf5054a3f81b62745a1c60a8bbd08bb5.png" alt="AI" />
                  <span>Tanya AI</span>
                </div>
                <div className="action-btn">
                  <img src="/images/4a2c32708fc8f07520c2d04fa0143387e709a39b.png" alt="Kamus" />
                  <span>Kamus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-tabs">
        <div className="app-container">
          <div className="tabs-wrapper">
            <div className="tab active">
              <span>Semua</span>
              <div className="tab-indicator"></div>
            </div>
            <div className="tab">Edukasi</div>
            <div className="tab">Analisis</div>
            <div className="tab">Tips</div>
            <div className="tab">Lorem</div>
          </div>
        </div>
      </section>
      <section id="section-articles">
        <div className="app-container">
          <div className="articles-list">
            <article className="article-item">
              <img className="article-image" alt="" />
              <div className="article-content">
                <span className="article-category">Analisis</span>
                <h4 className="article-title">Memahami siklus harga minyak dan dampaknya ke pasar komoditi</h4>
                <span className="article-meta">8 menit baca</span>
              </div>
            </article>
            <article className="article-item">
              <img className="article-image" alt="" />
              <div className="article-content">
                <span className="article-category">Edukasi</span>
                <h4 className="article-title">Apa itu perdagangan berjangka komoditi? Panduan untuk pemula</h4>
                <span className="article-meta">5 menit baca</span>
              </div>
            </article>
            <article className="article-item">
              <img className="article-image" alt="" />
              <div className="article-content">
                <span className="article-category">Analisis</span>
                <h4 className="article-title">Faktor-faktor yang memengaruhi pergerakan harga emas</h4>
                <span className="article-meta">7 menit baca</span>
              </div>
            </article>
          </div>
        </div>
      </section>
      <BottomNav />
    </div>
  );
}
