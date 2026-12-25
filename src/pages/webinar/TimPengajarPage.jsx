export default function TimPengajarPage() {
  return (
    <div className="page page-tim-pengajar">
      <style>{`
/* ---- global (scoped under .page-tim-pengajar) ---- */
.page-tim-pengajar{
  margin: 0;
  padding: 0;
  font-family: 'Noto Sans', sans-serif;
  background-color: #e5e5e5;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.page-tim-pengajar *{
  box-sizing: border-box;
  line-height: 18px;
}

.page-tim-pengajar a{
  text-decoration: none;
  color: inherit;
}

.page-tim-pengajar section{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
}
/* ---- sections (scoped under .page-tim-pengajar) ---- */

/* CSS for section section:Header */
.page-tim-pengajar #section-header{
  padding: 17px 20px 0;
}
.page-tim-pengajar .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
}
.page-tim-pengajar .breadcrumb-link, .page-tim-pengajar .breadcrumb-current{
  font-size: 12px;
  color: #94a3b8;
  text-decoration: none;
  font-weight: 400;
  line-height: 16.34px;
}
.page-tim-pengajar .breadcrumb-current{
  font-weight: 600;
}

/* CSS for section section:Hero */
.page-tim-pengajar #section-hero{
  padding: 10px 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 21px;
}
.page-tim-pengajar .hero-content{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-tim-pengajar .hero-label{
  color: #94a3b8;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.6px;
  line-height: 16.34px;
}
.page-tim-pengajar .hero-title{
  font-size: 26px;
  font-weight: 700;
  margin: 0;
  color: #0f172a;
  line-height: 34px;
}
.page-tim-pengajar .hero-title-light{
  background: linear-gradient(90deg, #1d4ed8 0%, #3b82f6 50%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  line-height: inherit;
}
.page-tim-pengajar .hero-subtitle{
  color: #64748b;
  margin: 0;
  font-size: 14px;
  line-height: 22px;
}
.page-tim-pengajar .info-banner{
  background-color: rgba(37, 99, 235, 0.08);
  border-radius: 12px;
  padding: 12px 14px 10px;
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.page-tim-pengajar .info-icon{
  margin-top: 2px;
}
.page-tim-pengajar .info-text{
  color: #1e293b;
  margin: 0;
  font-size: 12px;
  line-height: 18px;
}

/* CSS for section section:Teachers */
.page-tim-pengajar #section-teachers{
  padding: 0 20px;
  display: flex;
  flex-direction: column;
}
.page-tim-pengajar .teachers-list{
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-tim-pengajar .teacher-card{
  background-color: #ffffff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-tim-pengajar .teacher-header{
  display: flex;
  align-items: center;
  gap: 14px;
}
.page-tim-pengajar .teacher-avatar{
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}
.page-tim-pengajar .teacher-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-tim-pengajar .teacher-name{
  margin: 0;
  color: #0f172a;
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
}
.page-tim-pengajar .teacher-topic{
  color: #64748b;
  font-size: 12px;
  line-height: 16.34px;
}
.page-tim-pengajar .teacher-desc{
  color: #64748b;
  margin: 0;
  font-size: 12px;
  line-height: 19px;
  max-width: 296px;
}
.page-tim-pengajar .btn-primary{
  background: linear-gradient(180deg, #4e5c72 0%, #202a3e 100%);
  color: #ffffff;
  border: none;
  border-radius: 12px;
  height: 46px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 700;
  font-size: 13px;
  line-height: 17.71px;
  cursor: pointer;
  width: 100%;
}
.page-tim-pengajar .disclaimer-text{
  text-align: center;
  color: #94a3b8;
  font-size: 11px;
  margin: 6px 0 0;
  line-height: 17px;
}
.page-tim-pengajar .partners-section{
  border-top: 1px solid #e5e9f0;
  padding-top: 26px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-tim-pengajar .partners-label{
  color: #1e293b;
  font-size: 12px;
  font-weight: 600;
}
.page-tim-pengajar .partners-logos{
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.page-tim-pengajar .partners-logos img{
  display: block;
  object-fit: cover;
  object-position: center;
}
.page-tim-pengajar .partners-logos img:nth-child(1){
  width: 100px;
  height: 40px;
  margin: 0 4.9px 0 -4.9px;
}
.page-tim-pengajar .partners-logos img:nth-child(2){
  width: 140px;
  height: 40px;
  margin: 0 18.4px 0 -15.3px;
}
/* ---- Footer ---- */
.page-tim-pengajar .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-tim-pengajar .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-tim-pengajar .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-tim-pengajar .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-tim-pengajar .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-tim-pengajar .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-tim-pengajar .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-tim-pengajar .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-tim-pengajar .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-tim-pengajar .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-tim-pengajar .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-tim-pengajar .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-tim-pengajar .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-tim-pengajar .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-tim-pengajar .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-tim-pengajar .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-tim-pengajar .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-tim-pengajar .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-tim-pengajar .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-tim-pengajar .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-tim-pengajar .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-tim-pengajar .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-header">
        <nav className="breadcrumb">
          <a href="#" className="breadcrumb-link">Beranda</a>
          <img src="/images/11_20437.svg" alt=">" className="breadcrumb-separator" />
          <span className="breadcrumb-current">Tim Pengajar</span>
        </nav>
      </section>
      <section id="section-hero">
        <div className="hero-content">
          <span className="hero-label">Tim Pengajar</span>
          <h1 className="hero-title">Kenalan dengan<br /><span className="hero-title-light">pengajar AI</span> kami</h1>
          <p className="hero-subtitle">Pilih pengajar AI sesuai topik, lalu tanya apa saja<br />kapan pun kamu mau.</p>
        </div>
        <div className="info-banner">
          <img src="/images/11_20450.svg" alt="Info" className="info-icon" />
          <p className="info-text">Semua pengajar di sentra adalah asisten AI<br />yang siap menjawab 24 jam.</p>
        </div>
      </section>
      <section id="section-teachers">
        <div className="teachers-list">
          {/* Card 1 */}
          <article className="teacher-card">
            <div className="teacher-header">
              <img src="/images/e2002bc7cf0dd2f0d0e9eba58e02689e934f4aa2.png" alt="Joda" className="teacher-avatar" />
              <div className="teacher-info">
                <h3 className="teacher-name">Joda &middot; Dasar</h3>
                <span className="teacher-topic">Untuk pemula</span>
              </div>
            </div>
            <p className="teacher-desc">Menjelaskan istilah dan cara kerja pasar komoditi dari nol, dengan bahasa yang sederhana.</p>
            <button className="btn-primary">Mulai Belajar</button>
          </article>
    
          {/* Card 2 */}
          <article className="teacher-card">
            <div className="teacher-header">
              <img src="/images/18da0baade2cdaa5cd1da9a4be199546c563a34d.png" alt="Liam" className="teacher-avatar" />
              <div className="teacher-info">
                <h3 className="teacher-name">Liam &middot; Grafik</h3>
                <span className="teacher-topic">Analisis teknikal</span>
              </div>
            </div>
            <p className="teacher-desc">Membantu kamu belajar membaca grafik harga, tren, dan pola pergerakan pasar.</p>
            <button className="btn-primary">Mulai Belajar</button>
          </article>
    
          {/* Card 3 */}
          <article className="teacher-card">
            <div className="teacher-header">
              <img src="/images/0242153d17ac26854ab03764f2ad08c4128ca33b.png" alt="Kenith" className="teacher-avatar" />
              <div className="teacher-info">
                <h3 className="teacher-name">Kenith &middot; Emas</h3>
                <span className="teacher-topic">Pasar emas</span>
              </div>
            </div>
            <p className="teacher-desc">Membahas faktor yang memengaruhi harga emas dan contoh kasusnya.</p>
            <button className="btn-primary">Mulai Belajar</button>
          </article>
    
          {/* Card 4 */}
          <article className="teacher-card">
            <div className="teacher-header">
              <img src="/images/d67a9a081b82fdb45e5fbf9fa1f54143ca0cbece.png" alt="Goyle" className="teacher-avatar" />
              <div className="teacher-info">
                <h3 className="teacher-name">Goyle &middot; Risiko</h3>
                <span className="teacher-topic">Manajemen risiko</span>
              </div>
            </div>
            <p className="teacher-desc">Melatih kamu mengatur ukuran posisi dan disiplin saat berlatih di akun demo.</p>
            <button className="btn-primary">Mulai Belajar</button>
          </article>
        </div>
        <p className="disclaimer-text">Jawaban pengajar AI hanya untuk tujuan edukasi dan bukan<br />merupakan saran investasi.</p>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_381.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_388.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_393.svg" alt="Email" />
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
