export default function KebijakanKontenPage() {
  return (
    <div className="page page-kebijakan-konten">
      <style>{`
/* ---- global (scoped under .page-kebijakan-konten) ---- */
.page-kebijakan-konten{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e5e5e5;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.page-kebijakan-konten *{
  box-sizing: border-box;
}
.page-kebijakan-konten a{
  text-decoration: none;
  color: inherit;
}
.page-kebijakan-konten .footer-section h4, .page-kebijakan-konten .footer-section p{
  margin: 0;
}

.page-kebijakan-konten section{
  max-width: 412px;
  width: 100%;
  margin: 0 auto;
  background-color: #f5f7fa;
}
/* ---- sections (scoped under .page-kebijakan-konten) ---- */

/* CSS for section section:Header */
.page-kebijakan-konten #section-header{
    padding: 16px 20px 0;
  }
  .page-kebijakan-konten .header-container{
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .page-kebijakan-konten .breadcrumb{
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    line-height: 16.34px;
  }
  .page-kebijakan-konten .breadcrumb-item{
    font-weight: 400;
    line-height: 16.34px;
  }
  .page-kebijakan-konten .breadcrumb-icon{
    width: 12px;
    height: 12px;
  }
  .page-kebijakan-konten .text-gray{ color: #94a3b8; }
  .page-kebijakan-konten .text-blue{ color: #2563eb;
  font-weight: 600;
}
  .page-kebijakan-konten .breadcrumb-item.text-blue{ font-weight: 600; }
  .page-kebijakan-konten .header-titles{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-kebijakan-konten .header-titles .subtitle{
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    letter-spacing: 0.6px;
    text-transform: uppercase;
  color: #2563eb;
}
  .page-kebijakan-konten .header-titles .title{
    font-size: 26px;
    font-weight: 700;
    line-height: 34px;
    margin: 0;
    color: #0f172a;
}
  .page-kebijakan-konten .header-titles .description{
    font-size: 14px;
    font-weight: 400;
    color: #64748b;
    margin: 0;
    line-height: 22px;
  }
  .page-kebijakan-konten .last-updated-badge{
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #ffffff;
    padding: 6px 10px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
    color: #64748b;
    align-self: flex-start;
  }
  .page-kebijakan-konten .calendar-icon{
    width: 13px;
    height: 13px;
  }

/* CSS for section section:TOC */
.page-kebijakan-konten #section-toc{
    padding: 24px 20px;
  }
  .page-kebijakan-konten .toc-card{
    background: #ffffff;
    border-radius: 16px;
    padding: 20px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-kebijakan-konten .toc-title{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    margin: 0;
  letter-spacing: 0.6px;
}
  .page-kebijakan-konten .toc-list{
    display: flex;
    flex-direction: column;
  }
  .page-kebijakan-konten .toc-item{
    display: flex;
    gap: 10px;
    padding: 8.5px 0;
    border-bottom: 1px solid #e8edf3;
    text-decoration: none;
    color: #1e293b;
    font-size: 13px;
    font-weight: 400;
    line-height: 17.71px;
  }
  .page-kebijakan-konten .toc-item:last-child{
    border-bottom: none;
    padding-bottom: 0;
  }
  .page-kebijakan-konten .toc-num{
    color: #94a3b8;
    width: 20px;
  font-size: 13px;
  font-weight: 600;
  line-height: 17.71px;
}

/* CSS for section section:Article */
.page-kebijakan-konten #section-article{
    padding: 0 20px 32px;
  }
  .page-kebijakan-konten .article-container{
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .page-kebijakan-konten .article-block{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-kebijakan-konten .article-heading{
    display: flex;
    gap: 10px;
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    line-height: 23px;
    color: #0f172a;
  }
  .page-kebijakan-konten .heading-num{
    color: #2563eb;
  font-weight: 700;
}
  .page-kebijakan-konten .article-p{
    margin: 0;
    color: #64748b;
    font-size: 13px;
    font-weight: 400;
    line-height: 21px;
  }
  .page-kebijakan-konten .custom-list{
    list-style: none;
    padding: 0;
    margin: 4px 0 0 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-kebijakan-konten .custom-list li{
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 13px;
    font-weight: 400;
    color: #64748b;
    line-height: 20px;
  }
  .page-kebijakan-konten .custom-list .bullet{
    width: 5px;
    height: 5px;
    background-color: #2563eb;
    border-radius: 2.5px;
    margin-top: 8px;
    flex-shrink: 0;
  }
  .page-kebijakan-konten .contact-icon{
    width: 14px;
    height: 14px;
    margin-top: 3px;
  }
  .page-kebijakan-konten .link-col{
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-kebijakan-konten .link-col h4{
    margin: 0;
    color: #0f172a;
    font-size: 13px;
    font-weight: 700;
  }
  .page-kebijakan-konten .link-col a{
    color: #0f172a;
    text-decoration: none;
    font-size: 14px;
  font-weight: 700;
}
  .page-kebijakan-konten .disclaimer-card{
    background: #ffffff;
    border-radius: 12px;
    padding: 20px 14px;
  }
  .page-kebijakan-konten .disclaimer-card p{
    margin: 0;
    color: #1e293b;
    font-size: 11px;
    line-height: 17px;
  font-weight: 600;
}
/* ---- Footer ---- */
.page-kebijakan-konten .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-kebijakan-konten .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-kebijakan-konten .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-kebijakan-konten .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-kebijakan-konten .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-kebijakan-konten .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-kebijakan-konten .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-kebijakan-konten .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-kebijakan-konten .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.71px;
  color: #0f172a;
  margin: 0 0 10px;
}
.page-kebijakan-konten .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-kebijakan-konten .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-kebijakan-konten .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
  color: #1e293b;
  margin: 0;
}
.page-kebijakan-konten .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-kebijakan-konten .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-kebijakan-konten .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-kebijakan-konten .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-kebijakan-konten .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-kebijakan-konten .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-kebijakan-konten .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-kebijakan-konten .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-kebijakan-konten .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 14.98px;
  color: #5f6372;
}
.page-kebijakan-konten .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  color: #94a3b8;
  text-align: center;
  margin: 0;
}
      `}</style>
      <section id="section-header">
        <div className="header-container">
          <div className="breadcrumb">
            <span className="breadcrumb-item text-gray">Beranda</span>
            <img src="/images/22_2084.svg" alt=">" className="breadcrumb-icon" />
            <span className="breadcrumb-item text-blue">Kebijakan Konten</span>
          </div>
          <div className="header-titles">
            <span className="subtitle text-blue">KEBIJAKAN KONTEN</span>
            <h1 className="title">Kebijakan Konten</h1>
            <p className="description">Aturan tentang konten yang dibuat oleh Sentra dan yang dibagikan pengguna di komunitas.</p>
          </div>
          <div className="last-updated-badge">
            <img src="/images/22_2096.svg" alt="Calendar" className="calendar-icon" />
            <span>Terakhir diperbarui 1 Desember 2026</span>
          </div>
        </div>
      </section>
      <section id="section-toc">
        <div className="toc-container">
          <div className="toc-card">
            <h3 className="toc-title">DAFTAR ISI</h3>
            <div className="toc-list">
              <a href="#article-1" className="toc-item">
                <span className="toc-num">1.</span>
                <span className="toc-text">Konten dari Sentra</span>
              </a>
              <a href="#article-2" className="toc-item">
                <span className="toc-num">2.</span>
                <span className="toc-text">Konten dari pengguna</span>
              </a>
              <a href="#article-3" className="toc-item">
                <span className="toc-num">3.</span>
                <span className="toc-text">Konten yang tidak diperbolehkan</span>
              </a>
              <a href="#article-4" className="toc-item">
                <span className="toc-num">4.</span>
                <span className="toc-text">Hak cipta</span>
              </a>
              <a href="#article-5" className="toc-item">
                <span className="toc-num">5.</span>
                <span className="toc-text">Pelaporan konten</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="section-article">
        <div className="article-container">
          <div className="article-block" id="article-1">
            <h2 className="article-heading">
              <span className="heading-num">1.</span>
              <span className="heading-text">Konten dari Sentra</span>
            </h2>
            <p className="article-p">Materi dan artikel disusun oleh tim edukasi dan ditinjau secara berkala agar tetap akurat dan mudah dipahami.</p>
          </div>
    
          <div className="article-block" id="article-2">
            <h2 className="article-heading">
              <span className="heading-num">2.</span>
              <span className="heading-text">Konten dari pengguna</span>
            </h2>
            <p className="article-p">Pengguna dapat berbagi pertanyaan dan diskusi di komunitas dengan tetap menjaga etika.</p>
          </div>
    
          <div className="article-block" id="article-3">
            <h2 className="article-heading">
              <span className="heading-num">3.</span>
              <span className="heading-text">Konten yang tidak diperbolehkan</span>
            </h2>
            <ul className="custom-list">
              <li>
                <div className="bullet"></div>
                <span>Ajakan investasi atau penawaran keuntungan pasti.</span>
              </li>
              <li>
                <div className="bullet"></div>
                <span>Ujaran kebencian, pelecehan, atau konten kasar.</span>
              </li>
              <li>
                <div className="bullet"></div>
                <span>Promosi atau tautan yang tidak relevan.</span>
              </li>
              <li>
                <div className="bullet"></div>
                <span>Informasi pribadi milik orang lain.</span>
              </li>
            </ul>
          </div>
    
          <div className="article-block" id="article-4">
            <h2 className="article-heading">
              <span className="heading-num">4.</span>
              <span className="heading-text">Hak cipta</span>
            </h2>
            <p className="article-p">Seluruh materi Sentra dilindungi hak cipta dan tidak boleh disalin untuk kepentingan komersial tanpa izin.</p>
          </div>
    
          <div className="article-block" id="article-5">
            <h2 className="article-heading">
              <span className="heading-num">5.</span>
              <span className="heading-text">Pelaporan konten</span>
            </h2>
            <p className="article-p">Jika menemukan konten yang melanggar, laporkan melalui halaman Laporkan Masalah.</p>
          </div>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5633.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5640.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5645.svg" alt="Email" />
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
