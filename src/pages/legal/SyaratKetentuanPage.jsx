export default function SyaratKetentuanPage() {
  return (
    <div className="page page-syarat-ketentuan">
      <style>{`
/* ---- global (scoped under .page-syarat-ketentuan) ---- */
.page-syarat-ketentuan *{
  box-sizing: border-box;
}
.page-syarat-ketentuan{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  background-color: #f5f7fa;
  color: #1e293b;
  max-width: 412px;
  min-height: 100vh;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
  overflow-x: hidden;
}
.page-syarat-ketentuan a{
  text-decoration: none;
  color: inherit;
}
.page-syarat-ketentuan h1, .page-syarat-ketentuan h2, .page-syarat-ketentuan h3, .page-syarat-ketentuan h4, .page-syarat-ketentuan h5, .page-syarat-ketentuan h6, .page-syarat-ketentuan p, .page-syarat-ketentuan ul, .page-syarat-ketentuan ol{
  margin: 0;
  padding: 0;
}
.page-syarat-ketentuan ul, .page-syarat-ketentuan ol{
  list-style: none;
}
/* ---- sections (scoped under .page-syarat-ketentuan) ---- */

/* CSS for section section:Breadcrumb */
.page-syarat-ketentuan #section-breadcrumb{
    padding: 16px 20px 0;
  }
  .page-syarat-ketentuan .breadcrumb{
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
  }
  .page-syarat-ketentuan .text-gray{
    color: #94a3b8;
  font-size: 12px;
}
  .page-syarat-ketentuan .text-blue{
    color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}
  .page-syarat-ketentuan .bc-icon{
    width: 12px;
    height: 12px;
  }

/* CSS for section section:Hero */
.page-syarat-ketentuan #section-hero{
    padding: 12px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-syarat-ketentuan .hero-header{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-syarat-ketentuan .hero-tag{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
  letter-spacing: 0.6px;
}
  .page-syarat-ketentuan .hero-title{
    color: #0f172a;
    font-size: 26px;
    font-weight: 700;
    line-height: 34px;
  }
  .page-syarat-ketentuan .hero-desc{
    color: #64748b;
    font-size: 14px;
    line-height: 22px;
  }
  .page-syarat-ketentuan .last-updated{
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: #ffffff;
    padding: 6px 10px;
    border-radius: 8px;
    align-self: flex-start;
    margin-top: 12px;
  }
  .page-syarat-ketentuan .lu-icon{
    width: 13px;
    height: 13px;
  }
  .page-syarat-ketentuan .lu-text{
    color: #64748b;
    font-size: 11px;
  }

/* CSS for section section:TableOfContents */
.page-syarat-ketentuan #section-toc{
    padding: 20px 20px 16px;
  }
  .page-syarat-ketentuan .toc-card{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 20px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 11px;
  }
  .page-syarat-ketentuan .toc-title{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.6px;
  }
  .page-syarat-ketentuan .toc-list{
    display: flex;
    flex-direction: column;
  }
  .page-syarat-ketentuan .toc-list li a{
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 8px 0;
    border-bottom: 1px solid #e8edf3;
  }
  .page-syarat-ketentuan .toc-list li:last-child a{
    border-bottom: none;
  }
  .page-syarat-ketentuan .toc-num{
    color: #94a3b8;
    font-size: 13px;
    width: 16px;
  font-weight: 600;
}
  .page-syarat-ketentuan .toc-text{
    color: #1e293b;
    font-size: 13px;
    font-weight: 400;
  }

/* CSS for section section:Content */
.page-syarat-ketentuan #section-content{
    padding: 16px 20px 32px;
  }
  .page-syarat-ketentuan .terms-article{
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .page-syarat-ketentuan .term-section{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-syarat-ketentuan .term-heading{
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 16px;
    font-weight: 600;
    line-height: 23px;
  }
  .page-syarat-ketentuan .term-num{
    color: #2563eb;
  font-weight: 700;
}
  .page-syarat-ketentuan .term-title{
    color: #0f172a;
  font-weight: 700;
}
  .page-syarat-ketentuan .term-text{
    color: #64748b;
    font-size: 13px;
    line-height: 21px;
  }
  .page-syarat-ketentuan .term-list{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-syarat-ketentuan .term-list li{
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }
  .page-syarat-ketentuan .bullet{
    width: 5px;
    height: 5px;
    background-color: #2563eb;
    border-radius: 2.5px;
    margin-top: 8px;
    flex-shrink: 0;
  }
  .page-syarat-ketentuan .term-list p{
    color: #64748b;
    font-size: 13px;
    line-height: 20px;
  }
  .page-syarat-ketentuan .contact-icon{
    width: 14px;
    height: 14px;
    margin-top: 2px;
    flex-shrink: 0;
  }
/* ---- Footer ---- */
.page-syarat-ketentuan .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-syarat-ketentuan .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-syarat-ketentuan .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-syarat-ketentuan .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-syarat-ketentuan .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-syarat-ketentuan .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-syarat-ketentuan .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-syarat-ketentuan .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-syarat-ketentuan .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-syarat-ketentuan .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-syarat-ketentuan .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-syarat-ketentuan .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-syarat-ketentuan .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-syarat-ketentuan .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-syarat-ketentuan .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-syarat-ketentuan .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-syarat-ketentuan .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-syarat-ketentuan .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-syarat-ketentuan .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-syarat-ketentuan .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-syarat-ketentuan .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-syarat-ketentuan .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-breadcrumb">
        <div className="breadcrumb">
          <span className="bc-item text-gray">Beranda</span>
          <img src="/images/11_22950.svg" alt="arrow" className="bc-icon" />
          <span className="bc-item text-blue">Syarat & Ketentuan</span>
        </div>
      </section>
      <section id="section-hero">
        <div className="hero-header">
          <span className="hero-tag">Syarat & Ketentuan</span>
          <h1 className="hero-title">Syarat & Ketentuan</h1>
          <p className="hero-desc">Dengan menggunakan Sentra, kamu menyetujui<br />syarat dan ketentuan berikut.</p>
        </div>
        <div className="last-updated">
          <img src="/images/11_22962.svg" alt="clock" className="lu-icon" />
          <span className="lu-text">Terakhir diperbarui 1 Desember 2026</span>
        </div>
      </section>
      <section id="section-toc">
        <div className="toc-card">
          <h3 className="toc-title">DAFTAR ISI</h3>
          <ol className="toc-list">
            <li>
              <a href="#content-1">
                <span className="toc-num">1.</span>
                <span className="toc-text">Tentang layanan</span>
              </a>
            </li>
            <li>
              <a href="#content-2">
                <span className="toc-num">2.</span>
                <span className="toc-text">Akun pengguna</span>
              </a>
            </li>
            <li>
              <a href="#content-3">
                <span className="toc-num">3.</span>
                <span className="toc-text">Akun demo</span>
              </a>
            </li>
            <li>
              <a href="#content-4">
                <span className="toc-num">4.</span>
                <span className="toc-text">Penggunaan yang dilarang</span>
              </a>
            </li>
            <li>
              <a href="#content-5">
                <span className="toc-num">5.</span>
                <span className="toc-text">Batasan tanggung jawab</span>
              </a>
            </li>
            <li>
              <a href="#content-6">
                <span className="toc-num">6.</span>
                <span className="toc-text">Penghentian akun</span>
              </a>
            </li>
          </ol>
        </div>
      </section>
      <section id="section-content">
        <article className="terms-article">
    
          <div className="term-section" id="content-1">
            <h2 className="term-heading">
              <span className="term-num">1.</span>
              <span className="term-title">Tentang layanan</span>
            </h2>
            <p className="term-text">Sentra adalah platform edukasi perdagangan komoditi yang menyediakan materi belajar, webinar, dan akun demo dengan dana virtual.</p>
          </div>

          <div className="term-section" id="content-2">
            <h2 className="term-heading">
              <span className="term-num">2.</span>
              <span className="term-title">Akun pengguna</span>
            </h2>
            <ul className="term-list">
              <li>
                <div className="bullet"></div>
                <p>Pengguna minimal berusia 21 tahun.</p>
              </li>
              <li>
                <div className="bullet"></div>
                <p>Data yang didaftarkan harus benar dan milik sendiri.</p>
              </li>
              <li>
                <div className="bullet"></div>
                <p>Kamu bertanggung jawab menjaga kerahasiaan kata sandi.</p>
              </li>
            </ul>
          </div>

          <div className="term-section" id="content-3">
            <h2 className="term-heading">
              <span className="term-num">3.</span>
              <span className="term-title">Akun demo</span>
            </h2>
            <p className="term-text">Seluruh transaksi di akun demo menggunakan dana virtual dan tidak dapat ditukar dengan uang sungguhan.</p>
          </div>

          <div className="term-section" id="content-4">
            <h2 className="term-heading">
              <span className="term-num">4.</span>
              <span className="term-title">Penggunaan yang dilarang</span>
            </h2>
            <ul className="term-list">
              <li>
                <div className="bullet"></div>
                <p>Menyalahgunakan platform untuk tindakan melanggar hukum.</p>
              </li>
              <li>
                <div className="bullet"></div>
                <p>Menyalin dan menyebarkan materi tanpa izin.</p>
              </li>
              <li>
                <div className="bullet"></div>
                <p>Mengganggu keamanan atau kinerja sistem.</p>
              </li>
            </ul>
          </div>

          <div className="term-section" id="content-5">
            <h2 className="term-heading">
              <span className="term-num">5.</span>
              <span className="term-title">Batasan tanggung jawab</span>
            </h2>
            <p className="term-text">Materi di Sentra bersifat edukasi. Kami tidak bertanggung jawab atas keputusan finansial yang kamu ambil di luar platform.</p>
          </div>

          <div className="term-section" id="content-6">
            <h2 className="term-heading">
              <span className="term-num">6.</span>
              <span className="term-title">Penghentian akun</span>
            </h2>
            <p className="term-text">Kami dapat menangguhkan atau menghentikan akun yang melanggar syarat dan ketentuan ini.</p>
          </div>

        </article>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5455.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5462.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5467.svg" alt="Email" />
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
