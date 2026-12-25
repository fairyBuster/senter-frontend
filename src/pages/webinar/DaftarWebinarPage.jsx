import { useEffect, useRef, useState } from 'react';

const COUNTRIES = [
  { code: '+62', name: 'Indonesia' },
  { code: '+65', name: 'Singapura' },
  { code: '+60', name: 'Malaysia' },
  { code: '+63', name: 'Filipina' },
  { code: '+84', name: 'Vietnam' },
];

function CountryFlag({ code }) {
  if (code === '+65') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="15" fill="#ffffff" />
        <rect width="22" height="7.5" fill="#ed2939" />
        <circle cx="5" cy="3.75" r="2.4" fill="#ffffff" />
        <circle cx="6" cy="3.75" r="1.9" fill="#ed2939" />
      </svg>
    );
  }
  if (code === '+60') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="15" fill="#ffffff" />
        <rect y="0" width="22" height="2.14" fill="#cc1f2d" />
        <rect y="4.29" width="22" height="2.14" fill="#cc1f2d" />
        <rect y="8.57" width="22" height="2.14" fill="#cc1f2d" />
        <rect y="12.86" width="22" height="2.14" fill="#cc1f2d" />
        <rect width="11" height="8" fill="#1c3f95" />
        <circle cx="4.6" cy="4" r="2" fill="#ffd100" />
        <circle cx="5.4" cy="4" r="1.6" fill="#1c3f95" />
      </svg>
    );
  }
  if (code === '+63') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="7.5" fill="#0038a8" />
        <rect y="7.5" width="22" height="7.5" fill="#ce1126" />
        <polygon points="0,0 8.5,7.5 0,15" fill="#ffffff" />
        <circle cx="2.6" cy="7.5" r="1.2" fill="#fcd116" />
      </svg>
    );
  }
  if (code === '+84') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="15" fill="#da251d" />
        <polygon
          points="11,3.5 12.09,6.4 15.19,6.54 12.76,8.47 13.59,11.46 11,9.75 8.41,11.46 9.24,8.47 6.81,6.54 9.91,6.4"
          fill="#ffff00"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
      <rect width="22" height="7.5" fill="#e11d2e" />
      <rect y="7.5" width="22" height="7.5" fill="#ffffff" />
    </svg>
  );
}

