export default function DisclaimerPage() {
  return (
    <div className="page page-disclaimer">
      <style>{`
/* ---- global (scoped under .page-disclaimer) ---- */
.page-disclaimer{
  --bg-main: #f5f7fa;
  --bg-white: #ffffff;
  --bg-footer: #eef2f7;
  --text-blue: #2563eb;
  --text-dark: #0f172a;
  --text-body: #1e293b;
  --text-gray: #64748b;
  --text-light: #94a3b8;
  --text-footer-link: #5f6372;
  --border-light: #e8edf3;
  --border-footer: #e2e8f0;
  --border-footer-inner: #e5e9f0;
}

.page-disclaimer{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: var(--bg-main);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-disclaimer *{
  box-sizing: border-box;
}

.page-disclaimer a{
  text-decoration: none;
  color: inherit;
}

.page-disclaimer .container{
  max-width: 412px;
  margin: 0 auto;
  width: 100%;
}

/* Utility Classes for Typography */
.page-disclaimer .text-blue{ color: var(--text-blue);
  font-weight: 600;
}
.page-disclaimer .text-dark{ color: var(--text-dark); }
.page-disclaimer .text-body{ color: var(--text-body); }
.page-disclaimer .text-gray{ color: var(--text-gray);
  font-size: 12px;
  line-height: 18px;
}
.page-disclaimer .text-light{ color: var(--text-light); }
/* ---- sections (scoped under .page-disclaimer) ---- */

/* CSS for section section:Breadcrumb */
.page-disclaimer #section-breadcrumb .container{
    background-color: var(--bg-main);
  }
  .page-disclaimer .breadcrumb-container{
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 16px 20px 0;
    font-size: 12px;
  }
  .page-disclaimer .breadcrumb-link{
    text-decoration: none;
  }
  .page-disclaimer .breadcrumb-link:hover{
    text-decoration: underline;
  }
  .page-disclaimer .breadcrumb-icon{
    width: 12px;
    height: 12px;
  }

/* CSS for section section:Hero */
.page-disclaimer #section-hero .container{
    background-color: var(--bg-main);
    padding-bottom: 20px;
  }
  .page-disclaimer .hero-text-group{
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 20px 0;
  }
  .page-disclaimer .hero-subtitle{
    font-size: 12px;
    font-weight: 700;
  letter-spacing: 0.6px;
}
  .page-disclaimer .hero-title{
    font-size: 26px;
    font-weight: 700;
    line-height: 34px;
    margin: 0;
  }
  .page-disclaimer .hero-desc{
    font-size: 14px;
    margin: 0;
    line-height: 22px;
  }
  .page-disclaimer .hero-date-badge{
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: var(--bg-white);
    padding: 6.5px 10px;
    border-radius: 8px;
    margin: 16px 0 0 20px;
  }
  .page-disclaimer .date-icon{
    width: 13px;
    height: 13px;
  }
  .page-disclaimer .date-text{
    font-size: 11px;
  line-height: 14.98px;
}

/* CSS for section section:TableOfContents */
.page-disclaimer #section-toc .container{
    background-color: var(--bg-main);
    padding: 0 20px;
  }
  .page-disclaimer .toc-card{
    background-color: var(--bg-white);
    border-radius: 16px;
    padding: 20px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 11px;
  }
  .page-disclaimer .toc-title{
    font-size: 12px;
    font-weight: 700;
    margin: 0;
  letter-spacing: 0.6px;
}
  .page-disclaimer .toc-list{
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
  }
  .page-disclaimer .toc-item{
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 8px 0;
    border-bottom: 1px solid var(--border-light);
  }
  .page-disclaimer .toc-item:last-child{
    border-bottom: none;
  }
  .page-disclaimer .toc-num{
    font-size: 13px;
    font-weight: 600;
    min-width: 16px;
  }
  .page-disclaimer .toc-link{
    font-size: 13px;
    text-decoration: none;
    font-weight: 400;
  }
  .page-disclaimer .toc-link:hover{
    text-decoration: underline;
  }

/* CSS for section section:MainContent */
.page-disclaimer #section-content .container{
    background-color: var(--bg-main);
    padding: 32px 20px 48px;
  }
  .page-disclaimer .content-container{
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .page-disclaimer .article-block{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-disclaimer .article-header{
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }
  .page-disclaimer .article-num{
    font-size: 16px;
    font-weight: 700;
    line-height: 23px;
    min-width: 14px;
  }
  .page-disclaimer .article-title{
    font-size: 16px;
    font-weight: 700;
    margin: 0;
    line-height: 23px;
  }
  .page-disclaimer .article-desc{
    font-size: 13px;
    margin: 0;
    line-height: 21px;
    padding-left: 24px;
  }
  .page-disclaimer .contact-icon{
    width: 14px;
    height: 14px;
    margin-top: 2px;
  }
  .page-disclaimer .link-col{
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-disclaimer .partners-title{
    font-size: 12px;
    font-weight: 600;
    margin: 0;
  }
  .page-disclaimer .partners-logos{
    display: flex;
    gap: 12px;
    align-items: center;
  }
  .page-disclaimer .partner-logo{
    height: 40px;
    width: auto;
    border-radius: 5px;
  }
  .page-disclaimer .bottom-link{
    font-size: 11px;
    text-decoration: none;
  font-weight: 500;
}
  .page-disclaimer .bottom-link:hover{
    text-decoration: underline;
  }
/* ---- Footer ---- */
.page-disclaimer .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-disclaimer .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-disclaimer .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-disclaimer .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-disclaimer .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-disclaimer .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-disclaimer .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-disclaimer .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-disclaimer .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-disclaimer .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-disclaimer .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-disclaimer .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-disclaimer .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-disclaimer .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-disclaimer .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-disclaimer .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-disclaimer .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-disclaimer .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-disclaimer .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-disclaimer .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-disclaimer .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-disclaimer .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-breadcrumb">
        <div className="container breadcrumb-container">
          <a href="#" className="breadcrumb-link text-light">Beranda</a>
          <img src="/images/12_27045.svg" alt=">" className="breadcrumb-icon" />
          <span className="breadcrumb-current text-blue">Disclaimer</span>
        </div>
      </section>
      <section id="section-hero">
        <div className="container hero-container">
          <div className="hero-text-group">
            <span className="hero-subtitle text-blue">Disclaimer</span>
            <h1 className="hero-title text-blue">Disclaimer</h1>
            <p className="hero-desc text-gray">Harap baca penjelasan berikut sebelum menggunakan layanan Sentra.</p>
          </div>
          <div className="hero-date-badge">
            <img src="/images/12_27057.svg" alt="Calendar" className="date-icon" />
            <span className="date-text text-gray">Terakhir diperbarui 1 Desember 2026</span>
          </div>
        </div>
      </section>
      <section id="section-toc">
        <div className="container toc-container">
          <div className="toc-card">
            <h2 className="toc-title text-blue">DAFTAR ISI</h2>
            <ul className="toc-list">
              <li className="toc-item">
                <span className="toc-num text-light">1.</span>
                <a href="#article-1" className="toc-link text-body">Penasehat investasi</a>
              </li>
              <li className="toc-item">
                <span className="toc-num text-light">2.</span>
                <a href="#article-2" className="toc-link text-body">Konten untuk edukasi</a>
              </li>
              <li className="toc-item">
                <span className="toc-num text-light">3.</span>
                <a href="#article-3" className="toc-link text-body">Akun demo</a>
              </li>
              <li className="toc-item">
                <span className="toc-num text-light">4.</span>
                <a href="#article-4" className="toc-link text-body">Risiko perdagangan</a>
              </li>
              <li className="toc-item">
                <span className="toc-num text-light">5.</span>
                <a href="#article-5" className="toc-link text-body">Harga dan data</a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="section-content">
        <div className="container content-container">
    
          <article id="article-1" className="article-block">
            <div className="article-header">
              <span className="article-num text-blue">1.</span>
              <h3 className="article-title text-dark">Bukan pialang atau penasihat investasi</h3>
            </div>
            <p className="article-desc text-gray">Sentra bukan pialang berjangka penasehat investasi</p>
          </article>

          <article id="article-2" className="article-block">
            <div className="article-header">
              <span className="article-num text-blue">2.</span>
              <h3 className="article-title text-dark">Konten untuk edukasi</h3>
            </div>
            <p className="article-desc text-gray">Semua materi, artikel, webinar, dan jawaban pengajar AI dibuat untuk tujuan edukasi, bukan ajakan atau saran investasi.</p>
          </article>

          <article id="article-3" className="article-block">
            <div className="article-header">
              <span className="article-num text-blue">3.</span>
              <h3 className="article-title text-dark">Akun demo</h3>
            </div>
            <p className="article-desc text-gray">Hasil latihan di akun demo tidak menjamin hasil yang sama di pasar sebenarnya.</p>
          </article>

          <article id="article-4" className="article-block">
            <div className="article-header">
              <span className="article-num text-blue">4.</span>
              <h3 className="article-title text-dark">Risiko perdagangan</h3>
            </div>
            <p className="article-desc text-gray">Perdagangan komoditi di pasar sebenarnya memiliki risiko tinggi, termasuk kemungkinan kehilangan seluruh dana.</p>
          </article>

          <article id="article-5" className="article-block">
            <div className="article-header">
              <span className="article-num text-blue">5.</span>
              <h3 className="article-title text-dark">Harga dan data</h3>
            </div>
            <p className="article-desc text-gray">Harga yang ditampilkan dapat berupa ilustrasi atau data tertunda dan tidak selalu sama dengan harga pasar.</p>
          </article>

        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5544.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5551.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5556.svg" alt="Email" />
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
