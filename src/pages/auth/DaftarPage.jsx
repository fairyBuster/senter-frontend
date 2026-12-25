import { useEffect, useRef, useState } from 'react';

const CAPTCHA_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CAPTCHA_COLORS = ['#0f5132', '#14532d', '#1e40af', '#134e4a', '#166534'];

function makeCaptchaCode() {
  let code = '';
  for (let i = 0; i < 5; i += 1) {
    code += CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)];
  }
  return code;
}

export default function DaftarPage() {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [captcha, setCaptcha] = useState(makeCaptchaCode);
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
    const cleanup = () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
    return cleanup;
  }, [countryOpen]);

  useEffect(() => {
    const handleRefresh = () => {
      setCaptcha((prev) => {
        let next = makeCaptchaCode();
        while (next === prev) next = makeCaptchaCode();
        return next;
      });
    };
    window.addEventListener('sntr:refresh-captcha', handleRefresh);
    const cleanup = () => window.removeEventListener('sntr:refresh-captcha', handleRefresh);
    return cleanup;
  }, []);

  return (
    <div className="page page-daftar">
      <style>{`
/* ---- global (scoped under .page-daftar) ---- */
.page-daftar{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  background-image: linear-gradient(90deg, #e2e8f0 0, #e2e8f0 calc(50% - 206px), #f5f7fa calc(50% - 206px), #f5f7fa calc(50% + 206px), #e2e8f0 calc(50% + 206px));
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #0f172a;
}

.page-daftar section{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  box-sizing: border-box;
}

.page-daftar *{
  box-sizing: border-box;
  font-weight: 400;
}

.page-daftar input{
  font-family: 'Noto Sans', sans-serif;
  border: none;
  background: transparent;
  outline: none;
  width: 100%;
  font-size: 14px;
  color: #0f172a;
}

.page-daftar input::placeholder{
  color: #94a3b8;
}

.page-daftar a{
  text-decoration: none;
  color: #64748b;
  line-height: 26px;
}

.page-daftar .section-padding{
  padding: 0 20px;
}

.page-daftar .form-group-title{
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12px;
}

.page-daftar .input-group{
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}

.page-daftar .input-group label{
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
}

.page-daftar .input-box{
  background-color: #eef2f7;
  border-radius: 12px;
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  gap: 8px;
}
/* ---- sections (scoped under .page-daftar) ---- */

/* CSS for section section:Hero */
.page-daftar .hero-section{
  position: relative;
  padding: 34px 20px 24px 20px;
  display: flex;
  flex-direction: column;
  overflow-x: clip;
  overflow-y: visible;
}
.page-daftar .hero-bg{
  position: absolute;
  top: -4px;
  left: -43px;
  width: 468px;
  max-width: none;
  height: 313px;
  object-fit: cover;
  z-index: 0;
  opacity: 0.5;
  transform: rotate(180deg);
  pointer-events: none;
}
.page-daftar .hero-content{
  position: relative;
  z-index: 1;
}
.page-daftar .hero-title{
  font-size: 22px;
  font-weight: 700;
  line-height: 30px;
  margin: 0 0 6px 0;
  color: #0f172a;
}
.page-daftar .hero-desc{
  font-size: 13px;
  color: #64748b;
  margin: 0;
  line-height: 20px;
}
.page-daftar .contact-info-section{
  position: relative;
  z-index: 1;
  background-color: transparent;
}
.page-daftar .form-row{
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}
.page-daftar .country-code{
  flex: 0 0 108px;
}
.page-daftar .country-code .input-box{
  padding: 0 12px;
  gap: 6px;
}
.page-daftar .country-picker{
  position: relative;
}
.page-daftar .country-selector{
  cursor: pointer;
  user-select: none;
}
.page-daftar .country-selector:hover{
  background-color: #e6ebf2;
}
.page-daftar .country-selector.open{
  box-shadow: inset 0 0 0 1px #2563eb;
}
.page-daftar .country-selector img{
  transition: transform 0.2s ease;
}
.page-daftar .country-selector.open img{
  transform: rotate(180deg);
}
.page-daftar .flag{
  width: 22px;
  height: 15px;
  display: flex;
  border-radius: 3px;
  overflow: hidden;
  flex: none;
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);
}
.page-daftar .flag svg{
  display: block;
  width: 100%;
  height: 100%;
}
.page-daftar .country-code .code-text{
  font-size: 14px;
  color: #0f172a;
  font-weight: 600;
}
.page-daftar .country-dropdown{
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
.page-daftar .country-option{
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
.page-daftar .country-option:hover{
  background-color: #eef2f7;
}
.page-daftar .country-option.selected{
  background-color: #eff6ff;
}
.page-daftar .country-option-code{
  font-weight: 600;
}
.page-daftar .country-option-name{
  margin-left: auto;
  font-size: 12px;
  color: #64748b;
}
.page-daftar .country-option.selected .country-option-name{
  color: #2563eb;
  font-weight: 600;
}
.page-daftar .phone-number{
  flex: 1;
}
.page-daftar .captcha-row{
  align-items: flex-end;
}
.page-daftar .captcha-input{
  flex: 1;
  margin-bottom: 0;
}
.page-daftar .captcha-image-box{
  display: flex;
  align-items: center;
  gap: 2px;
  background-color: #eef2f7;
  border-radius: 12px;
  height: 48px;
  padding: 0 6px 0 4px;
}
.page-daftar .captcha-merged{
  position: relative;
  width: 92px;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;
}
.page-daftar .captcha-bg{
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.page-daftar .captcha-chars{
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 10px;
}
.page-daftar .captcha-chars span{
  font-size: 21px;
  font-weight: 700;
  line-height: 23.86px;
}
.page-daftar .refresh-icon{
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-daftar .captcha-hint{
  font-size: 11px;
  color: #94a3b8;
  margin: 0;
  line-height: 16px;
}

/* CSS for section section:Profile */
.page-daftar .profile-section{
  margin-bottom: 24px;
}
.page-daftar .profile-input{
  flex: 1;
}
.page-daftar .info-box{
  background-color: rgba(37, 99, 235, 0.08);
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.page-daftar .info-box p{
  margin: 0;
  font-size: 12px;
  color: #1e293b;
  line-height: 18px;
}

/* CSS for section section:LoginDetails */
.page-daftar .login-details-section{
  margin-bottom: 24px;
}
.page-daftar .prefix{
  color: #94a3b8;
  font-size: 14px;
  font-weight: 600;
}
.page-daftar .input-hint{
  font-size: 11px;
  line-height: 16px;
  color: #94a3b8;
  margin: 0;
}
.page-daftar .label-row{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-daftar .auto-fill{
  display: flex;
  align-items: center;
  gap: 4px;
}
.page-daftar .auto-fill span{
  font-size: 11px;
  font-weight: 600;
  line-height: 14.98px;
  color: #2563eb;
}
.page-daftar .referral-box{
  background-color: rgba(37, 99, 235, 0.1);
}
.page-daftar .referral-box input{
  font-size: 14px;
  font-weight: 700;
  line-height: 19.07px;
  letter-spacing: 1px;
  color: #1f2f51;
}
.page-daftar .referral-icon{
  width: 30px;
  height: 26px;
  object-fit: contain;
}

/* CSS for section section:Agreement */
.page-daftar .agreement-section{
  margin-bottom: 32px;
}
.page-daftar .checkbox-group{
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}
.page-daftar .checkbox-item{
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.page-daftar .checkbox-item input[type="checkbox"]{
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: #2563eb;
  flex-shrink: 0;
  margin-top: 2px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}
.page-daftar .checkbox-item label{
  font-size: 12px;
  color: #64748b;
  line-height: 18px;
}
.page-daftar .checkbox-item label a{
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  color: #2563eb;
}
.page-daftar .submit-section{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-daftar .btn-primary{
  width: 100%;
  height: 50px;
  border-radius: 12px;
  background: linear-gradient(90deg, #5d6c83 0%, #131b2e 100%);
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  border: none;
  cursor: pointer;
}
.page-daftar .submit-hint{
  font-size: 11px;
  color: #94a3b8;
  margin: 0;
}
.page-daftar .login-link{
  font-size: 13px;
  font-weight: 400;
  line-height: 17.71px;
  color: #64748b;
  margin: 0;
}
.page-daftar .login-link a{
  font-size: 13px;
  font-weight: 600;
  line-height: 17.71px;
  color: #2563eb;
}
/* ---- Footer ---- */
.page-daftar .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1031px;
}
.page-daftar .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-daftar .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-daftar .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-daftar .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-daftar .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-daftar .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-daftar .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-daftar .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-daftar .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-daftar .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-daftar .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-daftar .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-daftar .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-daftar .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-daftar .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-daftar .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-daftar .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-daftar .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-daftar .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-daftar .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-daftar .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-hero" className="hero-section">
        <img src="/images/e6d8516042ff7f589589897520b8456f40f64050.png" alt="Background" className="hero-bg" />
        <div className="hero-content">
          <h1 className="hero-title">Buat akun Sentra</h1>
          <p className="hero-desc">Belajar perdagangan komoditi dan berlatih langsung dengan akun demo, tanpa risiko kehilangan uang sungguhan.</p>
        </div>
      </section>
      <section id="section-contact-info" className="section-padding contact-info-section">
        <div className="form-group-title">Informasi Kontak</div>
        <div className="form-row">
          <div className="input-group country-code">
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
                <span className="code-text">{country.code}</span>
                <img src="/images/10_18579.svg" alt="dropdown" />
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
          <div className="input-group phone-number">
            <label>Nomor HP *</label>
            <div className="input-box">
              <input
                type="text"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={15}
                placeholder="Masukkan nomor ponsel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
              />
            </div>
          </div>
        </div>
  
        <div className="form-row captcha-row">
          <div className="input-group captcha-input">
            <label>Kode captcha *</label>
            <div className="input-box">
              <input type="text" placeholder="Masukkan kode" />
            </div>
          </div>
          <div className="captcha-image-box">
            {/* merged image */}
            <div className="captcha-merged">
              <img src="/images/10_18602.svg" alt="captcha bg" className="captcha-bg" />
              <div className="captcha-chars">
                {captcha.split('').map((ch, i) => (
                  <span key={i} style={{ color: CAPTCHA_COLORS[i % CAPTCHA_COLORS.length] }}>{ch}</span>
                ))}
              </div>
            </div>
            <div className="refresh-icon">
              <img src="/images/10_18653.svg" alt="refresh" />
            </div>
          </div>
        </div>
        <p className="captcha-hint">Ketik 5 karakter yang terlihat pada gambar. Ketuk ikon ↻ untuk memuat captcha baru.</p>
      </section>
      <section id="section-profile" className="section-padding profile-section">
        <div className="form-group-title">Profil</div>
        <div className="form-row">
          <div className="input-group profile-input">
            <label>Nama depan *</label>
            <div className="input-box">
              <input type="text" placeholder="Nama depan" />
            </div>
          </div>
          <div className="input-group profile-input">
            <label>Nama belakang *</label>
            <div className="input-box">
              <input type="text" placeholder="Nama belakang" />
            </div>
          </div>
        </div>
        <div className="info-box">
          <img src="/images/10_18682.svg" alt="info" />
          <p>Minimal usia 15 tahun untuk membuka akun perdagangan.</p>
        </div>
      </section>
      <section id="section-login-details" className="section-padding login-details-section">
        <div className="form-group-title">Detail Login</div>
        <div className="input-group">
          <label>Username *</label>
          <div className="input-box">
            <span className="prefix">@</span>
            <input
              type="text"
              placeholder="Buat username"
              autoComplete="username"
              maxLength={20}
              value={username}
              onChange={(e) => setUsername(e.target.value.replace(/[^A-Za-z0-9]/g, ''))}
            />
          </div>
          <p className="input-hint">3–20 karakter, hanya huruf dan angka.</p>
        </div>
        <div className="input-group">
          <label>Email *</label>
          <div className="input-box">
            <input type="email" placeholder="nama@email.com" />
          </div>
        </div>
        <div className="input-group">
          <label>Kata sandi *</label>
          <div className="input-box">
            <input type="password" placeholder="Minimal 8 karakter" />
            <img src="/images/10_18720.svg" alt="show password" />
          </div>
        </div>
        <div className="input-group">
          <label>Konfirmasi kata sandi *</label>
          <div className="input-box">
            <input type="password" placeholder="Ulangi kata sandi" />
            <img src="/images/10_18720.svg" alt="show password" />
          </div>
        </div>
        <div className="input-group referral-group">
          <div className="label-row">
            <label>Kode referral *</label>
            <div className="auto-fill" style={{ display: 'none' }}>
              <img src="/images/10_18728.svg" alt="check" />
              <span>Terisi otomatis</span>
            </div>
          </div>
          <div className="input-box referral-box">
            <img src="/images/e9f9b1f813d5e74fce7581f1a9e64606aabc9379.png" alt="referral icon" className="referral-icon" />
            <input type="text" defaultValue="" placeholder="Masukkan kode referral" readOnly />
          </div>
        </div>
      </section>
      <section id="section-agreement" className="section-padding agreement-section">
        <div className="form-group-title">Persetujuan</div>
        <div className="checkbox-group">
          <div className="checkbox-item">
            <input type="checkbox" id="agree1" />
            <label htmlFor="agree1">Saya memahami ketentuan dan mekanisme perdagangan yang berlaku di Sentra Komoditas, serta telah membaca Disclaimer.</label>
          </div>
          <div className="checkbox-item">
            <input type="checkbox" id="agree2" />
            <label htmlFor="agree2">Saya menyetujui <a href="#">Kebijakan Privasi</a> dan <a href="#">Syarat Penggunaan</a> Sentra</label>
          </div>
        </div>
        <div className="submit-section">
          <button className="btn-primary">Daftar Sekarang</button>
          <p className="submit-hint">Data kamu hanya digunakan untuk proses pendaftaran.</p>
          <p className="login-link">Sudah punya akun? <a href="#">Masuk</a></p>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/121_50.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/121_57.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/121_62.svg" alt="Email" />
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