export default function DaftarWebinarPage() {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const countryPickerRef = useRef(null);

  useEffect(() => {
    if (!countryOpen) return undefined;
    const handlePointerDown = (e) => {
      if (countryPickerRef.current && !countryPickerRef.current.contains(e.target)) {
        setCountryOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setCountryOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [countryOpen]);

  return (
    <div className="page page-daftar-webinar">
      <style>{`
/* ---- global (scoped under .page-daftar-webinar) ---- */
.page-daftar-webinar{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e5e5e5;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.page-daftar-webinar section{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  box-sizing: border-box;
}

.page-daftar-webinar *{
  box-sizing: border-box;
}

.page-daftar-webinar a{
  text-decoration: none;
  color: inherit;
}

.page-daftar-webinar p, .page-daftar-webinar h1, .page-daftar-webinar h2, .page-daftar-webinar h3, .page-daftar-webinar h4, .page-daftar-webinar h5, .page-daftar-webinar h6{
  margin: 0;
}
/* ---- sections (scoped under .page-daftar-webinar) ---- */

/* CSS for section section:Header */
.page-daftar-webinar #section-header{
  background-color: #f5f7fa;
}
.page-daftar-webinar .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 16px 20px 0;
}
.page-daftar-webinar .breadcrumb-link, .page-daftar-webinar .breadcrumb-current{
  font-size: 12px;
  color: #94a3b8;
  text-decoration: none;
  font-weight: 400;
}
.page-daftar-webinar .breadcrumb-current{
  font-weight: 600;
}
.page-daftar-webinar .breadcrumb-icon{
  width: 12px;
  height: 12px;
}

/* CSS for section section:Hero */
.page-daftar-webinar #section-hero{
  background-color: #f5f7fa;
}
.page-daftar-webinar .hero-content{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 20px;
}
.page-daftar-webinar .hero-title{
  font-size: 26px;
  font-weight: 700;
  line-height: 34px;
  color: #0f172a;
}
.page-daftar-webinar .hero-title .text-light{
  color: #94a3b8;
  font-weight: 700;
}
.page-daftar-webinar .hero-subtitle{
  font-size: 14px;
  color: #64748b;
  line-height: 22px;
}

/* CSS for section section:WebinarCard */
.page-daftar-webinar #section-webinar-card{
  background-color: #f5f7fa;
}
.page-daftar-webinar .webinar-card-wrapper{
  padding: 0 20px;
}
.page-daftar-webinar .webinar-card{
  background-color: #ffffff;
  border-radius: 16px;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
}
.page-daftar-webinar .date-badge{
  background-color: rgba(37, 99, 235, 0.12);
  border-radius: 12px;
  width: 52px;
  height: 58px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
.page-daftar-webinar .date-day{
  color: #2563eb;
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
}
.page-daftar-webinar .date-month{
  color: #2563eb;
  font-size: 10px;
  font-weight: 700;
  margin-top: 2px;
}
.page-daftar-webinar .webinar-info{
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-daftar-webinar .webinar-title{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  line-height: 19px;
}
.page-daftar-webinar .webinar-meta{
  font-size: 11px;
  color: #64748b;
}

/* CSS for section section:RegistrationForm */
.page-daftar-webinar #section-registration-form{
  background-color: #f5f7fa;
}
.page-daftar-webinar .registration-form{
  padding: 40px 20px 44px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-daftar-webinar .form-group{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-daftar-webinar .form-row{
  display: flex;
  gap: 10px;
}
.page-daftar-webinar .country-code-group{
  width: 108px;
  flex-shrink: 0;
}
.page-daftar-webinar .phone-group{
  flex-grow: 1;
}
.page-daftar-webinar .form-label{
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
}
.page-daftar-webinar .required{
  color: #2563eb;
}
.page-daftar-webinar .input-wrapper{
  background-color: #eef2f7;
  border-radius: 12px;
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 14px;
}
.page-daftar-webinar .form-input{
  border: none;
  background: transparent;
  width: 100%;
  font-size: 14px;
  color: #0f172a;
  outline: none;
  font-family: inherit;
}
.page-daftar-webinar .form-input::placeholder{
  color: #94a3b8;
}
.page-daftar-webinar .input-wrapper.has-error{
  box-shadow: inset 0 0 0 1px #dc2626;
}
.page-daftar-webinar .field-error{
  display: none;
  font-size: 11px;
  line-height: 1.4;
  color: #dc2626;
}
.page-daftar-webinar .field-error.show{
  display: block;
}
.page-daftar-webinar .country-picker{
  position: relative;
}
.page-daftar-webinar .country-code-wrapper{
  gap: 6px;
  padding: 0 12px;
  cursor: pointer;
}
.page-daftar-webinar .flag-icon{
  border-radius: 3px;
  overflow: hidden;
  display: flex;
  width: 22px;
  height: 15px;
  flex: none;
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);
}
.page-daftar-webinar .flag-icon svg{
  display: block;
  width: 100%;
  height: 100%;
}
.page-daftar-webinar .country-code-text{
  font-size: 14px;
  color: #0f172a;
  flex-grow: 1;
  font-weight: 600;
}
.page-daftar-webinar .dropdown-icon{
  width: 16px;
  height: 16px;
  transition: transform 0.2s ease;
}
.page-daftar-webinar .country-code-wrapper.open .dropdown-icon{
  transform: rotate(180deg);
}
.page-daftar-webinar .country-dropdown{
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  width: 216px;
  margin: 0;
  padding: 6px;
  list-style: none;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0px 12px 28px rgba(15, 23, 42, 0.16), 0px 2px 6px rgba(15, 23, 42, 0.08);
  z-index: 30;
}
.page-daftar-webinar .country-option{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  line-height: 18px;
  color: #0f172a;
  text-align: left;
}
.page-daftar-webinar .country-option:hover{
  background-color: #eef2f7;
}
.page-daftar-webinar .country-option.selected{
  background-color: #eff6ff;
}
.page-daftar-webinar .country-option-code{
  font-weight: 600;
}
.page-daftar-webinar .country-option-name{
  margin-left: auto;
  font-size: 12px;
  color: #64748b;
}
.page-daftar-webinar .country-option.selected .country-option-name{
  color: #2563eb;
  font-weight: 600;
}
.page-daftar-webinar .form-actions{
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}
.page-daftar-webinar .submit-btn{
  width: 100%;
  height: 48px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(90deg, #63738a 0%, #141d30 100%);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
}
.page-daftar-webinar .form-disclaimer{
  font-size: 11px;
  color: #94a3b8;
  text-align: center;
}
.page-daftar-webinar .contact-icon{
  width: 14px;
  height: 14px;
  margin-top: 2px;
}
.page-daftar-webinar .contact-text{
  font-size: 12px;
  color: #64748b;
  line-height: 1.5;
}
.page-daftar-webinar .partners-title{
  font-size: 12px;
  color: #1e293b;
  font-weight: 600;
}
.page-daftar-webinar .partners-logos{
  display: flex;
  gap: 12px;
}
.page-daftar-webinar .partner-logo{
  height: 40px;
  width: auto;
  border-radius: 5px;
}
/* ---- Footer ---- */
.page-daftar-webinar .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-daftar-webinar .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-daftar-webinar .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-daftar-webinar .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-daftar-webinar .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-daftar-webinar .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-daftar-webinar .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-daftar-webinar .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-daftar-webinar .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-daftar-webinar .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-daftar-webinar .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-daftar-webinar .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-daftar-webinar .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-daftar-webinar .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-daftar-webinar .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-daftar-webinar .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-daftar-webinar .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-daftar-webinar .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-daftar-webinar .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-daftar-webinar .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-daftar-webinar .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-daftar-webinar .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-header">
        <nav className="breadcrumb">
          <a href="#" className="breadcrumb-link">Webinar</a>
          <img src="/images/11_25658.svg" alt="arrow" className="breadcrumb-icon" />
          <span className="breadcrumb-current">Daftar</span>
        </nav>
      </section>
      <section id="section-hero">
        <div className="hero-content">
          <h1 className="hero-title">Daftar <span className="text-light">webinar gratis</span></h1>
          <p className="hero-subtitle">Isi data di bawah, link Zoom akan dikirim ke email kamu.</p>
        </div>
      </section>
      <section id="section-webinar-card">
        <div className="webinar-card-wrapper">
          <div className="webinar-card">
            <div className="date-badge">
              <span className="date-day">13</span>
              <span className="date-month">FEB</span>
            </div>
            <div className="webinar-info">
              <h2 className="webinar-title">Membaca candlestick untuk pemula</h2>
              <p className="webinar-meta">Sab, 19.00 WIB · Online via Zoom</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-registration-form">
        <form className="registration-form" noValidate>
          <div className="form-group">
            <label className="form-label">Nama lengkap <span className="required">*</span></label>
            <div className="input-wrapper">
              <input type="text" className="form-input" name="name" placeholder="Nama kamu" required />
            </div>
            <p className="field-error" data-error-for="name"></p>
          </div>
    
          <div className="form-group">
            <label className="form-label">Email <span className="required">*</span></label>
            <div className="input-wrapper">
              <input type="email" className="form-input" name="email" placeholder="Masukkan email aktif" required />
            </div>
            <p className="field-error" data-error-for="email"></p>
          </div>

          <div className="form-row">
            <div className="form-group country-code-group">
              <label className="form-label">Kode negara</label>
              <div className="country-picker" ref={countryPickerRef}>
                <div
                  className={`input-wrapper country-code-wrapper${countryOpen ? ' open' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="listbox"
                  aria-expanded={countryOpen}
                  onClick={() => setCountryOpen((o) => !o)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setCountryOpen((o) => !o);
                    }
                  }}
                >
                  <div className="flag-icon"><CountryFlag code={country.code} /></div>
                  <span className="country-code-text">{country.code}</span>
                  <img src="/images/11_25705.svg" alt="dropdown" className="dropdown-icon" />
                </div>
                {countryOpen && (
                  <ul className="country-dropdown" role="listbox" aria-label="Pilih kode negara">
                    {COUNTRIES.map((c) => (
                      <li key={c.code}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={c.code === country.code}
                          className={`country-option${c.code === country.code ? ' selected' : ''}`}
                          onClick={() => {
                            setCountry(c);
                            setCountryOpen(false);
                          }}
                        >
                          <span className="flag-icon"><CountryFlag code={c.code} /></span>
                          <span className="country-option-code">{c.code}</span>
                          <span className="country-option-name">{c.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="form-group phone-group">
              <label className="form-label">Nomor ponsel <span className="required">*</span></label>
              <div className="input-wrapper">
                <input
                  type="tel"
                  className="form-input"
                  name="phone"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={15}
                  placeholder="812 3456 7890"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  required
                />
              </div>
              <p className="field-error" data-error-for="phone"></p>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="submit-btn">Daftar Sekarang</button>
            <p className="form-disclaimer">Data kamu hanya digunakan untuk pendaftaran webinar.</p>
          </div>
        </form>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_4921.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4928.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4933.svg" alt="Email" />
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
