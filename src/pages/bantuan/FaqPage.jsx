export default function FaqPage() {
  return (
    <div className="page page-faq">
      <style>{`
/* ---- global (scoped under .page-faq) ---- */
.page-faq{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #ffffff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-faq *{
  box-sizing: border-box;
}

.page-faq a{
  text-decoration: none;
  color: inherit;
}
/* ---- sections (scoped under .page-faq) ---- */

/* CSS for section section:FAQ */
.page-faq .faq-section{
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
  padding-bottom: 20px;
  width: 100%;
}

.page-faq .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 16px 20px 0;
}

.page-faq .breadcrumb-item{
  font-size: 12px;
  color: #94a3b8;
}

.page-faq .breadcrumb-item.active{
  color: #94a3b8;
  font-weight: 600;
}

.page-faq .breadcrumb-separator{
  width: 12px;
  height: 12px;
}

.page-faq .faq-header{
  padding: 12px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-faq .faq-subtitle{
  font-size: 12px;
  color: #94a3b8;
  margin: 0;
  font-weight: 700;
  letter-spacing: 0.6px;
}

.page-faq .faq-title{
  font-size: 26px;
  line-height: 34px;
  color: #0f172a;
  margin: 0;
  font-weight: 700;
}

.page-faq .faq-list{
  display: flex;
  flex-direction: column;
  padding: 32px 20px 0;
}

.page-faq .faq-item{
  display: flex;
  flex-direction: row;
  gap: 16px;
  padding: 20px 0;
  border-top: 1px solid #e8edf3;
}

.page-faq .faq-item:first-child{
  border-top: none;
  padding-top: 0;
}

.page-faq .faq-number{
  color: #2563eb;
  font-size: 24px;
  font-weight: 700;
  line-height: 26px;
  width: 28px;
}

.page-faq .faq-content{
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.page-faq .faq-question{
  font-size: 15px;
  color: #0f172a;
  margin: 0;
  font-weight: 700;
  line-height: 22px;
}

.page-faq .faq-answer{
  font-size: 13px;
  color: #64748b;
  margin: 0;
  line-height: 20px;
}
/* ---- Footer ---- */
.page-faq .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-faq .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-faq .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-faq .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-faq .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-faq .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-faq .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-faq .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-faq .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-faq .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-faq .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-faq .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-faq .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-faq .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-faq .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-faq .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-faq .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-faq .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-faq .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-faq .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-faq .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-faq .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-faq" className="faq-section">
        <div className="breadcrumb">
          <span className="breadcrumb-item">Beranda</span>
          <img src="/images/11_24648.svg" alt=">" className="breadcrumb-separator" />
          <span className="breadcrumb-item active">FAQ</span>
        </div>
  
        <div className="faq-header">
          <h2 className="faq-subtitle">FAQ</h2>
          <h1 className="faq-title">Pertanyaan umum</h1>
        </div>
  
        <div className="faq-list">
          <div className="faq-item">
            <div className="faq-number">01</div>
            <div className="faq-content">
              <h3 className="faq-question">Apakah Lorem menggunakan uang sungguhan?</h3>
              <p className="faq-answer">Tidak. Semua transaksi di Lorem memakai dana virtual di akun demo.</p>
            </div>
          </div>
    
          <div className="faq-item">
            <div className="faq-number">02</div>
            <div className="faq-content">
              <h3 className="faq-question">Apakah belajar di Lorem gratis?</h3>
              <p className="faq-answer">Ya. Materi, webinar, dan akun demo bisa kamu pakai tanpa biaya.</p>
            </div>
          </div>
    
          <div className="faq-item">
            <div className="faq-number">03</div>
            <div className="faq-content">
              <h3 className="faq-question">Siapa saja yang bisa mendaftar?</h3>
              <p className="faq-answer">Siapa saja yang berusia minimal 21 tahun.</p>
            </div>
          </div>
    
          <div className="faq-item">
            <div className="faq-number">04</div>
            <div className="faq-content">
              <h3 className="faq-question">Bagaimana cara mengisi ulang saldo demo?</h3>
              <p className="faq-answer">Buka menu Akun Demo, lalu pilih Atur Ulang Saldo.</p>
            </div>
          </div>
    
          <div className="faq-item">
            <div className="faq-number">05</div>
            <div className="faq-content">
              <h3 className="faq-question">Apakah pengajar di Lorem manusia?</h3>
              <p className="faq-answer">Bukan. Pengajar di Lorem adalah asisten AI yang siap menjawab 24 jam.</p>
            </div>
          </div>
    
          <div className="faq-item">
            <div className="faq-number">06</div>
            <div className="faq-content">
              <h3 className="faq-question">Apakah saya bisa trading sungguhan di Lorem?</h3>
              <p className="faq-answer">Tidak. Lorem hanya untuk belajar dan berlatih, bukan pialang.</p>
            </div>
          </div>
    
          <div className="faq-item">
            <div className="faq-number">07</div>
            <div className="faq-content">
              <h3 className="faq-question">Bagaimana cara menghapus akun?</h3>
              <p className="faq-answer">Kirim permintaan lewat halaman Hubungi Kami, tim kami akan membantu.</p>
            </div>
          </div>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5099.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5106.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5111.svg" alt="Email" />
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
