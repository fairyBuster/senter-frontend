export default function LaporkanMasalahPage() {
  return (
    <div className="page page-laporkan-masalah">
      <style>{`
/* ---- global (scoped under .page-laporkan-masalah) ---- */
.page-laporkan-masalah *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-size: 12px;
  line-height: 18px;
}

.page-laporkan-masalah{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  color: #0f172a;
  line-height: 1.5;
  max-width: 412px;
  margin: 0 auto;
  min-height: 100vh;
  position: relative;
  background-clip: content-box;
}

.page-laporkan-masalah a{
  text-decoration: none;
  color: inherit;
}

.page-laporkan-masalah button{
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
}

.page-laporkan-masalah input, .page-laporkan-masalah textarea{
  border: none;
  background: none;
  font-family: inherit;
  outline: none;
  width: 100%;
}

.page-laporkan-masalah img{
  max-width: 100%;
  display: block;
}
/* ---- sections (scoped under .page-laporkan-masalah) ---- */

/* CSS for section section:Header */
.page-laporkan-masalah #section-header{
    padding: 16px 20px 0;
  }
  .page-laporkan-masalah .breadcrumb{
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
  }
  .page-laporkan-masalah .text-muted{
    color: #94a3b8;
  line-height: 16.34px;
}
  .page-laporkan-masalah .text-active{
    color: #64748b;
  font-weight: 600;
  line-height: 16.34px;
}

/* CSS for section section:Hero */
.page-laporkan-masalah #section-hero{
    padding: 12px 20px 0;
  }
  .page-laporkan-masalah .hero-content{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-laporkan-masalah .subtitle{
    color: #64748b;
    font-size: 12px;
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 0.6px;
  line-height: 16.34px;
}
  .page-laporkan-masalah .title{
    font-size: 26px;
    font-weight: 700;
    color: #0f172a;
    line-height: 34px;
    margin-top: 4px;
  }
  .page-laporkan-masalah .desc{
    color: #64748b;
    font-size: 14px;
    margin-top: 8px;
  line-height: 22px;
}

/* CSS for section section:IssueType */
.page-laporkan-masalah #section-issue-type{
    padding: 24px 20px 0;
  }
  .page-laporkan-masalah .section-title{
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 14px;
  line-height: 20.43px;
}
  .page-laporkan-masalah .pills-container{
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .page-laporkan-masalah .pill{
    display: flex;
    align-items: center;
    gap: 6px;
    height: 38px;
    padding: 0 14px;
    border-radius: 11px;
    font-size: 12px;
    font-weight: 600;
    background-color: #eef2f7;
    color: #64748b;
  line-height: 16.34px;
}
  .page-laporkan-masalah .pill.active{
    background-color: rgba(37, 99, 235, 0.14);
    color: #2563eb;
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}

/* CSS for section section:ReportDetails */
.page-laporkan-masalah #section-report-details{
    padding: 26px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .page-laporkan-masalah .form-group{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-laporkan-masalah .form-group label{
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
  line-height: 16.34px;
}
  .page-laporkan-masalah .input-box{
    background-color: #eef2f7;
    border-radius: 12px;
    padding: 14px;
    display: flex;
    align-items: flex-start;
    position: relative;
  }
  .page-laporkan-masalah .select-box{
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    height: 48px;
  }
  .page-laporkan-masalah .placeholder{
    color: #94a3b8;
    font-size: 14px;
  line-height: 19.07px;
}
  .page-laporkan-masalah .textarea-box{
    min-height: 140px;
    padding-bottom: 30px;
  }
  .page-laporkan-masalah textarea{
    resize: none;
    color: #0f172a;
    font-size: 14px;
    line-height: 1.5;
  }
  .page-laporkan-masalah textarea::placeholder{
    color: #94a3b8;
  }
  .page-laporkan-masalah .char-count{
    position: absolute;
    bottom: 12px;
    right: 14px;
    font-size: 11px;
    color: #94a3b8;
  line-height: 21px;
}
  .page-laporkan-masalah input{
    color: #0f172a;
    font-size: 14px;
    line-height: 19.07px;
    height: 20px;
  }
  .page-laporkan-masalah input::placeholder{
    color: #94a3b8;
  }
  .page-laporkan-masalah .page-select{
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    appearance: none;
    -webkit-appearance: none;
    border: none;
    background: transparent;
    outline: none;
    padding: 0 38px 0 14px;
    font-family: inherit;
    font-size: 14px;
    line-height: 19.07px;
    color: #0f172a;
    cursor: pointer;
  }
  .page-laporkan-masalah .page-select:invalid{
    color: #94a3b8;
  }
  .page-laporkan-masalah .page-select option{
    font-size: 14px;
    color: #0f172a;
  }
  .page-laporkan-masalah .select-box img{
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    z-index: 1;
  }
  .page-laporkan-masalah .input-box.has-error{
    box-shadow: inset 0 0 0 1px #dc2626;
  }
  .page-laporkan-masalah .field-error{
    display: none;
    font-size: 11px;
    line-height: 1.4;
    color: #dc2626;
  }
  .page-laporkan-masalah .field-error.show{
    display: block;
  }

/* CSS for section section:Submit */
.page-laporkan-masalah #section-submit{
    padding: 26px 20px 44px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }
  .page-laporkan-masalah .btn-submit{
    width: 100%;
    height: 48px;
    border-radius: 12px;
    background: linear-gradient(90deg, #59687f 0%, #192234 100%);
    color: #ffffff;
    font-size: 14px;
    font-weight: 700;
    display: flex;
    justify-content: center;
    align-items: center;
  line-height: 19.07px;
}
  .page-laporkan-masalah .submit-note{
    font-size: 11px;
    color: #94a3b8;
    text-align: center;
  line-height: 14.98px;
}
  .page-laporkan-masalah .link-group{
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-laporkan-masalah .link-group h4{
    color: #0f172a;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 4px;
  line-height: 17.71px;
}
  .page-laporkan-masalah .link-group a{
    color: #64748b;
    font-size: 12px;
  line-height: 26px;
}
/* ---- Footer ---- */
.page-laporkan-masalah .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-laporkan-masalah .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-laporkan-masalah .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-laporkan-masalah .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-laporkan-masalah .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-laporkan-masalah .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-laporkan-masalah .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-laporkan-masalah .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-laporkan-masalah .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-laporkan-masalah .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-laporkan-masalah .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-laporkan-masalah .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-laporkan-masalah .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-laporkan-masalah .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-laporkan-masalah .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-laporkan-masalah .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-laporkan-masalah .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-laporkan-masalah .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-laporkan-masalah .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-laporkan-masalah .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-laporkan-masalah .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-laporkan-masalah .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-header">
        <nav className="breadcrumb">
          <a href="#" className="text-muted">Beranda</a>
          <img src="/images/11_23811.svg" alt=">" />
          <span className="text-active">Laporkan Masalah</span>
        </nav>
      </section>
      <section id="section-hero">
        <div className="hero-content">
          <span className="subtitle">Laporkan Masalah</span>
          <h1 className="title">Ada yang tidak<br />berjalan?</h1>
          <p className="desc">Ceritakan masalah yang kamu temui. Laporanmu membantu kami memperbaiki Sentra.</p>
        </div>
      </section>
      <section id="section-issue-type">
        <h2 className="section-title">Jenis masalah</h2>
        <div className="pills-container">
          <button className="pill active">
            <img src="/images/11_23827.svg" alt="check" />
            Error / bug
          </button>
          <button className="pill">Akun & login</button>
          <button className="pill">Akun demo</button>
          <button className="pill">Konten salah</button>
          <button className="pill">Lainnya</button>
        </div>
      </section>
      <section id="section-report-details">
        <h2 className="section-title">Detail laporan</h2>

        <div className="form-group">
          <label>Di halaman atau fitur apa? *</label>
          <div className="input-box select-box">
            <select className="page-select" name="page" aria-label="Di halaman atau fitur apa" defaultValue="" required>
              <option value="" disabled>Pilih halaman</option>
              <option value="Beranda">Beranda</option>
              <option value="Instrumen">Instrumen</option>
              <option value="Milik saya">Milik saya</option>
              <option value="Review">Review</option>
              <option value="Profil">Profil</option>
              <option value="Lainnya">Lainnya</option>
            </select>
            <img src="/images/11_23849.svg" alt="dropdown" />
          </div>
          <p className="field-error" data-error-for="page"></p>
        </div>

        <div className="form-group">
          <label>Jelaskan masalahnya *</label>
          <div className="input-box textarea-box">
            <textarea name="message" placeholder="Contoh: tombol Masuk tidak bisa ditekan setelah captcha digeser" rows="4"></textarea>
            <span className="char-count">0/1000</span>
          </div>
          <p className="field-error" data-error-for="message"></p>
        </div>

        <div className="form-group">
          <label>Email untuk balasan *</label>
          <div className="input-box">
            <input type="email" name="email" placeholder="Masukkan email kamu" required />
          </div>
          <p className="field-error" data-error-for="email"></p>
        </div>
      </section>
      <section id="section-submit">
        <button className="btn-submit">Kirim Laporan</button>
        <p className="submit-note">Kami akan membalas lewat email dalam 1–2 hari kerja.</p>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5277.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5284.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5289.svg" alt="Email" />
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
