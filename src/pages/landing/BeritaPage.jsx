export default function BeritaPage() {
  return (
    <div className="page page-berita">
      <style>{`
/* ---- global (scoped under .page-berita) ---- */
.page-berita{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e5e5e5;
  display: flex;
  justify-content: center;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-berita .app-container{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  min-height: 100vh;
  overflow-x: hidden;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

.page-berita *{
  box-sizing: border-box;
  font-size: 12px;
}

.page-berita h1, .page-berita h2, .page-berita h3, .page-berita h4, .page-berita h5, .page-berita h6, .page-berita p{
  margin: 0;
  font-weight: 600;
  line-height: 17px;
}

.page-berita a{
  text-decoration: none;
  color: inherit;
}

.page-berita button, .page-berita input{
  font-family: inherit;
}
/* ---- sections (scoped under .page-berita) ---- */

/* CSS for section section:Breadcrumb */
.page-berita #section-breadcrumb{
  padding: 16px 20px 0;
}
.page-berita .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}
.page-berita .crumb{
  color: #94a3b8;
  font-weight: 400;
}
.page-berita .crumb.current{
  color: #94a3b8;
  font-weight: 600;
}
.page-berita .crumb-icon{
  width: 12px;
  height: 12px;
  display: block;
}

/* CSS for section section:Header */
.page-berita #section-header{
  padding: 12px 20px 20px;
}
.page-berita .header-content{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-berita .subtitle{
  color: #414142;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.page-berita .title{
  color: #0f172a;
  font-size: 26px;
  font-weight: 700;
  line-height: 34px;
}

/* CSS for section section:Tabs */
.page-berita #section-tabs{
  padding: 0 20px;
  border-bottom: 1px solid #e5e9f0;
}
.page-berita .tabs-container{
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.page-berita .tabs-container::-webkit-scrollbar{
  display: none;
}
.page-berita .tab{
  display: flex;
  flex-direction: column;
  padding-bottom: 12px;
  position: relative;
  cursor: pointer;
  white-space: nowrap;
}
.page-berita .tab-text{
  font-size: 13px;
  color: #94a3b8;
  font-weight: 600;
  line-height: 17.71px;
}
.page-berita .tab.active .tab-text{
  color: #0f172a;
  font-weight: 600;
  font-size: 13px;
  line-height: 17.71px;
}
.page-berita .tab-indicator{
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #2563eb;
  border-radius: 2px 2px 0 0;
}

/* CSS for section section:ArticleList */
.page-berita #section-article-list{
  padding: 0 20px;
}
.page-berita .article-list{
  display: flex;
  flex-direction: column;
}
.page-berita .article-card{
  display: flex;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid #e8edf3;
  background-color: transparent;
}
.page-berita .article-card:last-child{
  border-bottom: none;
}
.page-berita .article-thumb{
  width: 96px;
  height: 72px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
  display: block;
  background-color: #e2e8f0;
}
.page-berita .article-content{
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
}
.page-berita .article-category{
  font-size: 11px;
  font-weight: 700;
  line-height: 14.98px;
  color: #2563eb;
}
.page-berita .article-title{
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  line-height: 21px;
  margin: 2px 0;
}
.page-berita .article-read-time{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  color: #94a3b8;
}

/* CSS for section section:PopularTopics */
.page-berita #section-popular-topics{
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-berita .section-title{
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  line-height: 20.43px;
}
.page-berita .tags-grid{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.page-berita .tag{
  background-color: #ffffff;
  color: #64748b;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 99px;
  border: 1px solid #e5e9f0;
}

/* CSS for section section:Newsletter */
.page-berita #section-newsletter{
  padding: 0 20px 28px;
}
.page-berita .newsletter-card{
  background: linear-gradient(135deg, #e6f0ff 0%, #ffffff 70%);
  border-radius: 18px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
}
.page-berita .newsletter-text{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-berita .newsletter-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  line-height: 21.79px;
}
.page-berita .newsletter-desc{
  font-size: 12px;
  color: #64748b;
  line-height: 19px;
  font-weight: 400;
}
.page-berita .newsletter-form{
  background-color: rgba(0, 0, 0, 0.35);
  border-radius: 12px;
  padding: 6px 6px 6px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 48px;
}
.page-berita .newsletter-input{
  flex: 1;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 13px;
  outline: none;
  width: 100%;
}
.page-berita .newsletter-input::placeholder{
  color: #94a3b8;
}
.page-berita .newsletter-btn{
  background: linear-gradient(180deg, #58677e 0%, #131b2e 100%);
  color: #ffffff;
  border: none;
  border-radius: 9px;
  padding: 0 14px;
  height: 36px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
}
.page-berita .newsletter-form.has-error{
  box-shadow: inset 0 0 0 1px #dc2626;
}
.page-berita .newsletter-error{
  display: none;
  font-size: 11px;
  line-height: 1.4;
  color: #dc2626;
  margin-top: -10px;
}
.page-berita .newsletter-error.show{
  display: block;
}
.page-berita .contact-icon{
  width: 14px;
  height: 14px;
  margin-top: 2px;
  flex-shrink: 0;
}
/* ---- Footer ---- */
.page-berita .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1088px;
}
.page-berita .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-berita .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-berita .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-berita .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-berita .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-berita .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-berita .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-berita .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-berita .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-berita .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-berita .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-berita .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-berita .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-berita .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-berita .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-berita .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-berita .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-berita .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-berita .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-berita .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-berita .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <div className="app-container">
      <section id="section-breadcrumb">
        <nav className="breadcrumb">
          <a href="#" className="crumb">Beranda</a>
          <img src="/images/11_21588.svg" alt="arrow right" className="crumb-icon" />
          <span className="crumb current">Berita</span>
        </nav>
      </section>
      <section id="section-header">
        <div className="header-content">
          <span className="subtitle">Berita & Artikel</span>
          <h1 className="title">Kabar & bacaan terbaru</h1>
        </div>
      </section>
      <section id="section-tabs">
        <div className="tabs-container">
          <div className="tab active">
            <span className="tab-text">Semua</span>
            <div className="tab-indicator"></div>
          </div>
          <div className="tab">
            <span className="tab-text">Edukasi</span>
          </div>
          <div className="tab">
            <span className="tab-text">Analisis</span>
          </div>
          <div className="tab">
            <span className="tab-text">Tips</span>
          </div>
          <div className="tab">
            <span className="tab-text">Sentra</span>
          </div>
        </div>
      </section>
      <section id="section-article-list">
        <div className="article-list">
    
          <article className="article-card">
            <img className="article-thumb" alt="" />
            <div className="article-content">
              <span className="article-category">Analisis</span>
              <h3 className="article-title">Memahami siklus harga minyak dan dampaknya ke pasar komoditi</h3>
              <span className="article-read-time">8 menit baca</span>
            </div>
          </article>

          <article className="article-card">
            <img className="article-thumb" alt="" />
            <div className="article-content">
              <span className="article-category">Edukasi</span>
              <h3 className="article-title">Apa itu perdagangan berjangka komoditi? Panduan untuk pemula</h3>
              <span className="article-read-time">5 menit baca</span>
            </div>
          </article>

          <article className="article-card">
            <img className="article-thumb" alt="" />
            <div className="article-content">
              <span className="article-category">Analisis</span>
              <h3 className="article-title">Faktor-faktor yang memengaruhi pergerakan harga emas</h3>
              <span className="article-read-time">7 menit baca</span>
            </div>
          </article>

          <article className="article-card">
            <img className="article-thumb" alt="" />
            <div className="article-content">
              <span className="article-category">Tips</span>
              <h3 className="article-title">5 kebiasaan yang perlu dilatih sebelum mulai trading</h3>
              <span className="article-read-time">4 menit baca</span>
            </div>
          </article>

          <article className="article-card">
            <img className="article-thumb" alt="" />
            <div className="article-content">
              <span className="article-category">Berita Sentra</span>
              <h3 className="article-title">Sentra rilis fitur latihan harian di akun demo</h3>
              <span className="article-read-time">3 menit baca</span>
            </div>
          </article>

        </div>
      </section>
      <section id="section-popular-topics">
        <h2 className="section-title">Topik populer</h2>
        <div className="tags-grid">
          <span className="tag"># Silver</span>
          <span className="tag"># Pemula</span>
          <span className="tag"># Grafik</span>
          <span className="tag"># Manajemen risiko</span>
          <span className="tag"># Minyak</span>
        </div>
      </section>
      <section id="section-newsletter">
        <div className="newsletter-card">
          <div className="newsletter-text">
            <h2 className="newsletter-title">Dapatkan artikel terbaru</h2>
            <p className="newsletter-desc">Kami kirim rangkuman bacaan pilihan ke email kamu setiap minggu.</p>
          </div>
          <div className="newsletter-form">
            <input type="email" className="newsletter-input" name="newsletter-email" placeholder="Alamat email kamu" aria-label="Alamat email" />
            <button className="newsletter-btn">Langganan</button>
          </div>
          <p className="newsletter-error" data-error-for="newsletter"></p>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_4654.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4661.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4666.svg" alt="Email" />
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
      </div> {/* Close app-container */}
    </div>
  );
}
