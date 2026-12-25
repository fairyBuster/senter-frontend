export default function DetailTemanLengkapPage() {
  return (
    <div className="page page-detail-teman-lengkap">
      <style>{`
/* ---- global (scoped under .page-detail-teman-lengkap) ---- */
.page-detail-teman-lengkap{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
}

.page-detail-teman-lengkap section{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.page-detail-teman-lengkap *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-detail-teman-lengkap) ---- */

/* CSS for section section:Background */
.page-detail-teman-lengkap #section-background{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  z-index: 0;
  overflow: hidden;
  background-color: #f5f9ff;
}
.page-detail-teman-lengkap .bg-blur{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.page-detail-teman-lengkap .bg-blur-1{ 
  top: 30px; 
  left: -90px; 
  width: 260px; 
  height: 260px; 
  background-color: #4a90f5; 
  opacity: 0.35; 
}
.page-detail-teman-lengkap .bg-blur-2{ 
  top: 120px; 
  left: 261px; 
  width: 240px; 
  height: 240px; 
  background-color: #a2c7fa; 
  opacity: 0.6; 
}
.page-detail-teman-lengkap .bg-blur-3{ 
  top: 520px; 
  left: -70px; 
  width: 240px; 
  height: 240px; 
  background-color: #a498ff; 
  opacity: 0.35; 
}
.page-detail-teman-lengkap .bg-blur-4{ 
  top: 820px; 
  left: 231px; 
  width: 260px; 
  height: 260px; 
  background-color: #396cff; 
  opacity: 0.22; 
}

/* CSS for section section:Header */
.page-detail-teman-lengkap #section-header{
  padding-top: 10px;
}
.page-detail-teman-lengkap .header{
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  /* Extra right padding keeps the info button clear of the refresh button. */
  padding: 0 60px 0 16px;
}
.page-detail-teman-lengkap .header-left{
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-detail-teman-lengkap .icon-btn{
  width: 36px;
  height: 36px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
}
.page-detail-teman-lengkap .header-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

/* CSS for section section:Levels */
.page-detail-teman-lengkap #section-levels{
  padding: 6px 25px 0;
}
.page-detail-teman-lengkap .levels-card{
  background-color: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 18px;
  padding: 6px;
  display: flex;
  flex-direction: column;
}
.page-detail-teman-lengkap .level-row{
  display: flex;
  align-items: center;
  padding: 9px 10px;
  border-radius: 13px;
  gap: 10px;
}
.page-detail-teman-lengkap .level-row.active{
  background-color: #f1f5f9;
}
.page-detail-teman-lengkap .level-icon{
  width: 54px;
  height: 36px;
  object-fit: contain;
}
.page-detail-teman-lengkap .level-info{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-detail-teman-lengkap .level-title{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
}
.page-detail-teman-lengkap .level-subtitle{
  font-size: 11px;
  color: #94a3b8;
}
.page-detail-teman-lengkap .level-count{
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  color: #0f172a;
}

/* CSS for section section:Filters */
.page-detail-teman-lengkap #section-filters{
  padding: 16px 20px 8px;
}
.page-detail-teman-lengkap .filters-container{
  display: flex;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.page-detail-teman-lengkap .filters-container::-webkit-scrollbar{
  display: none;
}
.page-detail-teman-lengkap .filter-pill{
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 5px 0 11px;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  white-space: nowrap;
  cursor: pointer;
}
.page-detail-teman-lengkap .filter-pill.active{
  background-color: #0f172a;
}
.page-detail-teman-lengkap .filter-text{
  font-size: 12px;
  font-weight: 700;
  color: #475569;
}
.page-detail-teman-lengkap .filter-pill.active .filter-text{
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
}
.page-detail-teman-lengkap .filter-badge{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 24px;
  padding: 0 6px;
  border-radius: 8px;
  background-color: #f1f5f9;
  font-size: 11px;
  font-weight: 700;
  line-height: 14.98px;
  color: #475569;
}
.page-detail-teman-lengkap .filter-pill.active .filter-badge{
  background-color: rgba(255, 255, 255, 0.15);
  color: #ffffff;
}

/* CSS for section section:UserList */
.page-detail-teman-lengkap #section-user-list{
  padding: 8px 25px 24px;
}
.page-detail-teman-lengkap .user-list-card{
  background-color: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 18px;
  padding: 6px 14px 0;
  display: flex;
  flex-direction: column;
}
.page-detail-teman-lengkap .user-item{
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 13px 0;
  border-bottom: 1px solid rgba(241, 245, 249, 0.8);
}
.page-detail-teman-lengkap .user-item:last-child{
  border-bottom: none;
}
.page-detail-teman-lengkap #section-user-list .user-list-card > .sntr-empty{
  padding: 22px 8px 28px;
  font-size: 12.5px;
  font-weight: 600;
  color: #64748b;
  opacity: 1;
}
.page-detail-teman-lengkap .user-row-1, .page-detail-teman-lengkap .user-row-2{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.page-detail-teman-lengkap .user-name{
  font-size: 13.5px;
  font-weight: 700;
  line-height: 18.39px;
  color: #0f172a;
}
.page-detail-teman-lengkap .user-amount{
  font-size: 13.5px;
  font-weight: 700;
  color: #16a34a;
}
.page-detail-teman-lengkap .user-amount.empty{
  color: #94a3b8;
  font-weight: 700;
  font-size: 13.5px;
}
.page-detail-teman-lengkap .user-phone, .page-detail-teman-lengkap .user-date, .page-detail-teman-lengkap .user-qty{
  font-size: 11.5px;
  font-weight: 400;
  line-height: 15.66px;
  color: #94a3b8;
}
.page-detail-teman-lengkap .user-phone{
  white-space: nowrap;
}
.page-detail-teman-lengkap .user-date{
  text-align: right;
}
.page-detail-teman-lengkap .user-meta{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
}
.page-detail-teman-lengkap .user-status{
  display: flex;
  align-items: center;
  gap: 4px;
}
.page-detail-teman-lengkap .user-qty{
  text-align: right;
  white-space: nowrap;
}
.page-detail-teman-lengkap .status-bar{
  width: 34px;
  height: 5px;
  border-radius: 3px;
}
.page-detail-teman-lengkap .status-bar.dark{
  background-color: #0f172a;
}
.page-detail-teman-lengkap .status-bar.light{
  background-color: #e2e8f0;
}
.page-detail-teman-lengkap .status-text{
  font-size: 10.5px;
  color: #64748b;
  margin-left: 2px;
  font-weight: 600;
}
      `}</style>
      <section id="section-background">
        <div className="bg-blur bg-blur-1"></div>
        <div className="bg-blur bg-blur-2"></div>
        <div className="bg-blur bg-blur-3"></div>
        <div className="bg-blur bg-blur-4"></div>
      </section>
      <section id="section-header">
        <header className="header">
          <div className="header-left">
            <button className="icon-btn">
              <img src="/images/143_10372.svg" alt="Back" />
            </button>
            <h1 className="header-title">Teman diundang</h1>
          </div>
          <button className="icon-btn">
            <img src="/images/143_10377.svg" alt="Info" />
          </button>
        </header>
      </section>
      <section id="section-levels">
        <div className="levels-card">
          <div className="level-row active">
            <img src="/images/e99c3a02bdc9314c4b6266606f6e3a10817327f8.png" alt="Level 1" className="level-icon" />
            <div className="level-info">
              <div className="level-title">Level 1</div>
              <div className="level-subtitle">Undangan langsung</div>
            </div>
            <div className="level-count">48</div>
          </div>
          <div className="level-row">
            <img src="/images/b23bb29dfb8317c253762bedd0b4e4062fbc62e9.png" alt="Level 2" className="level-icon" />
            <div className="level-info">
              <div className="level-title">Level 2</div>
              <div className="level-subtitle">Dari teman level 1</div>
            </div>
            <div className="level-count">126</div>
          </div>
          <div className="level-row">
            <img src="/images/abf6a604889caf9e69f4a3763db55511c1ca6b8d.png" alt="Level 3" className="level-icon" />
            <div className="level-info">
              <div className="level-title">Level 3</div>
              <div className="level-subtitle">Dari teman level 2</div>
            </div>
            <div className="level-count">310</div>
          </div>
        </div>
      </section>
      <section id="section-filters">
        <div className="filters-container">
          <div className="filter-pill active">
            <span className="filter-text">Aktif</span>
            <span className="filter-badge">31</span>
          </div>
          <div className="filter-pill">
            <span className="filter-text">Belum transaksi</span>
            <span className="filter-badge">17</span>
          </div>
        </div>
      </section>
      <section id="section-user-list">
        <div className="user-list-card">
          {/* Item 1 */}
          <div className="user-item">
            <div className="user-row-1">
              <div className="user-name">Us****01</div>
              <div className="user-amount">Rp 4.250.000</div>
            </div>
            <div className="user-row-2">
              <div className="user-phone">0812 **** 4471</div>
              <div className="user-date">Tanggal registrasi: 13 Des 2026, 14:05</div>
            </div>
            <div className="user-meta">
              <div className="user-status">
                <div className="status-bar dark"></div>
                <div className="status-bar dark"></div>
                <div className="status-text">Sudah aktif</div>
              </div>
              <div className="user-qty">Kuantitas isi: 3x</div>
            </div>
          </div>
          {/* Item 2 */}
          <div className="user-item">
            <div className="user-row-1">
              <div className="user-name">Ra****na</div>
              <div className="user-amount empty">Rp 0</div>
            </div>
            <div className="user-row-2">
              <div className="user-phone">0857 **** 1290</div>
              <div className="user-date">Tanggal registrasi: 13 Des 2026, 09:41</div>
            </div>
            <div className="user-meta">
              <div className="user-status">
                <div className="status-bar dark"></div>
                <div className="status-bar light"></div>
                <div className="status-text">Belum transaksi</div>
              </div>
              <div className="user-qty">Kuantitas isi: 0x</div>
            </div>
          </div>
          {/* Item 3 */}
          <div className="user-item">
            <div className="user-row-1">
              <div className="user-name">Di****89</div>
              <div className="user-amount empty">Rp 0</div>
            </div>
            <div className="user-row-2">
              <div className="user-phone">0813 **** 7752</div>
              <div className="user-date">Tanggal registrasi: 12 Des 2026, 21:17</div>
            </div>
            <div className="user-meta">
              <div className="user-status">
                <div className="status-bar light"></div>
                <div className="status-bar light"></div>
                <div className="status-text">Belum verifikasi</div>
              </div>
              <div className="user-qty">Kuantitas isi: 0x</div>
            </div>
          </div>
          {/* Item 4 */}
          <div className="user-item">
            <div className="user-row-1">
              <div className="user-name">Ke****ya</div>
              <div className="user-amount">Rp 12.800.000</div>
            </div>
            <div className="user-row-2">
              <div className="user-phone">0821 **** 3308</div>
              <div className="user-date">Tanggal registrasi: 12 Des 2026, 08:02</div>
            </div>
            <div className="user-meta">
              <div className="user-status">
                <div className="status-bar dark"></div>
                <div className="status-bar dark"></div>
                <div className="status-text">Sudah aktif</div>
              </div>
              <div className="user-qty">Kuantitas isi: 5x</div>
            </div>
          </div>
          {/* Item 5 */}
          <div className="user-item">
            <div className="user-row-1">
              <div className="user-name">An****ri</div>
              <div className="user-amount">Rp 950.000</div>
            </div>
            <div className="user-row-2">
              <div className="user-phone">0878 **** 6015</div>
              <div className="user-date">Tanggal registrasi: 11 Des 2026, 19:30</div>
            </div>
            <div className="user-meta">
              <div className="user-status">
                <div className="status-bar dark"></div>
                <div className="status-bar dark"></div>
                <div className="status-text">Sudah aktif</div>
              </div>
              <div className="user-qty">Kuantitas isi: 2x</div>
            </div>
          </div>
          {/* Item 6 */}
          <div className="user-item">
            <div className="user-row-1">
              <div className="user-name">Fa****zz</div>
              <div className="user-amount empty">Rp 0</div>
            </div>
            <div className="user-row-2">
              <div className="user-phone">0812 **** 9924</div>
              <div className="user-date">Tanggal registrasi: 10 Des 2026, 11:12</div>
            </div>
            <div className="user-meta">
              <div className="user-status">
                <div className="status-bar dark"></div>
                <div className="status-bar light"></div>
                <div className="status-text">Belum transaksi</div>
              </div>
              <div className="user-qty">Kuantitas isi: 0x</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
