export default function KamusIstilahPage() {
  return (
    <div className="page page-kamus-istilah">
      <style>{`
/* ---- global (scoped under .page-kamus-istilah) ---- */
.page-kamus-istilah{
    font-family: 'Noto Sans', sans-serif;
    margin: 0;
    padding: 0;
    background-color: #e5e5e5;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.page-kamus-istilah .section-container{
    max-width: 412px;
    width: 100%;
    background-color: #f5f7fa;
    box-sizing: border-box;
    margin: 0 auto;
}

.page-kamus-istilah *{
    box-sizing: border-box;
}

.page-kamus-istilah a{
    text-decoration: none;
    color: inherit;
}
/* ---- sections (scoped under .page-kamus-istilah) ---- */

/* CSS for section section:Header */
.page-kamus-istilah #section-header{
    padding-top: 16px;
}
.page-kamus-istilah #section-header .breadcrumb{
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 20px;
    font-size: 12px;
    color: #94a3b8;
}
.page-kamus-istilah #section-header .breadcrumb img{
    width: 12px;
    height: 12px;
}
.page-kamus-istilah #section-header .breadcrumb .active{
    color: #94a3b8;
  font-weight: 600;
}
.page-kamus-istilah #section-header .page-title{
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 20px 20px;
}
.page-kamus-istilah #section-header .page-title .subtitle{
    font-size: 12px;
    color: #94a3b8;
  font-weight: 700;
  letter-spacing: 0.6px;
}
.page-kamus-istilah #section-header .page-title h1{
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    line-height: 34px;
    color: #0f172a;
}
.page-kamus-istilah #section-header .page-title p{
    margin: 0;
    font-size: 14px;
    line-height: 22px;
    color: #64748b;
}

/* CSS for section section:Search */
.page-kamus-istilah #section-search{
    padding: 0 20px;
}
.page-kamus-istilah #section-search .search-bar{
    display: flex;
    align-items: center;
    gap: 10px;
    background-color: #eef2f7;
    border-radius: 12px;
    height: 48px;
    padding: 0 14px;
}
.page-kamus-istilah #section-search .search-bar img{
    width: 18px;
    height: 18px;
}
.page-kamus-istilah #section-search .search-bar input{
    border: none;
    background: transparent;
    outline: none;
    width: 100%;
    font-size: 14px;
    color: #0f172a;
    font-family: 'Noto Sans', sans-serif;
}
.page-kamus-istilah #section-search .search-bar input::placeholder{
    color: #94a3b8;
}

/* CSS for section section:Glossary */
.page-kamus-istilah #section-glossary{
    padding: 16px 20px 32px;
}
.page-kamus-istilah #section-glossary .glossary-list{
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.page-kamus-istilah #section-glossary .glossary-card{
    background-color: #ffffff;
    border-radius: 14px;
    padding: 15px 16px 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
    gap: 5px;
}
.page-kamus-istilah #section-glossary .glossary-card h3{
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
}
.page-kamus-istilah #section-glossary .glossary-card p{
    margin: 0;
    font-size: 13px;
    color: #64748b;
    line-height: 20px;
}
/* ---- Footer ---- */
.page-kamus-istilah .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 985px;
}
.page-kamus-istilah .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-kamus-istilah .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-kamus-istilah .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-kamus-istilah .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-kamus-istilah .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-kamus-istilah .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-kamus-istilah .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-kamus-istilah .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-kamus-istilah .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-kamus-istilah .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-kamus-istilah .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-kamus-istilah .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-kamus-istilah .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-kamus-istilah .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-kamus-istilah .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-kamus-istilah .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-kamus-istilah .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-kamus-istilah .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-kamus-istilah .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-kamus-istilah .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-kamus-istilah .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-header" className="section-container">
          <div className="breadcrumb">
              <span>Beranda</span>
              <img src="/images/11_25262.svg" alt=">" />
              <span className="active">Kamus Istilah</span>
          </div>
          <div className="page-title">
              <span className="subtitle">Kamus Istilah</span>
              <h1>Kamus istilah</h1>
              <p>Istilah dasar yang perlu kamu tahu.</p>
          </div>
      </section>
      <section id="section-search" className="section-container">
          <div className="search-bar">
              <img src="/images/11_25274.svg" alt="Search" />
              <input type="text" placeholder="Cari istilah" />
          </div>
      </section>
      <section id="section-glossary" className="section-container">
          <div className="glossary-list">
              <div className="glossary-card">
                  <h3>Komoditi</h3>
                  <p>Barang yang diperdagangkan, seperti emas, minyak, dan kopi.</p>
              </div>
              <div className="glossary-card">
                  <h3>Bid</h3>
                  <p>Harga tertinggi yang ditawarkan pembeli.</p>
              </div>
              <div className="glossary-card">
                  <h3>Ask</h3>
                  <p>Harga terendah yang diminta penjual.</p>
              </div>
              <div className="glossary-card">
                  <h3>Spread</h3>
                  <p>Selisih antara harga ask dan bid.</p>
              </div>
              <div className="glossary-card">
                  <h3>Lot</h3>
                  <p>Ukuran standar jumlah dalam satu transaksi.</p>
              </div>
              <div className="glossary-card">
                  <h3>Stop loss</h3>
                  <p>Batas otomatis untuk menutup posisi saat rugi.</p>
              </div>
              <div className="glossary-card">
                  <h3>Take profit</h3>
                  <p>Batas otomatis untuk menutup posisi saat target untung tercapai.</p>
              </div>
              <div className="glossary-card">
                  <h3>Posisi beli</h3>
                  <p>Membeli dengan harapan harga akan naik. Sering disebut long.</p>
              </div>
              <div className="glossary-card">
                  <h3>Posisi jual</h3>
                  <p>Menjual dengan harapan harga akan turun. Sering disebut short.</p>
              </div>
              <div className="glossary-card">
                  <h3>Margin</h3>
                  <p>Dana yang disisihkan sebagai jaminan untuk membuka posisi.</p>
              </div>
              <div className="glossary-card">
                  <h3>Leverage</h3>
                  <p>Fasilitas membuka posisi lebih besar dari dana yang dimiliki. Untung dan rugi ikut membesar.</p>
              </div>
              <div className="glossary-card">
                  <h3>Kontrak berjangka</h3>
                  <p>Kesepakatan jual beli komoditi di harga tertentu untuk waktu yang akan datang.</p>
              </div>
              <div className="glossary-card">
                  <h3>Candlestick</h3>
                  <p>Grafik berbentuk batang yang menunjukkan harga buka, tutup, tertinggi, dan terendah.</p>
              </div>
              <div className="glossary-card">
                  <h3>Tren</h3>
                  <p>Arah umum pergerakan harga, bisa naik, turun, atau mendatar.</p>
              </div>
              <div className="glossary-card">
                  <h3>Volatilitas</h3>
                  <p>Seberapa besar dan cepat harga bergerak.</p>
              </div>
              <div className="glossary-card">
                  <h3>Likuiditas</h3>
                  <p>Seberapa mudah suatu komoditi dibeli atau dijual tanpa mengubah harga terlalu jauh.</p>
              </div>
              <div className="glossary-card">
                  <h3>Analisis teknikal</h3>
                  <p>Cara membaca pergerakan harga lewat grafik dan pola.</p>
              </div>
              <div className="glossary-card">
                  <h3>Analisis fundamental</h3>
                  <p>Cara menilai harga lewat faktor ekonomi, cuaca, dan berita.</p>
              </div>
              <div className="glossary-card">
                  <h3>Akun demo</h3>
                  <p>Akun latihan yang memakai dana virtual, bukan uang sungguhan.</p>
              </div>
              <div className="glossary-card">
                  <h3>Dana virtual</h3>
                  <p>Saldo simulasi untuk berlatih yang tidak bisa ditukar dengan uang.</p>
              </div>
          </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_5010.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5017.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_5022.svg" alt="Email" />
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
