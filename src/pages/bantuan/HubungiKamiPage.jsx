export default function HubungiKamiPage() {
  return (
    <div className="page page-hubungi-kami">
      <style>{`
/* ---- global (scoped under .page-hubungi-kami) ---- */
.page-hubungi-kami *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}

.page-hubungi-kami{
  font-family: 'Noto Sans', sans-serif;
  background-color: #ffffff;
  color: #0f172a;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.page-hubungi-kami .app-container{
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
  min-height: 100vh;
  overflow-x: hidden;
}

.page-hubungi-kami img{
  max-width: 100%;
  display: block;
}

.page-hubungi-kami a{
  text-decoration: none;
  color: inherit;
}

.page-hubungi-kami button, .page-hubungi-kami input, .page-hubungi-kami select, .page-hubungi-kami textarea{
  font-family: inherit;
}
/* ---- sections (scoped under .page-hubungi-kami) ---- */

/* CSS for section section:Breadcrumb */
.page-hubungi-kami .breadcrumb-nav{
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 16px 20px 0;
    font-size: 14px;
  }
  .page-hubungi-kami .breadcrumb-link{
    color: #94a3b8;
  font-size: 12px;
  line-height: 16.34px;
  font-weight: 400;
}
  .page-hubungi-kami .breadcrumb-separator{
    width: 12px;
    height: 12px;
  }
  .page-hubungi-kami .breadcrumb-current{
    color: #94a3b8;
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}

/* CSS for section section:Hero */
.page-hubungi-kami .hero-content{
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 20px 0;
  }
  .page-hubungi-kami .hero-kicker{
    color: #94a3b8;
    font-size: 12px;
    font-weight: 700;
  line-height: 16.34px;
  letter-spacing: 0.6px;
}
  .page-hubungi-kami .hero-title{
    font-size: 26px;
    font-weight: 700;
    color: #0f172a;
    line-height: 34px;
  }
  .page-hubungi-kami .hero-subtitle{
    color: #64748b;
    font-size: 14px;
  line-height: 22px;
  font-weight: 400;
}

/* CSS for section section:ContactMethods */
.page-hubungi-kami .methods-wrapper{
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px 20px 0;
  }
  .page-hubungi-kami .methods-grid{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .page-hubungi-kami .method-card{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-hubungi-kami .method-icon{
    width: 38px;
    height: 34px;
    object-fit: contain;
  }
  .page-hubungi-kami .method-info{
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-hubungi-kami .method-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
  line-height: 17.71px;
}
  .page-hubungi-kami .method-desc{
    font-size: 11px;
    color: #64748b;
  line-height: 14.98px;
  font-weight: 400;
}
  .page-hubungi-kami .operating-hours{
    background-color: #ffffff;
    border-radius: 14px;
    padding: 14px 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-hubungi-kami .hours-row{
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
  }
  .page-hubungi-kami .hours-day{
    color: #64748b;
  font-size: 12px;
  line-height: 16.34px;
  font-weight: 400;
}
  .page-hubungi-kami .hours-time{
    color: #0f172a;
    font-weight: 600;
  font-size: 12px;
  line-height: 16.34px;
}

/* CSS for section section:ContactForm */
.page-hubungi-kami .form-wrapper{
    padding: 28px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .page-hubungi-kami .form-title{
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 4px;
  line-height: 20.43px;
}
  .page-hubungi-kami .contact-form{
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-hubungi-kami .form-group{
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .page-hubungi-kami .form-label{
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
  line-height: 16.34px;
}
  .page-hubungi-kami .form-input{
    width: 100%;
    height: 48px;
    background-color: #eef2f7;
    border: none;
    border-radius: 12px;
    padding: 0 14px;
    font-size: 14px;
    line-height: 19.07px;
    color: #0f172a;
  }
  .page-hubungi-kami .form-input::placeholder{
    color: #94a3b8;
  }
  .page-hubungi-kami .form-input:focus{
    outline: 1px solid #94a3b8;
  }
  .page-hubungi-kami .select-wrapper{
    position: relative;
  }
  .page-hubungi-kami .form-select{
    appearance: none;
    font-weight: 400;
    color: #94a3b8;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2.5 4.5L6 8L9.5 4.5' stroke='%2394A3B8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
  }
  .page-hubungi-kami .form-select:not(:invalid){
    color: #0f172a;
  }
  .page-hubungi-kami .textarea-wrapper{
    position: relative;
  }
  .page-hubungi-kami .form-textarea{
    width: 100%;
    height: 120px;
    background-color: #eef2f7;
    border: none;
    border-radius: 12px;
    padding: 14px;
    font-size: 14px;
    line-height: 21px;
    color: #0f172a;
    resize: none;
  }
  .page-hubungi-kami .form-textarea::placeholder{
    color: #94a3b8;
  }
  .page-hubungi-kami .form-textarea:focus{
    outline: 1px solid #94a3b8;
  }
  .page-hubungi-kami .char-count{
    position: absolute;
    bottom: 14px;
    right: 14px;
    font-size: 11px;
    color: #94a3b8;
  line-height: 21px;
  font-weight: 400;
}
  .page-hubungi-kami .form-input.has-error,
  .page-hubungi-kami .form-select.has-error,
  .page-hubungi-kami .form-textarea.has-error{
    box-shadow: inset 0 0 0 1px #dc2626;
  }
  .page-hubungi-kami .field-error{
    display: none;
    font-size: 11px;
    line-height: 1.4;
    color: #dc2626;
  }
  .page-hubungi-kami .field-error.show{
    display: block;
  }
  .page-hubungi-kami .submit-btn{
    margin-top: 8px;
    width: 100%;
    height: 48px;
    background: linear-gradient(180deg, #5f6e85 0%, #182134 100%);
    color: #ffffff;
    border: none;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  line-height: 19.07px;
}

/* CSS for section section:OfficeLocation */
.page-hubungi-kami .location-card-wrapper{
    padding: 0 46px 28px;
    display: flex;
    justify-content: center;
  }
  .page-hubungi-kami .location-card{
    width: 320px;
    background-color: #ffffff;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
  }
  .page-hubungi-kami .location-map{
    width: 100%;
    height: 147px;
    object-fit: cover;
  }
  .page-hubungi-kami .location-info{
    padding: 17px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .page-hubungi-kami .location-title{
    font-size: 15px;
    font-weight: 700;
    line-height: 20.43px;
    color: #0f172a;
  }
  .page-hubungi-kami .location-address{
    font-size: 12px;
    color: #64748b;
    line-height: 19px;
  font-weight: 400;
}
  .page-hubungi-kami .contact-icon{
    width: 14px;
    height: 14px;
    margin-top: 3px;
  }
  .page-hubungi-kami .contact-text{
    font-size: 12px;
    color: #64748b;
    line-height: 18px;
  }
  .page-hubungi-kami .link-item{
    font-size: 12px;
    color: #64748b;
  line-height: 26px;
}
  
/* ---- multi-section fix (.app-container per section) ---- */
.page-hubungi-kami > section .app-container{ min-height: 0; }
/* ---- Footer ---- */
.page-hubungi-kami .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 985px;
}
.page-hubungi-kami .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-hubungi-kami .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-hubungi-kami .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-hubungi-kami .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-hubungi-kami .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-hubungi-kami .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-hubungi-kami .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-hubungi-kami .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-hubungi-kami .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-hubungi-kami .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-hubungi-kami .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-hubungi-kami .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-hubungi-kami .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-hubungi-kami .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-hubungi-kami .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-hubungi-kami .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-hubungi-kami .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-hubungi-kami .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-hubungi-kami .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-hubungi-kami .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-hubungi-kami .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="breadcrumb">
        <div className="app-container">
          <nav className="breadcrumb-nav">
            <a href="#" className="breadcrumb-link">Beranda</a>
            <img src="/images/11_24233.svg" alt="separator" className="breadcrumb-separator" />
            <span className="breadcrumb-current">Hubungi Kami</span>
          </nav>
        </div>
      </section>
      <section id="hero">
        <div className="app-container">
          <div className="hero-content">
            <span className="hero-kicker">Hubungi Kami</span>
            <h1 className="hero-title">Kami siap membantu</h1>
            <p className="hero-subtitle">Pilih cara yang paling nyaman untuk menghubungi tim kami.</p>
          </div>
        </div>
      </section>
      <section id="contact-methods">
        <div className="app-container">
          <div className="methods-wrapper">
            <div className="methods-grid">
              <div className="method-card">
                <img src="/images/31868b9e1834ecfc91206f45d1d19f4e8c955b22.png" alt="Live chat" className="method-icon" />
                <div className="method-info">
                  <h3 className="method-title">Live chat</h3>
                  <p className="method-desc">Balasan dalam 5 menit</p>
                </div>
              </div>
              <div className="method-card">
                <img src="/images/d53a3662104e272ccb650a12c9297ceb0606fde3.png" alt="Email" className="method-icon" />
                <div className="method-info">
                  <h3 className="method-title">Email</h3>
                  <p className="method-desc">cs@sentrakomoditas.com</p>
                </div>
              </div>
              <div className="method-card">
                <img src="/images/d8bb703e303ac8005dd624eb6651d232df274e56.png" alt="Telepon" className="method-icon" />
                <div className="method-info">
                  <h3 className="method-title">Telepon</h3>
                  <p className="method-desc">021 2903 5132</p>
                </div>
              </div>
              <div className="method-card">
                <img src="/images/8d5fafb71f4efdcba31ad7a415025f1362d33f48.png" alt="Pusat Bantuan" className="method-icon" />
                <div className="method-info">
                  <h3 className="method-title">Pusat Bantuan</h3>
                  <p className="method-desc">Cari jawaban sendiri</p>
                </div>
              </div>
            </div>
      
            <div className="operating-hours">
              <div className="hours-row">
                <span className="hours-day">Senin – Jumat</span>
                <span className="hours-time">08.00 – 21.00 WIB</span>
              </div>
              <div className="hours-row">
                <span className="hours-day">Sabtu – Minggu</span>
                <span className="hours-time">09.00 – 21.00 WIB</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="contact-form">
        <div className="app-container">
          <div className="form-wrapper">
            <h2 className="form-title">Kirim pesan</h2>
            <form className="contact-form" noValidate>
              <div className="form-group">
                <label className="form-label">Nama lengkap *</label>
                <input type="text" className="form-input" name="name" placeholder="Nama kamu" required />
                <p className="field-error" data-error-for="name"></p>
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input type="email" className="form-input" name="email" placeholder="Masukkan email aktif" required />
                <p className="field-error" data-error-for="email"></p>
              </div>
              <div className="form-group">
                <label className="form-label">Topik *</label>
                <div className="select-wrapper">
                  <select className="form-input form-select" name="topic" required>
                    <option value="" disabled selected>Pilih topik</option>
                    <option value="1">Pertanyaan Umum</option>
                    <option value="2">Dukungan Teknis</option>
                    <option value="3">Kemitraan</option>
                  </select>
                </div>
                <p className="field-error" data-error-for="topic"></p>
              </div>
              <div className="form-group">
                <label className="form-label">Pesan *</label>
                <div className="textarea-wrapper">
                  <textarea className="form-textarea" name="message" placeholder="Tulis pesanmu di sini" required></textarea>
                  <span className="char-count">0/1000</span>
                </div>
                <p className="field-error" data-error-for="message"></p>
              </div>
              <button type="submit" className="submit-btn">Kirim Pesan</button>
            </form>
          </div>
        </div>
      </section>
      <section id="office-location">
        <div className="app-container">
          <div className="location-card-wrapper">
            <div className="location-card">
              <img src="/images/936a6a2104d93c48dc1886070b9a9cdcbde5a263.png" alt="Map" className="location-map" />
              <div className="location-info">
                <h3 className="location-title">Kantor Lorem</h3>
                <p className="location-address">Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</p>
              </div>
            </div>
          </div>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5188.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5195.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5200.svg" alt="Email" />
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
