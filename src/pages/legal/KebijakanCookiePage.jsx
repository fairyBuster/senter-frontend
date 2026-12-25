export default function KebijakanCookiePage() {
  return (
    <div className="page page-kebijakan-cookie">
      <style>{`
/* ---- global (scoped under .page-kebijakan-cookie) ---- */
.page-kebijakan-cookie{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e5e5e5;
  display: flex;
  justify-content: center;
}

.page-kebijakan-cookie .app-container{
  width: 100%;
  max-width: 414px;
  background-color: #f5f7fa;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

.page-kebijakan-cookie a{
  text-decoration: none;
  color: inherit;
}

.page-kebijakan-cookie ul, .page-kebijakan-cookie ol{
  margin: 0;
  padding: 0;
  list-style: none;
}

.page-kebijakan-cookie h1, .page-kebijakan-cookie h2, .page-kebijakan-cookie h3, .page-kebijakan-cookie h4, .page-kebijakan-cookie h5, .page-kebijakan-cookie h6, .page-kebijakan-cookie p{
  margin: 0;
  font-weight: 600;
  line-height: 17px;
}

.page-kebijakan-cookie *{
  box-sizing: border-box;
}

.page-kebijakan-cookie .text-blue{ color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}
.page-kebijakan-cookie .text-slate{ color: #64748b; }
.page-kebijakan-cookie .text-dark{ color: #0f172a; }
.page-kebijakan-cookie .text-gray{ color: #94a3b8;
  font-size: 12px;
}
/* ---- sections (scoped under .page-kebijakan-cookie) ---- */

/* CSS for section section:Breadcrumb */
.page-kebijakan-cookie #section-breadcrumb .app-container{
  background-color: transparent;
  box-shadow: none;
  min-height: auto;
}
.page-kebijakan-cookie .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 15px 20px 0;
  font-size: 14px;
}

/* CSS for section section:PageHeader */
.page-kebijakan-cookie #section-page-header .app-container{
  background-color: transparent;
  box-shadow: none;
  min-height: auto;
}
.page-kebijakan-cookie .page-header{
  padding: 1px 20px 0;
  display: flex;
  flex-direction: column;
}
.page-kebijakan-cookie .header-content{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-kebijakan-cookie .subtitle{
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: #2563eb;
}
.page-kebijakan-cookie .title{
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: 0px;
  line-height: 34px;
}
.page-kebijakan-cookie .description{
  font-size: 14px;
  line-height: 22px;
  margin-top: 2px;
  font-weight: 400;
}
.page-kebijakan-cookie .last-updated{
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: #ffffff;
  padding: 6.5px 10px;
  border-radius: 8px;
  align-self: flex-start;
  margin-top: 13px;
}
.page-kebijakan-cookie .last-updated span{
  font-size: 11px;
}

/* CSS for section section:TableOfContents */
.page-kebijakan-cookie #section-toc .app-container{
  background-color: transparent;
  box-shadow: none;
  min-height: auto;
}
.page-kebijakan-cookie .toc-wrapper{
  padding: 20px 20px 0;
}
.page-kebijakan-cookie .toc-card{
  background-color: #ffffff;
  border-radius: 16px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.page-kebijakan-cookie .toc-title{
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.6px;
  line-height: 16.34px;
}
.page-kebijakan-cookie .toc-list{
  display: flex;
  flex-direction: column;
}
.page-kebijakan-cookie .toc-list li{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #e8edf3;
}
.page-kebijakan-cookie .toc-list li:last-child{
  border-bottom: none;
}
.page-kebijakan-cookie .toc-num{
  color: #94a3b8;
  width: 20px;
  font-size: 13px;
  font-weight: 600;
}
.page-kebijakan-cookie .toc-link{
  color: #1e293b;
  font-size: 13px;
  font-weight: 400;
}

/* CSS for section section:Content */
.page-kebijakan-cookie #section-content .app-container{
  background-color: transparent;
  box-shadow: none;
  min-height: auto;
}
.page-kebijakan-cookie .content-wrapper{
  padding: 32px 20px 93px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.page-kebijakan-cookie .article-block{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-kebijakan-cookie .article-heading{
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.page-kebijakan-cookie .heading-num{
  font-size: 16px;
  font-weight: 700;
  line-height: 23px;
  width: 14px;
}
.page-kebijakan-cookie .heading-text{
  font-size: 16px;
  font-weight: 700;
  line-height: 23px;
}
.page-kebijakan-cookie .article-text{
  font-size: 13px;
  line-height: 21px;
  font-weight: 400;
}
.page-kebijakan-cookie .custom-list{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-kebijakan-cookie .custom-list li{
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.page-kebijakan-cookie .bullet-square{
  width: 5px;
  height: 5px;
  background-color: #2563eb;
  border-radius: 2.5px;
  margin-top: 8px;
  flex-shrink: 0;
}
.page-kebijakan-cookie .custom-list p{
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
}
.page-kebijakan-cookie .col-title{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 4px;
}
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-kebijakan-cookie{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-kebijakan-cookie > section:not(#section-bottom-nav){ width: 100%; max-width: 414px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-kebijakan-cookie > section .app-container{ min-height: 0; }
/* ---- Footer ---- */
.page-kebijakan-cookie .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-kebijakan-cookie .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-kebijakan-cookie .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-kebijakan-cookie .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-kebijakan-cookie .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-kebijakan-cookie .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-kebijakan-cookie .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-kebijakan-cookie .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-kebijakan-cookie .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-kebijakan-cookie .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-kebijakan-cookie .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-kebijakan-cookie .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-kebijakan-cookie .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-kebijakan-cookie .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-kebijakan-cookie .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-kebijakan-cookie .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-kebijakan-cookie .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-kebijakan-cookie .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-kebijakan-cookie .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-kebijakan-cookie .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-kebijakan-cookie .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 14.98px;
  color: #5f6372;
}
.page-kebijakan-cookie .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-breadcrumb">
        <div className="app-container">
          <div className="breadcrumb">
            <a href="#" className="text-gray">Beranda</a>
            <img src="/images/12_26857.svg" alt=">" />
            <a href="#" className="text-blue">Kebijakan Cookie</a>
          </div>
        </div>
      </section>
      <section id="section-page-header">
        <div className="app-container">
          <div className="page-header">
            <div className="header-content">
              <span className="subtitle text-blue">KEBIJAKAN COOKIE</span>
              <h1 className="title text-dark">Kebijakan Cookie</h1>
              <p className="description text-slate">Penjelasan tentang cookie yang kami gunakan<br />dan cara kamu mengaturnya.</p>
            </div>
            <div className="last-updated">
              <img src="/images/12_26869.svg" alt="Info" />
              <span className="text-slate">Terakhir diperbarui 1 Desember 2026</span>
            </div>
          </div>
        </div>
      </section>
      <section id="section-toc">
        <div className="app-container">
          <div className="toc-wrapper">
            <div className="toc-card">
              <h3 className="toc-title text-blue">DAFTAR ISI</h3>
              <ol className="toc-list">
                <li>
                  <span className="toc-num">1.</span>
                  <a href="#section-1" className="toc-link">Apa itu cookie?</a>
                </li>
                <li>
                  <span className="toc-num">2.</span>
                  <a href="#section-2" className="toc-link">Jenis cookie yang kami gunakan</a>
                </li>
                <li>
                  <span className="toc-num">3.</span>
                  <a href="#section-3" className="toc-link">Cookie pihak ketiga</a>
                </li>
                <li>
                  <span className="toc-num">4.</span>
                  <a href="#section-4" className="toc-link">Mengatur cookie</a>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section id="section-content">
        <div className="app-container">
          <div className="content-wrapper">
            <article className="article-block" id="section-1">
              <div className="article-heading">
                <span className="heading-num text-blue">1.</span>
                <h2 className="heading-text text-dark">Apa itu cookie?</h2>
              </div>
              <p className="article-text text-slate">Cookie adalah file kecil yang disimpan di perangkatmu untuk membantu situs mengingat pengaturan dan aktivitasmu.</p>
            </article>

            <article className="article-block" id="section-2">
              <div className="article-heading">
                <span className="heading-num text-blue">2.</span>
                <h2 className="heading-text text-dark">Jenis cookie yang kami gunakan</h2>
              </div>
              <ul className="custom-list">
                <li>
                  <div className="bullet-square"></div>
                  <p className="text-slate">Cookie penting: agar kamu bisa masuk dan memakai fitur utama.</p>
                </li>
                <li>
                  <div className="bullet-square"></div>
                  <p className="text-slate">Cookie preferensi: menyimpan pengaturan seperti bahasa.</p>
                </li>
                <li>
                  <div className="bullet-square"></div>
                  <p className="text-slate">Cookie analitik: membantu kami memahami cara situs digunakan.</p>
                </li>
              </ul>
            </article>

            <article className="article-block" id="section-3">
              <div className="article-heading">
                <span className="heading-num text-blue">3.</span>
                <h2 className="heading-text text-dark">Cookie pihak ketiga</h2>
              </div>
              <p className="article-text text-slate">Beberapa layanan pendukung, seperti analitik, dapat memasang cookie sesuai kebijakan masing-masing.</p>
            </article>

            <article className="article-block" id="section-4">
              <div className="article-heading">
                <span className="heading-num text-blue">4.</span>
                <h2 className="heading-text text-dark">Mengatur cookie</h2>
              </div>
              <p className="article-text text-slate">Kamu dapat menghapus atau memblokir cookie lewat pengaturan browser. Beberapa fitur mungkin tidak berjalan normal jika cookie dinonaktifkan.</p>
            </article>
          </div>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5722.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5729.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5734.svg" alt="Email" />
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
