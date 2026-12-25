import { useEffect, useRef, useState } from 'react';
import HeroKaca from '../../components/paket/HeroKaca.jsx';

const SLIDER_HANDLE = 56;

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

export default function LoginPage() {
  const verifyBoxRef = useRef(null);
  const dragRef = useRef(null);
  const [verified, setVerified] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState(0);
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

  const handlePointerDown = (e) => {
    if (verified) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    const box = verifyBoxRef.current;
    if (!box) return;
    const max = Math.max(0, box.clientWidth - SLIDER_HANDLE);
    dragRef.current = { pointerId: e.pointerId, startX: e.clientX, offset: 0, max };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setOffset(0);
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    drag.offset = Math.min(Math.max(e.clientX - drag.startX, 0), drag.max);
    setOffset(drag.offset);
  };

  const handlePointerEnd = (e, commit) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
    if (commit && drag.max > 0 && drag.offset >= drag.max * 0.85) {
      setVerified(true);
      setOffset(drag.max);
    } else {
      setOffset(0);
    }
  };

  return (
    <div className="page page-login">
      <style>{`
/* ---- global (scoped under .page-login) ---- */
.page-login *{
    box-sizing: border-box;
  font-weight: 400;
}
.page-login{
    font-family: 'Noto Sans', sans-serif;
    margin: 0;
    padding: 0;
    background-color: #e5e9f0;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #0f172a;
    -webkit-font-smoothing: antialiased;
}
.page-login section{
    width: 100%;
    display: flex;
    justify-content: center;
}
.page-login .section-inner{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    position: relative;
}
.page-login a{
    text-decoration: none;
    color: inherit;
}
.page-login input, .page-login button{
    font-family: inherit;
}
/* ---- sections (scoped under .page-login) ---- */

/* CSS for section section:Hero */
.page-login #section-hero .hero-wrapper{
    width: 100%;
    height: 206px;
    overflow: hidden;
}
.page-login #section-hero .hero-img{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
}

/* CSS for section section:LoginForm */
.page-login #section-login-form .login-container{
    padding: 8px 20px 32px;
}
.page-login #section-login-form .header-text{
    margin-bottom: 28px;
}
.page-login #section-login-form .title{
    font-size: 22px;
    font-weight: 700;
    line-height: 30px;
    margin: 0 0 6px 0;
    color: #0f172a;
}
.page-login #section-login-form .text-gray{
    color: #64748b;
}
.page-login #section-login-form .subtitle{
    font-size: 13px;
    color: #64748b;
    margin: 0;
    line-height: 20px;
}
.page-login #section-login-form .login-form{
    display: flex;
    flex-direction: column;
    gap: 14px;
}
.page-login #section-login-form .phone-group{
    display: flex;
    gap: 10px;
}
.page-login #section-login-form .input-col{
    display: flex;
    flex-direction: column;
    gap: 6px;
}
.page-login #section-login-form .country-col{
    width: 108px;
}
.page-login #section-login-form .number-col{
    flex: 1;
}
.page-login #section-login-form label{
    font-size: 12px;
    color: #64748b;
  font-weight: 500;
}
.page-login #section-login-form .input-box{
    background-color: #eef2f7;
    border-radius: 12px;
    height: 48px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    gap: 8px;
}
.page-login #section-login-form .country-picker{
    position: relative;
}
.page-login #section-login-form .country-selector{
    padding: 0 12px;
    gap: 6px;
    cursor: pointer;
    user-select: none;
}
.page-login #section-login-form .country-selector:hover{
    background-color: #e6ebf2;
}
.page-login #section-login-form .country-selector.open{
    box-shadow: inset 0 0 0 1px #2563eb;
}
.page-login #section-login-form .country-selector .icon-sm{
    transition: transform 0.2s ease;
}
.page-login #section-login-form .country-selector.open .icon-sm{
    transform: rotate(180deg);
}
.page-login #section-login-form .flag{
    width: 22px;
    height: 15px;
    display: flex;
    border-radius: 3px;
    overflow: hidden;
    flex: none;
    box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);
}
.page-login #section-login-form .flag svg{
    display: block;
    width: 100%;
    height: 100%;
}
.page-login #section-login-form .country-dropdown{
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
.page-login #section-login-form .country-option{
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
.page-login #section-login-form .country-option:hover{
    background-color: #eef2f7;
}
.page-login #section-login-form .country-option.selected{
    background-color: #eff6ff;
}
.page-login #section-login-form .country-option-code{
    font-weight: 600;
}
.page-login #section-login-form .country-option-name{
    margin-left: auto;
    font-size: 12px;
    color: #64748b;
}
.page-login #section-login-form .country-option.selected .country-option-name{
    color: #2563eb;
    font-weight: 600;
}
.page-login #section-login-form .country-code{
    font-size: 14px;
    color: #0f172a;
    flex: 1;
  font-weight: 600;
}
.page-login #section-login-form input{
    border: none;
    background: transparent;
    width: 100%;
    font-size: 14px;
    color: #0f172a;
    outline: none;
}
.page-login #section-login-form input::placeholder{
    color: #94a3b8;
}
.page-login #section-login-form .icon-sm{ width: 14px; height: 14px; }
.page-login #section-login-form .icon-md{ width: 18px; height: 18px; }
.page-login #section-login-form .cursor-pointer{ cursor: pointer; }
.page-login #section-login-form .verification-box{
    background-color: #eef2f7;
    border-radius: 14px;
    height: 56px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}
.page-login #section-login-form .slider-handle{
    position: absolute;
    left: 0;
    top: 0;
    width: 56px;
    height: 56px;
    border-radius: 14px;
    overflow: hidden;
    z-index: 2;
    cursor: grab;
    touch-action: none;
    user-select: none;
    transition: transform 0.25s ease;
}
.page-login #section-login-form .slider-handle.dragging{
    cursor: grabbing;
}
.page-login #section-login-form .verification-box.verified{
    background-color: #f0fdf4;
}
.page-login #section-login-form .verification-box.verified .slider-handle{
    left: calc(100% - 56px);
    transform: none;
    cursor: default;
}
.page-login #section-login-form .verification-box.verified .verification-text{
    color: #16a34a;
}
.page-login #section-login-form .slider-img{
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.page-login #section-login-form .slider-overlay{
    position: absolute;
    inset: 0;
    background-color: rgba(37, 99, 235, 0.16);
}
.page-login #section-login-form .verification-text{
    font-size: 13px;
    color: #64748b;
    z-index: 1;
    padding-left: 30px;
  font-weight: 600;
}
.page-login #section-login-form .form-options{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 4px;
    margin-bottom: 14px;
}
.page-login #section-login-form .remember-me{
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    font-size: 12px;
    color: #64748b;
}
.page-login #section-login-form .custom-checkbox{
    width: 20px;
    height: 20px;
    background-color: #eef2f7;
    border: 1px solid #cbd5e1;
    box-sizing: border-box;
    border-radius: 6px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
}
.page-login #section-login-form .forgot-password{
    font-size: 12px;
    color: #2563eb;
  font-weight: 600;
}
.page-login #section-login-form .btn-submit{
    background: linear-gradient(90deg, #5b6a80 0%, #121b2e 100%);
    color: #ffffff;
    border: none;
    border-radius: 12px;
    height: 50px;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    width: 100%;
    margin-bottom: 16px;
}
.page-login #section-login-form .register-link{
    text-align: center;
    font-size: 13px;
    line-height: 17.71px;
}
.page-login #section-login-form .text-blue{
    color: #2563eb;
    font-weight: 600;
}
/* ---- Footer ---- */
.page-login .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1088px;
}
.page-login .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-login .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-login .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-login .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-login .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-login .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-login .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-login .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-login .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-login .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-login .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-login .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-login .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-login .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-login .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-login .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-login .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-login .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-login .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-login .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-login .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-hero">
          <div className="section-inner">
              <div className="hero-wrapper">
                  <HeroKaca />
              </div>
          </div>
      </section>
      <section id="section-login-form">
          <div className="section-inner">
              <div className="login-container">
                  <div className="header-text">
                      <h1 className="title">Masuk ke Sentra</h1>
                      <p className="subtitle">Selamat datang kembali! Lanjutkan belajar dan berlatih di akun pribadi kamu.</p>
                  </div>

                  <form className="login-form">
                      <div className="phone-group">
                          <div className="input-col country-col">
                              <label>Kode negara</label>
                              <div className="country-picker" ref={countryPickerRef}>
                                  <div
                                      className={`input-box country-selector${countryOpen ? ' open' : ''}`}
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
                                      <div className="flag"><CountryFlag code={country.code} /></div>
                                      <span className="country-code">{country.code}</span>
                                      <img src="/images/10_17032.svg" alt="dropdown" className="icon-sm" />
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
                                                      <span className="flag"><CountryFlag code={c.code} /></span>
                                                      <span className="country-option-code">{c.code}</span>
                                                      <span className="country-option-name">{c.name}</span>
                                                  </button>
                                              </li>
                                          ))}
                                      </ul>
                                  )}
                              </div>
                          </div>
                          <div className="input-col number-col">
                              <label>Nomor ponsel *</label>
                              <div className="input-box">
                                  <input
                                      type="tel"
                                      inputMode="numeric"
                                      autoComplete="tel-national"
                                      maxLength={15}
                                      placeholder="Masukkan nomor disini"
                                      value={phone}
                                      onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                                  />
                              </div>
                          </div>
                      </div>

                      <div className="input-col">
                          <label>Kata sandi *</label>
                          <div className="input-box password-box">
                              <img src="/images/10_17047.svg" alt="lock" className="icon-md" />
                              <input type="password" placeholder="Masukkan kata sandi" />
                              <img src="/images/10_17053.svg" alt="show" className="icon-md cursor-pointer" />
                          </div>
                      </div>

                      <div className="input-col">
                          <label>Verifikasi keamanan *</label>
                          <div ref={verifyBoxRef} className={`verification-box${verified ? ' verified' : ''}`}>
                              <div
                                  className={`slider-handle${dragging ? ' dragging' : ''}`}
                                  style={verified ? undefined : { transform: `translateX(${offset}px)`, transition: dragging ? 'none' : undefined }}
                                  onPointerDown={handlePointerDown}
                                  onPointerMove={handlePointerMove}
                                  onPointerUp={(e) => handlePointerEnd(e, true)}
                                  onPointerCancel={(e) => handlePointerEnd(e, false)}
                              >
                                  <img src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="slider bg" className="slider-img" draggable={false} />
                                  <div className="slider-overlay"></div>
                              </div>
                              <span className="verification-text">{verified ? 'Terverifikasi ✓' : 'Geser untuk verifikasi »'}</span>
                          </div>
                      </div>

                      <div className="form-options">
                          <label className="remember-me">
                              <div className="custom-checkbox"></div>
                              <span>Ingat saya</span>
                          </label>
                          <a href="#" className="forgot-password">Lupa kata sandi?</a>
                      </div>

                      <button type="button" className="btn-submit">Masuk</button>

                      <div className="register-link">
                          <span className="text-gray">Belum punya akun?</span> <a href="#" className="text-blue">Daftar sekarang</a>
                      </div>
                  </form>
              </div>
          </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/118_8160.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/118_8167.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/118_8172.svg" alt="Email" />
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
