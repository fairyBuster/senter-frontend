export default function DetailTemanPage() {
  return (
    <div className="page page-detail-teman">
      <style>{`
/* ---- global (scoped under .page-detail-teman) ---- */
.page-detail-teman{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.page-detail-teman .mobile-container{
  width: 100%;
  max-width: 412px;
  position: relative;
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-detail-teman) ---- */

/* CSS for section section:Background */
.page-detail-teman .bg-section{
  height: 0;
  z-index: 0;
}
.page-detail-teman .blur-wrapper{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 1000px;
  background-color: #f5f9ff;
  overflow: hidden;
  z-index: -1;
}
.page-detail-teman .bg-blur{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.page-detail-teman .blur-1{
  width: 260px;
  height: 260px;
  top: 30px;
  left: -90px;
  background-color: #4a90f5;
  opacity: 0.35;
}
.page-detail-teman .blur-2{
  width: 240px;
  height: 240px;
  top: 120px;
  right: -67px;
  background-color: #a2c7fa;
  opacity: 0.6;
}
.page-detail-teman .blur-3{
  width: 240px;
  height: 240px;
  top: 520px;
  left: -70px;
  background-color: #a498ff;
  opacity: 0.35;
}
.page-detail-teman .blur-4{
  width: 260px;
  height: 260px;
  top: 820px;
  right: -79px;
  background-color: #396cff;
  opacity: 0.22;
}

/* CSS for section section:Header */
.page-detail-teman #section-header{
  z-index: 1;
}
.page-detail-teman .header{
  width: 100%;
  height: 60px;
  /* Extra right padding keeps the info button clear of the refresh button. */
  padding: 0 60px 0 16px;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-detail-teman .header-left{
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-detail-teman .icon-btn{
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
  padding: 0;
}
.page-detail-teman .header-title{
  color: #0f172a;
  font-size: 16px;
  font-weight: 700;
  margin: 0;
}

/* CSS for section section:Levels */
.page-detail-teman #section-levels{
  z-index: 1;
}
.page-detail-teman .levels-wrapper{
  padding: 6px 25px 0;
  box-sizing: border-box;
}
.page-detail-teman .levels-card{
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  padding: 6px;
  display: flex;
  flex-direction: column;
}
.page-detail-teman .level-row{
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 13px;
}
.page-detail-teman .level-row.active{
  background-color: #f1f5f9;
}
.page-detail-teman .level-icon{
  width: 54px;
  height: 36px;
  object-fit: contain;
}
.page-detail-teman .level-info{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-detail-teman .level-title{
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
}
.page-detail-teman .level-subtitle{
  color: #94a3b8;
  font-size: 11px;
}
.page-detail-teman .level-count{
  color: #0f172a;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
}

/* CSS for section section:Invite */
.page-detail-teman #section-invite{
  z-index: 1;
  padding-bottom: 40px;
}
.page-detail-teman .invite-wrapper{
  padding: 17px 46px 0;
  box-sizing: border-box;
}
.page-detail-teman .invite-card{
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  padding: 23px 18px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-detail-teman .invite-img{
  width: 156px;
  height: 133px;
  object-fit: contain;
}
.page-detail-teman .invite-text-container{
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.page-detail-teman .invite-title{
  color: #0f172a;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  margin: 0;
  text-align: center;
}
.page-detail-teman .invite-desc{
  color: #64748b;
  font-size: 12.5px;
  font-weight: 400;
  text-align: center;
  margin: 0;
  line-height: 19px;
}
.page-detail-teman .referral-box{
  width: 100%;
  height: 44px;
  background-color: #f1f5f9;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 14px;
  box-sizing: border-box;
  margin-top: 16px;
}
.page-detail-teman .referral-code{
  color: #0f172a;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  letter-spacing: 1px;
}
.page-detail-teman .copy-btn{
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-detail-teman .invite-btn{
  width: 100%;
  height: 52px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  border-radius: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border: none;
  margin-top: 12px;
  cursor: pointer;
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
}
.page-detail-teman .invite-btn span{
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
}
      `}</style>
      <section id="section-background" className="mobile-container bg-section">
        <div className="blur-wrapper">
          <div className="bg-blur blur-1"></div>
          <div className="bg-blur blur-2"></div>
          <div className="bg-blur blur-3"></div>
          <div className="bg-blur blur-4"></div>
        </div>
      </section>
      <section id="section-header" className="mobile-container">
        <header className="header">
          <div className="header-left">
            <button className="icon-btn">
              <img src="/images/143_10712.svg" alt="Back" />
            </button>
            <h1 className="header-title">Teman diundang</h1>
          </div>
          <button className="icon-btn">
            <img src="/images/143_10717.svg" alt="Info" />
          </button>
        </header>
      </section>
      <section id="section-levels" className="mobile-container">
        <div className="levels-wrapper">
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
        </div>
      </section>
      <section id="section-invite" className="mobile-container">
        <div className="invite-wrapper">
          <div className="invite-card">
            <img src="/images/c1d55804d7bc038432d6a280fb76c3e25047080c.png" alt="Illustration" className="invite-img" />
      
            <div className="invite-text-container">
              <h2 className="invite-title">Belum ada teman yang diundang</h2>
              <p className="invite-desc">Bagikan kode undangan kamu. Teman yang mendaftar memakai kode kamu akan muncul di sini.</p>
            </div>
      
            <div className="referral-box">
              <span className="referral-code">LOREM26</span>
              <button className="copy-btn">
                <img src="/images/143_10875.svg" alt="Copy" />
              </button>
            </div>
      
            <button className="invite-btn">
              <img src="/images/143_10879.svg" alt="Share" />
              <span>Undang Teman</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
