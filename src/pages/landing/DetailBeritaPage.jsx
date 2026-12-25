export default function DetailBeritaPage() {
  return (
    <div className="page page-detail-berita">
      <style>{`
/* ---- global (scoped under .page-detail-berita) ---- */
.page-detail-berita{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e5e5e5; /* Darker background outside the app container to show the mobile frame on desktop */
}

.page-detail-berita section{
  max-width: 412px;
  margin: 0 auto;
  width: 100%;
  background-color: #f5f7fa;
  position: relative;
  overflow: hidden;
}

.page-detail-berita *{
  box-sizing: border-box;
  font-size: 12px;
}

.page-detail-berita a{
  text-decoration: none;
  color: inherit;
}
/* ---- sections (scoped under .page-detail-berita) ---- */

/* CSS for section section:Hero */
.page-detail-berita #section-hero .hero-container{
    background-color: #ffffff;
    position: relative;
    width: 100%;
  }
  .page-detail-berita #section-hero .progress-track{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background-color: #eef2f7;
    z-index: 10;
  }
  .page-detail-berita #section-hero .progress-bar{
    width: 38%;
    height: 100%;
    background-color: #2563eb;
  }
  .page-detail-berita #section-hero .hero-banner{
    height: 420px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 100px;
  }
  .page-detail-berita #section-hero .placeholder-content{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    z-index: 1;
  }
  .page-detail-berita #section-hero .placeholder-content img{
    width: 36px;
    height: 36px;
    margin-bottom: 4px;
  }
  .page-detail-berita #section-hero .placeholder-text{
    color: #64748b;
    font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}
  .page-detail-berita #section-hero .placeholder-dim{
    color: #94a3b8;
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
  }
  .page-detail-berita #section-hero .gradient-overlay{
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 260px;
    background: linear-gradient(180deg, rgba(245,247,250,0) 0%, rgba(245,247,250,0.85) 55%, #f5f7fa 100%);
    z-index: 2;
  }
  .page-detail-berita #section-hero .hero-text{
    position: absolute;
    bottom: 24px;
    left: 20px;
    right: 20px;
    z-index: 3;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-detail-berita #section-hero .category{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    letter-spacing: 1.2px;
    text-transform: uppercase;
  }
  .page-detail-berita #section-hero .title{
    color: #0f172a;
    font-size: 32px;
    font-weight: 700;
    margin: 0;
    line-height: 36px;
    letter-spacing: -0.6px;
  }

/* CSS for section section:ArticleMeta */
.page-detail-berita #section-article-meta{
    background-color: #f5f7fa;
    padding: 0 20px;
  }
  .page-detail-berita #section-article-meta .meta-container{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 0;
    border-top: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
  }
  .page-detail-berita #section-article-meta .meta-item{
    color: #64748b;
    font-size: 11px;
    font-weight: 600;
  letter-spacing: 0.6px;
  line-height: 14.98px;
}

/* CSS for section section:ArticleContent */
.page-detail-berita #section-article-content{
    background-color: #f5f7fa;
  }
  .page-detail-berita #section-article-content .content-container{
    padding: 24px 20px 32px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .page-detail-berita #section-article-content .drop-cap-wrapper{
    display: flex;
    flex-direction: column;
  }
  .page-detail-berita #section-article-content .drop-cap-first-line{
    display: flex;
    align-items: flex-start;
  }
  .page-detail-berita #section-article-content .drop-cap{
    font-size: 64px;
    line-height: 28px;
    color: #0f172a;
    font-weight: 500;
    margin-right: 6px;
    margin-top: 4px;
  }
  .page-detail-berita #section-article-content .first-line-text{
    font-size: 18px;
    font-weight: 500;
    color: #0f172a;
    line-height: 28px;
  }
  .page-detail-berita #section-article-content .rest-of-para{
    font-size: 18px;
    font-weight: 500;
    color: #0f172a;
    line-height: 28px;
    margin: 0;
  }
  .page-detail-berita #section-article-content .standard-para{
    font-size: 15px;
    font-weight: 400;
    color: #334155;
    line-height: 26px;
    margin: 0;
  }
  .page-detail-berita #section-article-content .blockquote-wrapper{
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 8px 0;
  }
  .page-detail-berita #section-article-content .quote-icon{
    font-size: 54px;
    color: #2563eb;
    font-weight: 700;
    line-height: 40px;
  }
  .page-detail-berita #section-article-content .quote-text{
    font-size: 22px;
    color: #0f172a;
    font-weight: 700;
    line-height: 30px;
    letter-spacing: -0.3px;
    margin: 0;
  }
  .page-detail-berita #section-article-content .numbered-section{
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 8px;
  }
  .page-detail-berita #section-article-content .section-header{
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .page-detail-berita #section-article-content .section-num{
    color: #2563eb;
    font-weight: 700;
    font-size: 12px;
    line-height: 16.34px;
  }
  .page-detail-berita #section-article-content .section-title{
    color: #0f172a;
    font-size: 20px;
    font-weight: 700;
    margin: 0;
    line-height: 26px;
  }
/* ---- Footer ---- */
.page-detail-berita .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1088px;
}
.page-detail-berita .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-detail-berita .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-detail-berita .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-detail-berita .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-detail-berita .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-detail-berita .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-detail-berita .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-detail-berita .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-detail-berita .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-detail-berita .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-detail-berita .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-detail-berita .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-detail-berita .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-detail-berita .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-detail-berita .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-detail-berita .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-detail-berita .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-detail-berita .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-detail-berita .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-detail-berita .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-detail-berita .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-hero">
        <div className="hero-container">
          <div className="progress-track">
            <div className="progress-bar"></div>
          </div>
          <div className="hero-banner">
            <div className="placeholder-content">
              <img src="/images/11_21200.svg" alt="Image Placeholder Icon" />
              <span className="placeholder-text">Tempat gambar</span>
              <span className="placeholder-dim">360 × 420 px</span>
            </div>
            <div className="gradient-overlay"></div>
            <div className="hero-text">
              <span className="category">ANALISIS</span>
              <h1 className="title">Memahami siklus<br />harga minyak</h1>
            </div>
          </div>
        </div>
      </section>
      <section id="section-article-meta">
        <div className="meta-container">
          <span className="meta-item">8 DES 2026</span>
          <span className="meta-item">8 MENIT BACA</span>
        </div>
      </section>
      <section id="section-article-content">
        <div className="content-container">
          <div className="drop-cap-wrapper">
            <div className="drop-cap-first-line">
              <span className="drop-cap">H</span>
              <span className="first-line-text">arga minyak adalah salah satu<br />yang paling sering bergerak di</span>
            </div>
            <p className="rest-of-para">pasar komoditi. Memahami penyebabnya membantumu membaca pasar dengan lebih tenang.</p>
          </div>
    
          <p className="standard-para">Secara sederhana, harga minyak dipengaruhi oleh keseimbangan antara pasokan dan permintaan. Saat pasokan berkurang sementara permintaan tetap tinggi, harga cenderung naik.</p>
    
          <div className="blockquote-wrapper">
            <span className="quote-icon">“</span>
            <p className="quote-text">Harga tinggi mendorong produksi naik, lalu pasokan yang melimpah menekan harga turun.</p>
          </div>
    
          <div className="numbered-section">
            <div className="section-header">
              <span className="section-num">01</span>
              <h2 className="section-title">Kenapa disebut siklus?</h2>
            </div>
            <p className="standard-para">Pola naik dan turun ini bisa terus berulang. Karena itu, harga minyak jarang bergerak lurus ke satu arah dalam waktu lama.</p>
          </div>
    
          <div className="numbered-section">
            <div className="section-header">
              <span className="section-num">02</span>
              <h2 className="section-title">Dampaknya ke komoditi lain</h2>
            </div>
            <p className="standard-para">Minyak dipakai untuk transportasi dan produksi, sehingga perubahan harganya bisa ikut memengaruhi komoditi lain seperti hasil pertanian.</p>
          </div>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_4743.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4750.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_4755.svg" alt="Email" />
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
