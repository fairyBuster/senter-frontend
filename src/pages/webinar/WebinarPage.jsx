export default function WebinarPage() {
  return (
    <div className="page page-webinar">
      <style>{`
/* ---- global (scoped under .page-webinar) ---- */
.page-webinar{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e5e5e5;
}
.page-webinar *{
  box-sizing: border-box;
  font-weight: 400;
  font-size: 12px;
  line-height: 16.34px;
}
.page-webinar h1, .page-webinar h2, .page-webinar h3, .page-webinar h4, .page-webinar h5, .page-webinar h6, .page-webinar p{
  margin: 0;
}
.page-webinar a{
  text-decoration: none;
  color: inherit;
}
/* ---- sections (scoped under .page-webinar) ---- */

/* CSS for section section:Hero */
.page-webinar #section-hero{
    max-width: 412px;
    margin: 0 auto;
    background-color: #f5f7fa;
    padding: 16px 20px 0;
  }
  .page-webinar #section-hero .breadcrumb{
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #94a3b8;
    margin-bottom: 32px;
  }
  .page-webinar #section-hero .breadcrumb-link{
    font-weight: 400;
    line-height: 16.34px;
  }
  .page-webinar #section-hero .breadcrumb-current{
    font-weight: 600;
    line-height: 16.34px;
  }
  .page-webinar #section-hero .breadcrumb-icon{
    width: 12px;
    height: 12px;
  }
  .page-webinar #section-hero .hero-subtitle{
    color: #94a3b8;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 8px;
  font-weight: 700;
  line-height: 16.34px;
}
  .page-webinar #section-hero .hero-title{
    font-size: 26px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 12px;
  line-height: 34px;
}
  .page-webinar #section-hero .hero-desc{
    font-size: 14px;
    color: #64748b;
    line-height: 22px;
  font-weight: 400;
}

/* CSS for section section:Schedule */
.page-webinar #section-schedule{
    max-width: 412px;
    margin: 0 auto;
    background-color: #f5f7fa;
    padding: 24px 20px 40px;
  }
  .page-webinar #section-schedule .month-header{
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }
  .page-webinar #section-schedule .month-title{
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    color: #0f172a;
  }
  .page-webinar #section-schedule .month-divider{
    flex-grow: 1;
    height: 1px;
    background-color: #e5e9f0;
  }
  .page-webinar #section-schedule .card-list{
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .page-webinar #section-schedule .schedule-card{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 14px;
    display: flex;
    align-items: center;
    gap: 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  }
  .page-webinar #section-schedule .card-date{
    background-color: rgba(37, 99, 235, 0.12);
    border-radius: 12px;
    width: 52px;
    height: 58px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: #2563eb;
    flex-shrink: 0;
  }
  .page-webinar #section-schedule .date-day{
    font-size: 18px;
    font-weight: 700;
    line-height: 22px;
  }
  .page-webinar #section-schedule .date-month{
    font-size: 10px;
    font-weight: 700;
  line-height: 13.62px;
}
  .page-webinar #section-schedule .card-info{
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .page-webinar #section-schedule .card-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    line-height: 19px;
  }
  .page-webinar #section-schedule .card-meta{
    font-size: 11px;
    color: #64748b;
  font-weight: 400;
  line-height: 14.98px;
}
  .page-webinar #section-schedule .card-btn{
    background-color: rgba(37, 99, 235, 0.14);
    color: #2563eb;
    border: none;
    border-radius: 9px;
    padding: 8px 16px;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
    height: 32px;
  line-height: 14.98px;
}
/* ---- Footer ---- */
.page-webinar .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-webinar .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-webinar .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-webinar .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-webinar .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-webinar .contact-item span{
  line-height: 18px;
}
.page-webinar .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-webinar .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-webinar .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-webinar .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-webinar .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-webinar .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-webinar .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-webinar .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-webinar .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-webinar .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-webinar .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-webinar .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-webinar .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-webinar .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-webinar .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-webinar .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-webinar .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-hero">
        <div className="hero-container">
          <div className="breadcrumb">
            <a href="#" className="breadcrumb-link">Beranda</a>
            <img src="/images/12_26024.svg" alt=">" className="breadcrumb-icon" />
            <span className="breadcrumb-current">Webinar</span>
          </div>
          <div className="hero-content">
            <div className="hero-subtitle">Webinar</div>
            <h1 className="hero-title">Jadwal webinar</h1>
            <p className="hero-desc">Ikuti webinar gratis dan tanya langsung soal materi yang sedang kamu pelajari.</p>
          </div>
        </div>
      </section>
      <section id="section-schedule">
        <div className="schedule-container">
          <div className="month-header">
            <h2 className="month-title">Februari 2027</h2>
            <div className="month-divider"></div>
          </div>
          <div className="card-list">
            <div className="schedule-card">
              <div className="card-date">
                <span className="date-day">06</span>
                <span className="date-month">FEB</span>
              </div>
              <div className="card-info">
                <h3 className="card-title">Kenalan dengan pasar komoditi</h3>
                <p className="card-meta">Sab · 19.00 WIB · Zoom</p>
              </div>
              <button className="card-btn">Daftar</button>
            </div>
            <div className="schedule-card">
              <div className="card-date">
                <span className="date-day">13</span>
                <span className="date-month">FEB</span>
              </div>
              <div className="card-info">
                <h3 className="card-title">Membaca candlestick untuk pemula</h3>
                <p className="card-meta">Sab · 19.00 WIB · Zoom</p>
              </div>
              <button className="card-btn">Daftar</button>
            </div>
            <div className="schedule-card">
              <div className="card-date">
                <span className="date-day">20</span>
                <span className="date-month">FEB</span>
              </div>
              <div className="card-info">
                <h3 className="card-title">Dasar analisis harga emas</h3>
                <p className="card-meta">Sab · 19.00 WIB · Zoom</p>
              </div>
              <button className="card-btn">Daftar</button>
            </div>
            <div className="schedule-card">
              <div className="card-date">
                <span className="date-day">27</span>
                <span className="date-month">FEB</span>
              </div>
              <div className="card-info">
                <h3 className="card-title">Mengatur risiko saat berlatih di akun demo</h3>
                <p className="card-meta">Sab · 19.00 WIB · Zoom</p>
              </div>
              <button className="card-btn">Daftar</button>
            </div>
          </div>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_4832.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4839.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4844.svg" alt="Email" />
            <span>cs@sentrakomoditas.com</span>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-link-col">
            <h4>Perusahaan</h4>
            <a href="#">Tentang Kami</a>
            <a href="#">Tim Pengajar</a>
            <a href="#section-hero">Karier</a>
            <a href="#">Berita</a>
          </div>
          <div className="footer-link-col">
            <h4>Belajar</h4>
            <a href="#">Materi Edukasi</a>
            <a href="#">Akun Demo</a>
            <a href="#">Webinar</a>
            <a href="#">Kamus Istilah</a>
          </div>
          <div className="footer-link-col">
            <h4>Bantuan</h4>
            <a href="#">Pusat Bantuan</a>
            <a href="#">FAQ</a>
            <a href="#">Hubungi Kami</a>
            <a href="#">Laporkan Masalah</a>
          </div>
          <div className="footer-link-col">
            <h4>Legal</h4>
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat & Ketentuan</a>
            <a href="#">Disclaimer</a>
            <a href="#">Kebijakan Konten</a>
          </div>
        </div>

        <div className="footer-supported">
          <h4>Didukung oleh</h4>
          <div className="supported-logos">
            <div className="supported-logo ojk" role="img" aria-label="OJK"></div>
            <div className="supported-logo bappebti" role="img" aria-label="BAPPEBTI"></div>
          </div>
        </div>

        <div className="footer-disclaimer">
          <p>Disclaimer: Commodity trading involves the risk of financial loss. All information provided on the Sentra Komoditas platform is for informational purposes only and does not constitute investment advice or recommendations. Users are solely responsible for their trading decisions.</p>
        </div>

        <div className="footer-bottom">
          <div className="bottom-links">
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat &amp; Ketentuan</a>
            <a href="#">Kebijakan Cookie</a>
            <a href="#">Peta Situs</a>
          </div>
          <p className="copyright">© 2026 PT Sentra Komoditas Indonesia. Hak cipta dilindungi.</p>
        </div>
      </section>
    </div>
  );
}
