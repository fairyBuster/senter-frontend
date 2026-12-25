export default function DetailBeritaBerandaPage() {
  return (
    <div className="page page-detail-berita-beranda">
      <style>{`
/* ---- global (scoped under .page-detail-berita-beranda) ---- */
.page-detail-berita-beranda *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-detail-berita-beranda{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.page-detail-berita-beranda .container{
  width: 100%;
  max-width: 418px;
  background-color: #f5f7fa;
  position: relative;
  overflow: hidden;
}
/* ---- sections (scoped under .page-detail-berita-beranda) ---- */

/* CSS for section section:ArticleDetail */
/* Header Styles */
  .page-detail-berita-beranda .article-header{
    position: relative;
    background-color: #ffffff;
    height: 420px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .page-detail-berita-beranda .back-button{
    position: absolute;
    top: 16px;
    left: 16px;
    width: 36px;
    height: 36px;
    background-color: #ffffff;
    border-radius: 10px;
    box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    cursor: pointer;
  }

  .page-detail-berita-beranda .image-placeholder{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    z-index: 1;
  }

  .page-detail-berita-beranda .placeholder-icon{
    width: 36px;
    height: 36px;
    margin-bottom: 4px;
  }

  .page-detail-berita-beranda .placeholder-text{
    color: #64748b;
    font-size: 12px;
    font-weight: 600;
    line-height: 16.34px;
  }

  .page-detail-berita-beranda .placeholder-size{
    color: #94a3b8;
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
  }

  .page-detail-berita-beranda .header-gradient{
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 260px;
    background: linear-gradient(180deg, rgba(245, 247, 250, 0) 0%, rgba(245, 247, 250, 0.85) 55%, #f5f7fa 100%);
    z-index: 2;
  }

  .page-detail-berita-beranda .header-content{
    position: absolute;
    bottom: 0;
    left: 20px;
    right: 20px;
    z-index: 3;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .page-detail-berita-beranda .category-tag{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    letter-spacing: 1.2px;
    text-transform: uppercase;
  }

  .page-detail-berita-beranda .main-title{
    color: #0f172a;
    font-size: 32px;
    font-weight: 700;
    line-height: 36px;
    letter-spacing: -0.6px;
  }

  /* Article Body Styles */
  .page-detail-berita-beranda .article-body{
    padding: 24px 20px 32px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .page-detail-berita-beranda .intro-paragraph{
    display: flex;
    flex-direction: column;
  }

  .page-detail-berita-beranda .drop-cap-wrapper{
    display: flex;
    align-items: flex-start;
  }

  .page-detail-berita-beranda .drop-cap{
    color: #0f172a;
    font-size: 64px;
    font-weight: 500;
    line-height: 28px;
    margin-right: 8px;
    float: left; /* Alternative approach to flex for drop caps if needed, but flex works here based on design */
  }

  .page-detail-berita-beranda .intro-text-inline{
    color: #0f172a;
    font-size: 18px;
    font-weight: 500;
    line-height: 28px;
    padding-top: 6px;
  }

  .page-detail-berita-beranda .intro-text-block{
    color: #0f172a;
    font-size: 18px;
    font-weight: 500;
    line-height: 28px;
    margin-top: -4px; /* Adjust spacing to match design */
  }

  .page-detail-berita-beranda .body-text{
    color: #334155;
    font-size: 15px;
    font-weight: 400;
    line-height: 26px;
  }

  .page-detail-berita-beranda .quote-section{
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 14px;
  }

  .page-detail-berita-beranda .quote-mark{
    color: #2563eb;
    font-size: 54px;
    font-weight: 700;
    line-height: 40px;
  }

  .page-detail-berita-beranda .quote-text{
    color: #0f172a;
    font-size: 22px;
    font-weight: 700;
    line-height: 30px;
    letter-spacing: -0.3px;
  }

  .page-detail-berita-beranda .numbered-point{
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 16px;
  }

  .page-detail-berita-beranda .point-header{
    display: flex;
    align-items: baseline;
    gap: 12px;
  }

  .page-detail-berita-beranda .point-number{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
  }

  .page-detail-berita-beranda .point-title{
    color: #0f172a;
    font-size: 20px;
    font-weight: 700;
    line-height: 26px;
  }

  /* Footer Styles */
  .page-detail-berita-beranda .article-footer{
    padding: 16px 20px 68px;
    margin: 0 20px;
    border-top: 1px solid #e2e8f0;
  }

  .page-detail-berita-beranda .more-articles-link{
    color: #2563eb;
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    text-decoration: none;
    display: inline-block;
  }
      `}</style>
      <section id="article-detail" className="container">
  
        {/* Header / Hero Image Area */}
        <header className="article-header">
          <div className="back-button">
            <img src="/images/54_2965.svg" alt="Back" />
          </div>
    
          <div className="image-placeholder">
            <img src="/images/54_2950.svg" alt="Placeholder Icon" className="placeholder-icon" />
            <span className="placeholder-text">Tempat gambar</span>
            <span className="placeholder-size">360 × 420 px</span>
          </div>
    
          <div className="header-gradient"></div>
    
          <div className="header-content">
            <span className="category-tag">EDUKASI</span>
            <h1 className="main-title">Apa itu perdagangan berjangka komoditi?</h1>
          </div>
        </header>

        {/* Article Content */}
        <article className="article-body">
    
          {/* Intro Paragraph with Drop Cap */}
          <div className="intro-paragraph">
            <div className="drop-cap-wrapper">
              <span className="drop-cap">P</span>
              <span className="intro-text-inline">erdagangan berjangka sering terdengar rumit. Padahal</span>
            </div>
            <p className="intro-text-block">konsep dasarnya sederhana, yaitu sepakat soal harga hari ini untuk transaksi di masa depan.</p>
          </div>

          <p className="body-text">
            Dalam perdagangan berjangka, penjual dan pembeli menyepakati harga sebuah komoditi sekarang. Barangnya baru diserahkan atau diselesaikan pada tanggal tertentu di masa depan.
          </p>

          {/* Quote Section */}
          <div className="quote-section">
            <span className="quote-mark">“</span>
            <p className="quote-text">
              Kontrak berjangka membantu petani dan produsen mengunci harga, sehingga mereka lebih tenang menghadapi naik turunnya pasar.
            </p>
          </div>

          {/* Numbered Point 01 */}
          <div className="numbered-point">
            <div className="point-header">
              <span className="point-number">01</span>
              <h2 className="point-title">Siapa saja yang terlibat?</h2>
            </div>
            <p className="body-text">
              Ada dua kelompok utama. Pertama, pelaku usaha yang ingin melindungi diri dari perubahan harga, seperti petani kopi atau perusahaan penerbangan. Kedua, trader yang mencari untung dari pergerakan harga.
            </p>
          </div>

          {/* Numbered Point 02 */}
          <div className="numbered-point">
            <div className="point-header">
              <span className="point-number">02</span>
              <h2 className="point-title">Bedanya dengan beli barang langsung</h2>
            </div>
            <p className="body-text">
              Saat membeli emas batangan, kamu langsung memiliki barangnya. Dalam kontrak berjangka, yang diperdagangkan adalah kesepakatan harganya, dan banyak trader menutup posisinya sebelum barang diserahkan.
            </p>
          </div>

          {/* Numbered Point 03 */}
          <div className="numbered-point">
            <div className="point-header">
              <span className="point-number">03</span>
              <h2 className="point-title">Mulai dari mana?</h2>
            </div>
            <p className="body-text">
              Pahami dulu istilah dasar seperti lot, spread, dan batas rugi. Setelah itu, latih strategimu di akun demo dengan dana virtual sebelum memahami pasar sungguhan.
            </p>
          </div>

        </article>

        {/* Footer Link */}
        <footer className="article-footer">
          <a href="#" className="more-articles-link">Artikel lain →</a>
        </footer>

      </section>
    </div>
  );
}
