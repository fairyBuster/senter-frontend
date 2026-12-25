export default function TentangKamiPage() {
  return (
    <div className="page page-tentang-kami">
      <style>{`
/* ---- global (scoped under .page-tentang-kami) ---- */
.page-tentang-kami{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e5e5e5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-tentang-kami section{
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
  box-sizing: border-box;
  overflow: hidden;
}

.page-tentang-kami h1, .page-tentang-kami h2, .page-tentang-kami h3, .page-tentang-kami p{
  margin: 0;
}

.page-tentang-kami img{
  max-width: 100%;
  display: block;
}

.page-tentang-kami *{
  box-sizing: border-box;
  font-size: 12px;
  line-height: 18px;
}

.page-tentang-kami a{
  text-decoration: none;
  color: inherit;
}
/* ---- sections (scoped under .page-tentang-kami) ---- */

/* CSS for section section:Hero */
.page-tentang-kami .hero-section{
  display: flex;
  flex-direction: column;
}
.page-tentang-kami .hero-bg-img{
  width: 100%;
  height: auto;
  object-fit: cover;
}
.page-tentang-kami .hero-content{
  padding: 24px 20px 0 20px;
}
.page-tentang-kami .hero-title{
  font-size: 28px;
  line-height: 1.3;
  color: #0f172a;
  font-weight: 700;
  margin-bottom: 28px;
}
.page-tentang-kami .text-muted{
  color: #808aa1;
}
.page-tentang-kami .hero-title .text-muted{
  background: linear-gradient(90deg, #1d4ed8 0%, #3b82f6 50%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-size: inherit;
  line-height: inherit;
}
.page-tentang-kami .quote-block{
  border-left: 2px solid #808aa1;
  padding-left: 16px;
  margin-bottom: 36px;
}
.page-tentang-kami .quote-block p{
  color: #1e293b;
  font-size: 17px;
  line-height: 27px;
  font-weight: 600;
}
.page-tentang-kami .search-img{
  width: 440px;
  max-width: none;
  margin-left: -80px;
  border-radius: 8px;
}

/* CSS for section section:Features */
.page-tentang-kami .features-section{
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  gap: 48px;
}
.page-tentang-kami .feature-item{
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-tentang-kami .feature-title{
  font-size: 20px;
  color: #0f172a;
  font-weight: 700;
  line-height: 1.4;
}
.page-tentang-kami .feature-desc{
  font-size: 13px;
  color: #64748b;
  line-height: 21px;
}
.page-tentang-kami .feature-img{
  width: 100%;
  border-radius: 8px;
  margin-bottom: 12px;
}

/* CSS for section section:VisionMission */
.page-tentang-kami .vm-section{
  padding: 0 20px;

}
.page-tentang-kami .vm-container{
  border-top: 1px solid #e5e9f0;
  border-bottom: 1px solid #e5e9f0;
}
.page-tentang-kami .vm-block{
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-tentang-kami .border-bottom{
  border-bottom: 1px solid #e5e9f0;
}
.page-tentang-kami .vm-label{
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  line-height: 16.34px;
}
.page-tentang-kami .vm-text{
  color: #0f172a;
  font-size: 15px;
  font-weight: 600;
  line-height: 23px;
}

/* CSS for section section:CTA */
.page-tentang-kami .cta-section{
  padding: 0 20px 48px 20px;
}
.page-tentang-kami .cta-section .btn-primary{
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 50px;
  background: linear-gradient(to right, #58617e, #161f32);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  border-radius: 12px;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.2s;
  line-height: 19.07px;
}
.page-tentang-kami .cta-section .btn-primary:hover{
  opacity: 0.92;
}
.page-tentang-kami .contact-icon{
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
}
.page-tentang-kami .link-group h3{
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 16px;
}
.page-tentang-kami .link-group a{
  display: block;
  color: #64748b;
  text-decoration: none;
  font-size: 12px;
  margin-bottom: 12px;
  transition: color 0.2s;
}
.page-tentang-kami .link-group a:hover{
  color: #0f172a;
}
.page-tentang-kami .link-group a:last-child{
  margin-bottom: 0;
  font-size: 12px;
}
.page-tentang-kami .disclaimer{
  background-color: #ffffff;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 36px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.02);
}
.page-tentang-kami .disclaimer p{
  color: #1e293b;
  font-size: 11px;
  line-height: 17px;
  font-weight: 600;
}
.page-tentang-kami .legal-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px 24px;
}
.page-tentang-kami .legal-links a{
  color: #5f6372;
  text-decoration: none;
  font-size: 11px;
  transition: color 0.2s;
  font-weight: 500;
}
.page-tentang-kami .legal-links a:hover{
  color: #0f172a;
}
/* ---- Footer ---- */
.page-tentang-kami .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-tentang-kami .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-tentang-kami .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-tentang-kami .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-tentang-kami .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-tentang-kami .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-tentang-kami .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-tentang-kami .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-tentang-kami .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-tentang-kami .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-tentang-kami .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-tentang-kami .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-tentang-kami .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-tentang-kami .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-tentang-kami .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-tentang-kami .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-tentang-kami .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-tentang-kami .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-tentang-kami .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-tentang-kami .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-tentang-kami .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-tentang-kami .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-hero" className="hero-section">
        <img src="/images/b9830381e85e9a63424a957bf5ed2ed9049bbea5.png" alt="Commodity Selection Interface" className="hero-bg-img" />
        <div className="hero-content">
          <h1 className="hero-title">Kami ada supaya<br /><span className="text-muted">belajar trading tidak<br />lagi menakutkan</span></h1>
          <div className="quote-block">
            <p>“Setiap orang berhak memahami pasar sebelum mengambil keputusan, tanpa harus mempertaruhkan uangnya.”</p>
          </div>
          <img src="/images/2e3dd2c0cc3666fb1a6f2a783d8ed069f13b4608.png" alt="Search Commodities" className="search-img" />
        </div>
      </section>
      <section id="section-features" className="features-section">
        <div className="feature-item">
          <h2 className="feature-title">Platform edukasi perdagangan multi-aset</h2>
          <p className="feature-desc">Sentra membantu kamu memahami pasar saham, komoditas, dan aset digital melalui materi edukasi yang terstruktur dan mudah dipahami.</p>
        </div>
        <div className="feature-item">
          <img src="/images/80aab87f382534ebddbf7fbbf31686f3f1bed6fc.png" alt="Connected Market Billboard" className="feature-img" />
          <h2 className="feature-title">Belajar teori, lalu langsung praktik</h2>
          <p className="feature-desc">Terapkan pengetahuan dan uji strategi trading melalui akun demo yang Anda daftarkan nanti.</p>
        </div>
      </section>
      <section id="section-vision-mission" className="vm-section">
        <div className="vm-container">
          <div className="vm-block border-bottom">
            <span className="vm-label">VISI</span>
            <p className="vm-text">Menjadi platform edukasi trading multi-aset yang terpercaya, inovatif, dan mudah diakses oleh masyarakat Indonesia.</p>
          </div>
          <div className="vm-block">
            <span className="vm-label">MISI</span>
            <p className="vm-text">Menyediakan edukasi pasar finansial yang berkualitas, fasilitas simulasi trading, dan mendukung pengambilan keputusan perdagangan yang cerdas dan bertanggung jawab.</p>
          </div>
        </div>
      </section>
      <section id="section-cta" className="cta-section">
        <a href="#" className="btn-primary">Mulai Belajar Gratis</a>
      </section>

            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_289.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_296.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_301.svg" alt="Email" />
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
