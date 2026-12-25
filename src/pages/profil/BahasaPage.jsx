export default function BahasaPage() {
  return (
    <div className="page page-bahasa">
      <style>{`
/* ---- global (scoped under .page-bahasa) ---- */
.page-bahasa *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.page-bahasa{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  margin: 0 auto;
  max-width: 412px;
  min-height: 100vh;
  position: relative;
  padding-bottom: 110px;
  -webkit-font-smoothing: antialiased;
}
.page-bahasa img{
  max-width: 100%;
  display: block;
}
/* ---- sections (scoped under .page-bahasa) ---- */

/* CSS for section section:Header */
.page-bahasa .header{
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 16px 0;
    height: 60px;
  }
  .page-bahasa .back-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: #ffffff;
    border: none;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;
  }
  .page-bahasa .back-btn img{
    width: 18px;
    height: 18px;
  }
  .page-bahasa .header-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
  }

/* CSS for section section:Description */
.page-bahasa #section-description{
    padding: 2px 20px 0;
  }
  .page-bahasa .description-text{
    font-size: 12.5px;
    color: #64748b;
    line-height: 18px;
    margin: 0;
  }

/* CSS for section section:LanguageList */
.page-bahasa #section-language-list{
    padding: 14px 20px 0;
  }
  .page-bahasa .language-card{
    background-color: #ffffff;
    border-radius: 18px;
    padding: 6px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-bahasa .language-item{
    display: flex;
    align-items: center;
    padding: 11px 10px;
    border-radius: 13px;
    gap: 12px;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
  .page-bahasa .language-item.selected{
    background-color: #f1f5f9;
  }
  .page-bahasa .flag-icon{
    position: relative;
    width: 38px;
    height: 38px;
    flex-shrink: 0;
  }
  .page-bahasa .flag-layer{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .page-bahasa .language-text{
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 2px;
  }
  .page-bahasa .lang-name{
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-bahasa .lang-native{
    font-size: 11.5px;
    color: #94a3b8;
  }
  .page-bahasa .radio-btn{
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 2px solid #cbd5e1;
    box-sizing: border-box;
    flex-shrink: 0;
  }
  .page-bahasa .radio-btn.selected{
    border: 6px solid #0f172a;
  }

/* CSS for section section:Note */
.page-bahasa #section-note{
    padding: 16px 20px 0;
  }
  .page-bahasa .note-card{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 14px 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-bahasa .note-header{
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .page-bahasa .note-icon{
    width: 14px;
    height: 14px;
  }
  .page-bahasa .note-title{
    font-size: 11px;
    font-weight: 700;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }
  .page-bahasa .note-body{
    font-size: 12px;
    color: #475569;
    line-height: 19px;
    margin: 0;
  }

/* CSS for section section:Footer */
.page-bahasa #section-footer{
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
  }
  .page-bahasa .footer-container{
    background-color: #ffffff;
    padding: 16px 20px 26px;
    box-shadow: 0px -6px 20px 0px rgba(15, 23, 42, 0.06);
  }
  .page-bahasa .save-btn{
    width: 100%;
    height: 52px;
    border-radius: 14px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    border: none;
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
  }
      `}</style>
      <section id="section-header">
        <header className="header">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/89_5579.svg" alt="Back" />
          </button>
          <h1 className="header-title">Bahasa</h1>
        </header>
      </section>
      <section id="section-description">
        <p className="description-text">Pilih bahasa yang dipakai di seluruh aplikasi Lorem.</p>
      </section>
      <section id="section-language-list">
        <div className="language-card">
          {/* Item 1 (Selected) */}
          <div className="language-item selected">
            <div className="flag-icon">
              {/* merged image */}
              <img src="/images/89_5592.svg" alt="" className="flag-layer" />
              <img src="/images/89_5594.svg" alt="" className="flag-layer" />
              <img src="/images/89_5597.svg" alt="" className="flag-layer" />
            </div>
            <div className="language-text">
              <span className="lang-name">Bahasa Indonesia</span>
              <span className="lang-native">Indonesia</span>
            </div>
            <div className="radio-btn selected"></div>
          </div>
          {/* Item 2 */}
          <div className="language-item">
            <div className="flag-icon">
              {/* merged image */}
              <img src="/images/89_5608.svg" alt="" className="flag-layer" />
              <img src="/images/89_5610.svg" alt="" className="flag-layer" />
              <img src="/images/89_5616.svg" alt="" className="flag-layer" />
            </div>
            <div className="language-text">
              <span className="lang-name">English</span>
              <span className="lang-native">Inggris</span>
            </div>
            <div className="radio-btn"></div>
          </div>
          {/* Item 3 */}
          <div className="language-item">
            <div className="flag-icon">
              {/* merged image */}
              <img src="/images/89_5627.svg" alt="" className="flag-layer" />
              <img src="/images/89_5629.svg" alt="" className="flag-layer" />
              <img src="/images/89_5648.svg" alt="" className="flag-layer" />
            </div>
            <div className="language-text">
              <span className="lang-name">Bahasa Melayu</span>
              <span className="lang-native">Melayu</span>
            </div>
            <div className="radio-btn"></div>
          </div>
          {/* Item 4 */}
          <div className="language-item">
            <div className="flag-icon">
              {/* merged image */}
              <img src="/images/89_5659.svg" alt="" className="flag-layer" />
              <img src="/images/89_5661.svg" alt="" className="flag-layer" />
              <img src="/images/89_5664.svg" alt="" className="flag-layer" />
            </div>
            <div className="language-text">
              <span className="lang-name">Tiếng Việt</span>
              <span className="lang-native">Vietnam</span>
            </div>
            <div className="radio-btn"></div>
          </div>
          {/* Item 5 */}
          <div className="language-item">
            <div className="flag-icon">
              {/* merged image */}
              <img src="/images/89_5675.svg" alt="" className="flag-layer" />
              <img src="/images/89_5677.svg" alt="" className="flag-layer" />
              <img src="/images/89_5682.svg" alt="" className="flag-layer" />
            </div>
            <div className="language-text">
              <span className="lang-name">Filipino</span>
              <span className="lang-native">Filipina</span>
            </div>
            <div className="radio-btn"></div>
          </div>
        </div>
      </section>
      <section id="section-note">
        <div className="note-card">
          <div className="note-header">
            <img src="/images/89_5692.svg" alt="Info" className="note-icon" />
            <span className="note-title">Catatan</span>
          </div>
          <p className="note-body">Artikel dan penjelasan Pengajar AI mungkin masih tampil dalam bahasa Indonesia untuk beberapa bahasa.</p>
        </div>
      </section>
      <section id="section-footer">
        <div className="footer-container">
          <button className="save-btn">Simpan</button>
        </div>
      </section>
    </div>
  );
}
