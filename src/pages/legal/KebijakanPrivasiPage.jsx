export default function KebijakanPrivasiPage() {
  return (
    <div className="page page-kebijakan-privasi">
      <style>{`
/* ---- global (scoped under .page-kebijakan-privasi) ---- */
.page-kebijakan-privasi{
    font-family: 'Noto Sans', sans-serif;
    margin: 0;
    padding: 0;
    background-color: #f5f7fa;
    color: #1e293b;
    display: flex;
    flex-direction: column;
    align-items: center;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}
.page-kebijakan-privasi *{
    box-sizing: border-box;
}
.page-kebijakan-privasi a{
    text-decoration: none;
    color: inherit;
}
/* ---- sections (scoped under .page-kebijakan-privasi) ---- */

/* CSS for section section:Breadcrumb */
.page-kebijakan-privasi #section-breadcrumb{
    max-width: 412px;
    width: 100%;
    background-color: #f5f7fa;
}
.page-kebijakan-privasi .breadcrumb{
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 16px 20px 0;
    font-size: 14px;
}
.page-kebijakan-privasi .breadcrumb a{
    text-decoration: none;
}
.page-kebijakan-privasi .breadcrumb .home{
    color: #94a3b8;
  font-size: 12px;
}
.page-kebijakan-privasi .breadcrumb .current{
    color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}
.page-kebijakan-privasi .breadcrumb img{
    width: 12px;
    height: 12px;
}

/* CSS for section section:Hero */
.page-kebijakan-privasi #section-hero{
    max-width: 412px;
    width: 100%;
    background-color: #f5f7fa;
}
.page-kebijakan-privasi .hero{
    padding: 12px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.page-kebijakan-privasi .hero-eyebrow{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
  letter-spacing: 0.6px;
}
.page-kebijakan-privasi .hero-title{
    font-size: 26px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
    line-height: 34px;
}
.page-kebijakan-privasi .hero-desc{
    color: #64748b;
    font-size: 14px;
    line-height: 22px;
    margin: 0;
}
.page-kebijakan-privasi .hero-date{
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: #ffffff;
    padding: 6.5px 10px;
    border-radius: 8px;
    margin: 20px 20px 0;
}
.page-kebijakan-privasi .hero-date img{
    width: 13px;
    height: 13px;
}
.page-kebijakan-privasi .hero-date span{
    color: #64748b;
    font-size: 11px;
}

/* CSS for section section:TOC */
.page-kebijakan-privasi #section-toc{
    max-width: 412px;
    width: 100%;
    padding: 20px;
    background-color: #f5f7fa;
}
.page-kebijakan-privasi .toc-card{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 20px 16px;
    display: flex;
    flex-direction: column;
    gap: 11px;
}
.page-kebijakan-privasi .toc-title{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.6px;
}
.page-kebijakan-privasi .toc-list{
    display: flex;
    flex-direction: column;
}
.page-kebijakan-privasi .toc-item{
    display: flex;
    gap: 10px;
    padding: 8px 0;
    border-bottom: 1px solid #e8edf3;
    text-decoration: none;
    align-items: flex-start;
}
.page-kebijakan-privasi .toc-item:last-child{
    border-bottom: none;
}
.page-kebijakan-privasi .toc-number{
    color: #94a3b8;
    font-size: 13px;
    width: 20px;
    flex-shrink: 0;
  font-weight: 600;
}
.page-kebijakan-privasi .toc-text{
    color: #1e293b;
    font-size: 13px;
}

/* CSS for section section:Content */
.page-kebijakan-privasi #section-content{
    max-width: 412px;
    width: 100%;
    padding: 12px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 32px;
    background-color: #f5f7fa;
}
.page-kebijakan-privasi .content-block{
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.page-kebijakan-privasi .content-heading{
    display: flex;
    gap: 10px;
    align-items: flex-start;
}
.page-kebijakan-privasi .content-heading-num{
    color: #2563eb;
    font-size: 16px;
    font-weight: 700;
    line-height: 23px;
    width: 14px;
    flex-shrink: 0;
}
.page-kebijakan-privasi .content-heading-text{
    color: #0f172a;
    font-size: 16px;
    font-weight: 700;
    margin: 0;
    line-height: 23px;
}
.page-kebijakan-privasi .content-text{
    color: #64748b;
    font-size: 13px;
    line-height: 21px;
    margin: 0;
}
.page-kebijakan-privasi .custom-list{
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-left: 0;
    margin: 0;
    list-style: none;
}
.page-kebijakan-privasi .custom-list li{
    display: flex;
    align-items: flex-start;
    gap: 10px;
}
.page-kebijakan-privasi .custom-list li::before{
    content: '';
    display: block;
    width: 5px;
    height: 5px;
    background-color: #2563eb;
    border-radius: 2.5px;
    margin-top: 8px;
    flex-shrink: 0;
}
.page-kebijakan-privasi .custom-list-text{
    color: #64748b;
    font-size: 13px;
    line-height: 20px;
}
/* ---- Footer ---- */
.page-kebijakan-privasi .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-kebijakan-privasi .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-kebijakan-privasi .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-kebijakan-privasi .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-kebijakan-privasi .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-kebijakan-privasi .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-kebijakan-privasi .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-kebijakan-privasi .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-kebijakan-privasi .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-kebijakan-privasi .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-kebijakan-privasi .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-kebijakan-privasi .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-kebijakan-privasi .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-kebijakan-privasi .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-kebijakan-privasi .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-kebijakan-privasi .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-kebijakan-privasi .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-kebijakan-privasi .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-kebijakan-privasi .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-kebijakan-privasi .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-kebijakan-privasi .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-kebijakan-privasi .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-breadcrumb">
          <nav className="breadcrumb">
              <a href="#" className="home">Beranda</a>
              <img src="/images/11_23392.svg" alt=">" />
              <span className="current">Kebijakan Privasi</span>
          </nav>
      </section>
      <section id="section-hero">
          <div className="hero">
              <span className="hero-eyebrow">Kebijakan Privasi</span>
              <h1 className="hero-title">Kebijakan Privasi</h1>
              <p className="hero-desc">Kami menghargai privasimu. Halaman ini menjelaskan data apa yang kami kumpulkan dan bagaimana kami menggunakannya.</p>
          </div>
          <div className="hero-date">
              <img src="/images/11_23404.svg" alt="Calendar" />
              <span>Terakhir diperbarui 1 Desember 2026</span>
          </div>
      </section>
      <section id="section-toc">
          <div className="toc-card">
              <div className="toc-title">DAFTAR ISI</div>
              <div className="toc-list">
                  <a href="#content-1" className="toc-item">
                      <span className="toc-number">1.</span>
                      <span className="toc-text">Data yang kami kumpulkan</span>
                  </a>
                  <a href="#content-2" className="toc-item">
                      <span className="toc-number">2.</span>
                      <span className="toc-text">Cara kami menggunakan data</span>
                  </a>
                  <a href="#content-3" className="toc-item">
                      <span className="toc-number">3.</span>
                      <span className="toc-text">Berbagi data dengan pihak lain</span>
                  </a>
                  <a href="#content-4" className="toc-item">
                      <span className="toc-number">4.</span>
                      <span className="toc-text">Keamanan data</span>
                  </a>
                  <a href="#content-5" className="toc-item">
                      <span className="toc-number">5.</span>
                      <span className="toc-text">Hak kamu</span>
                  </a>
                  <a href="#content-6" className="toc-item">
                      <span className="toc-number">6.</span>
                      <span className="toc-text">Perubahan kebijakan</span>
                  </a>
              </div>
          </div>
      </section>
      <section id="section-content">
          <div className="content-block" id="content-1">
              <div className="content-heading">
                  <span className="content-heading-num">1.</span>
                  <h2 className="content-heading-text">Data yang kami kumpulkan</h2>
              </div>
              <p className="content-text">Kami mengumpulkan data yang kamu berikan saat mendaftar dan menggunakan Sentra, antara lain:</p>
              <ul className="custom-list">
                  <li><span className="custom-list-text">Nama, username, email, dan nomor ponsel.</span></li>
                  <li><span className="custom-list-text">Aktivitas belajar dan riwayat latihan di akun demo.</span></li>
                  <li><span className="custom-list-text">Informasi perangkat dan cara kamu menggunakan aplikasi.</span></li>
              </ul>
          </div>

          <div className="content-block" id="content-2">
              <div className="content-heading">
                  <span className="content-heading-num">2.</span>
                  <h2 className="content-heading-text">Cara kami menggunakan data</h2>
              </div>
              <ul className="custom-list">
                  <li><span className="custom-list-text">Membuat dan mengelola akun kamu.</span></li>
                  <li><span className="custom-list-text">Menyesuaikan materi belajar dengan perkembanganmu.</span></li>
                  <li><span className="custom-list-text">Mengirim informasi penting terkait layanan.</span></li>
                  <li><span className="custom-list-text">Meningkatkan kualitas dan keamanan platform.</span></li>
              </ul>
          </div>

          <div className="content-block" id="content-3">
              <div className="content-heading">
                  <span className="content-heading-num">3.</span>
                  <h2 className="content-heading-text">Berbagi data dengan pihak lain</h2>
              </div>
              <p className="content-text">Kami tidak menjual data pribadimu. Data hanya dibagikan kepada mitra yang membantu operasional layanan, dan hanya sebatas yang diperlukan.</p>
          </div>

          <div className="content-block" id="content-4">
              <div className="content-heading">
                  <span className="content-heading-num">4.</span>
                  <h2 className="content-heading-text">Keamanan data</h2>
              </div>
              <p className="content-text">Kami menjaga data dengan langkah keamanan yang wajar, termasuk enkripsi dan pembatasan akses.</p>
          </div>

          <div className="content-block" id="content-5">
              <div className="content-heading">
                  <span className="content-heading-num">5.</span>
                  <h2 className="content-heading-text">Hak kamu</h2>
              </div>
              <ul className="custom-list">
                  <li><span className="custom-list-text">Melihat dan memperbarui data pribadimu.</span></li>
                  <li><span className="custom-list-text">Meminta penghapusan akun dan data.</span></li>
                  <li><span className="custom-list-text">Berhenti menerima email informasi kapan saja.</span></li>
              </ul>
          </div>

          <div className="content-block" id="content-6">
              <div className="content-heading">
                  <span className="content-heading-num">6.</span>
                  <h2 className="content-heading-text">Perubahan kebijakan</h2>
              </div>
              <p className="content-text">Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan penting akan kami informasikan lewat email atau aplikasi.</p>
          </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5366.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5373.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5378.svg" alt="Email" />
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
