export default function KontakBantuanPage() {
  return (
    <div className="page page-kontak-bantuan">
      <style>{`
/* ---- global (scoped under .page-kontak-bantuan) ---- */
.page-kontak-bantuan{
  margin: 0;
  font-family: 'Noto Sans', sans-serif;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

.page-kontak-bantuan .app-section{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
  box-sizing: border-box;
}

.page-kontak-bantuan .card{
  background-color: #ffffff;
  border-radius: 16px;
  margin: 0 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.page-kontak-bantuan .section-title{
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  margin: 22px 16px 10px 16px;
}

.page-kontak-bantuan .list-item{
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid #eef2f7;
  text-decoration: none;
  color: inherit;
  transition: background-color 0.2s ease;
}

.page-kontak-bantuan .list-item:active{
  background-color: #f8fafc;
}

.page-kontak-bantuan .list-item:last-child{
  border-bottom: none;
}

.page-kontak-bantuan .icon-wrapper{
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.page-kontak-bantuan .item-text{
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.page-kontak-bantuan .item-title{
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.page-kontak-bantuan .item-subtitle{
  font-size: 12px;
  color: #64748b;
  margin: 0;
}

.page-kontak-bantuan .arrow-right{
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}
/* ---- sections (scoped under .page-kontak-bantuan) ---- */

/* CSS for section section:Header */
.page-kontak-bantuan .site-header{
    display: flex;
    align-items: center;
    height: 60px;
    padding: 0 16px;
    background-color: #ffffff;
    border-bottom: 1px solid #e5e9f0;
    box-sizing: border-box;
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .page-kontak-bantuan .back-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: #f1f5f9;
    border: none;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 12px;
    cursor: pointer;
    padding: 0;
    transition: background-color 0.2s ease;
  }
  .page-kontak-bantuan .back-btn:active{
    background-color: #e2e8f0;
  }
  .page-kontak-bantuan .page-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
  }

/* CSS for section section:Hero */
.page-kontak-bantuan #section-hero{
    height: 200px;
    z-index: 1;
  }
  .page-kontak-bantuan .hero-container{
    position: absolute;
    top: -8px;
    left: 0;
    width: 100%;
    height: 274px;
    /* paints the page bg behind the transparent parts of the PNG and below the
       200px hero section (the container overflows to page y 326) */
    background-color: #f5f7fa;
  }
  .page-kontak-bantuan .hero-bg-img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

/* CSS for section section:Contact */
.page-kontak-bantuan #section-contact{
    z-index: 2;
    padding-top: 5px;
    /* The contact card overlaps the hero illustration. Keep the first 66px
       (hero-container ends at page y 326, this section starts at y 260)
       transparent so the illustration stays visible in the 16px side gutters
       behind the card, then paint the section background below it. */
    background: linear-gradient(180deg, rgba(245, 247, 250, 0) 0px, rgba(245, 247, 250, 0) 66px, #f5f7fa 66px);
  }

/* CSS for section section:Hours */
.page-kontak-bantuan .hours-card{
    padding: 12px 14px;
  }
  .page-kontak-bantuan .hours-row{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 5px 0;
  }
  .page-kontak-bantuan .hours-day{
    font-size: 12px;
    color: #64748b;
  }
  .page-kontak-bantuan .hours-time{
    font-size: 12px;
    font-weight: 600;
    color: #0f172a;
  }

/* CSS for section section:Others */
.page-kontak-bantuan #section-others{
    padding-bottom: 32px;
  }
      `}</style>
      <section id="section-header" className="app-section">
        <header className="site-header">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/20_1145.svg" alt="" />
          </button>
          <h1 className="page-title">Hubungi Kami</h1>
        </header>
      </section>
      <section id="section-hero" className="app-section">
        <div className="hero-container">
          <img src="/images/13bed2bb19b25991d493ce6ed74a9fd52ddf68df.png" alt="Customer Service Illustration" className="hero-bg-img" />
        </div>
      </section>
      <section id="section-contact" className="app-section">
        <div className="card">
          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1170.svg" style={{ position: 'absolute', top: '2.75px', left: '2.75px', width: '16.5px', height: '16.5px' }} alt="" />
                <img src="/images/20_1172.svg" style={{ position: 'absolute', top: '2.75px', left: '2.75px', width: '16.5px', height: '16.5px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">CS online</h3>
              <p className="item-subtitle">Balasan rata-rata 2 menit</p>
            </div>
            <img src="/images/20_1181.svg" className="arrow-right" alt="" />
          </a>
    
          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1186.svg" style={{ position: 'absolute', top: '2.75px', left: '1.83px', width: '18.33px', height: '15.58px' }} alt="" />
                <img src="/images/20_1189.svg" style={{ position: 'absolute', top: '2.75px', left: '1.83px', width: '18.33px', height: '15.58px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">CS Telegram</h3>
              <p className="item-subtitle">@layanansentrakomoditas</p>
            </div>
            <img src="/images/20_1199.svg" className="arrow-right" alt="" />
          </a>

          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1204.svg" style={{ position: 'absolute', top: '1.83px', left: '1.92px', width: '18.25px', height: '18.25px' }} alt="" />
                <img src="/images/20_1206.svg" style={{ position: 'absolute', top: '1.83px', left: '1.92px', width: '18.25px', height: '18.25px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">Telepon</h3>
              <p className="item-subtitle">021 2903 5132</p>
            </div>
            <img src="/images/20_1215.svg" className="arrow-right" alt="" />
          </a>

          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1220.svg" style={{ position: 'absolute', top: '3.67px', left: '1.83px', width: '18.33px', height: '14.67px' }} alt="" />
                <img src="/images/20_1223.svg" style={{ position: 'absolute', top: '3.67px', left: '1.83px', width: '18.33px', height: '14.67px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">Email</h3>
              <p className="item-subtitle">cs@sentrakomoditas.com</p>
            </div>
            <img src="/images/20_1233.svg" className="arrow-right" alt="" />
          </a>
        </div>
      </section>
      <section id="section-channels" className="app-section">
        <h2 className="section-title">Ikuti saluran kami</h2>
        <div className="card">
          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1242.svg" style={{ position: 'absolute', top: '2.75px', left: '1.83px', width: '18.33px', height: '15.58px' }} alt="" />
                <img src="/images/20_1245.svg" style={{ position: 'absolute', top: '2.75px', left: '1.83px', width: '18.33px', height: '15.58px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">Saluran Telegram</h3>
              <p className="item-subtitle">@sentrakomoditasnews</p>
            </div>
            <img src="/images/20_1255.svg" className="arrow-right" alt="" />
          </a>
    
          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1260.svg" style={{ position: 'absolute', top: '2.54px', left: '2.75px', width: '16.90px', height: '16.71px' }} alt="" />
                <img src="/images/20_1263.svg" style={{ position: 'absolute', top: '2.54px', left: '2.75px', width: '16.90px', height: '16.71px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">Saluran WhatsApp</h3>
              <p className="item-subtitle">Kabar terbaru langsung di WhatsApp</p>
            </div>
            <img src="/images/20_1273.svg" className="arrow-right" alt="" />
          </a>
        </div>
      </section>
      <section id="section-hours" className="app-section">
        <h2 className="section-title">Jam operasional</h2>
        <div className="card hours-card">
          <div className="hours-row">
            <span className="hours-day">Senin – Jumat</span>
            <span className="hours-time">08.00 – 21.00 WIB</span>
          </div>
          <div className="hours-row">
            <span className="hours-day">Sabtu – Minggu</span>
            <span className="hours-time">09.00 – 21.00 WIB</span>
          </div>
        </div>
      </section>
      <section id="section-others" className="app-section">
        <h2 className="section-title">Lainnya</h2>
        <div className="card">
          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1296.svg" style={{ position: 'absolute', top: '1.83px', left: '1.83px', width: '18.33px', height: '18.33px' }} alt="" />
                <img src="/images/20_1299.svg" style={{ position: 'absolute', top: '1.83px', left: '1.83px', width: '18.33px', height: '18.33px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">Pusat bantuan</h3>
              <p className="item-subtitle">Cari jawaban sendiri</p>
            </div>
            <img src="/images/20_1309.svg" className="arrow-right" alt="" />
          </a>
    
          <a href="#" className="list-item">
            <div className="icon-wrapper">
              {/* merged image */}
              <div style={{ position: 'relative', width: '22px', height: '22px' }}>
                <img src="/images/20_1314.svg" style={{ position: 'absolute', top: '1.83px', left: '3.67px', width: '14.67px', height: '18.33px' }} alt="" />
                <img src="/images/20_1316.svg" style={{ position: 'absolute', top: '1.83px', left: '3.67px', width: '14.67px', height: '18.33px' }} alt="" />
              </div>
            </div>
            <div className="item-text">
              <h3 className="item-title">Laporkan masalah</h3>
              <p className="item-subtitle">Kirim laporan error atau bug</p>
            </div>
            <img src="/images/20_1325.svg" className="arrow-right" alt="" />
          </a>
        </div>
      </section>
    </div>
  );
}
