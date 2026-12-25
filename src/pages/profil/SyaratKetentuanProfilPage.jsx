export default function SyaratKetentuanProfilPage() {
  return (
    <div className="page page-syarat-ketentuan-profil">
      <style>{`
/* ---- global (scoped under .page-syarat-ketentuan-profil) ---- */
.page-syarat-ketentuan-profil{
  margin: 0;
  padding: 0;
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-syarat-ketentuan-profil *{
  box-sizing: border-box;
}

.page-syarat-ketentuan-profil{
  scroll-behavior: smooth;
}
/* ---- sections (scoped under .page-syarat-ketentuan-profil) ---- */

/* CSS for section section:Header */
.page-syarat-ketentuan-profil .header-section{
  max-width: 422px;
  margin: 0 auto;
  padding: 12px 20px 0;
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
}
.page-syarat-ketentuan-profil .back-button{
  width: 36px;
  height: 36px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  margin-bottom: 8px;
  padding: 0;
}
.page-syarat-ketentuan-profil .back-button img{
  width: 18px;
  height: 18px;
}
.page-syarat-ketentuan-profil .header-text-group{
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 13px;
}
.page-syarat-ketentuan-profil .subtitle{
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.page-syarat-ketentuan-profil .title{
  font-size: 26px;
  font-weight: 700;
  line-height: 34px;
  color: #0f172a;
  margin: 0;
}
.page-syarat-ketentuan-profil .text-blue{
  color: #2563eb;
}
.page-syarat-ketentuan-profil .description{
  color: #64748b;
  font-size: 14px;
  line-height: 22px;
  margin: 0;
}
.page-syarat-ketentuan-profil .date-badge{
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  padding: 6.5px 10px;
  border-radius: 8px;
  align-self: flex-start;
  margin-bottom: 20px;
}
.page-syarat-ketentuan-profil .date-badge img{
  width: 13px;
  height: 13px;
}
.page-syarat-ketentuan-profil .date-badge span{
  color: #64748b;
  font-size: 11px;
}

/* CSS for section section:TOC */
.page-syarat-ketentuan-profil .toc-section{
  max-width: 422px;
  margin: 0 auto;
  padding: 0 20px;
  background-color: #f5f7fa;
}
.page-syarat-ketentuan-profil .toc-card{
  background: #ffffff;
  border-radius: 16px;
  padding: 20px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.page-syarat-ketentuan-profil .toc-title{
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  margin: 0;
  letter-spacing: 0.6px;
}
.page-syarat-ketentuan-profil .toc-list{
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
}
.page-syarat-ketentuan-profil .toc-list li a{
  display: flex;
  gap: 10px;
  padding: 8px 0;
  text-decoration: none;
  border-bottom: 1px solid #e8edf3;
  transition: opacity 0.2s ease;
}
.page-syarat-ketentuan-profil .toc-list li a:hover{
  opacity: 0.8;
}
.page-syarat-ketentuan-profil .toc-list li:last-child a{
  border-bottom: none;
}
.page-syarat-ketentuan-profil .toc-num{
  color: #94a3b8;
  font-size: 13px;
  width: 20px;
  flex-shrink: 0;
  font-weight: 600;
}
.page-syarat-ketentuan-profil .toc-text{
  color: #1e293b;
  font-size: 13px;
}

/* CSS for section section:Article */
.page-syarat-ketentuan-profil .article-section{
  max-width: 422px;
  margin: 0 auto;
  padding: 32px 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: #f5f7fa;
}
.page-syarat-ketentuan-profil .article-group{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-syarat-ketentuan-profil .article-heading{
  display: flex;
  gap: 10px;
  margin: 0;
  align-items: flex-start;
}
.page-syarat-ketentuan-profil .article-heading.mt-18{
  padding-top: 18px;
}
.page-syarat-ketentuan-profil .article-num{
  color: #2563eb;
  font-size: 16px;
  font-weight: 700;
  line-height: 23px;
  width: 14px;
  flex-shrink: 0;
}
.page-syarat-ketentuan-profil .article-title{
  color: #0f172a;
  font-size: 16px;
  font-weight: 700;
  line-height: 23px;
}
.page-syarat-ketentuan-profil .article-desc{
  color: #64748b;
  font-size: 13px;
  line-height: 21px;
  margin: 0;
}
.page-syarat-ketentuan-profil .article-bullet-list{
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-syarat-ketentuan-profil .article-bullet-list li{
  display: flex;
  gap: 10px;
  align-items: flex-start;
  color: #64748b;
  font-size: 13px;
  line-height: 20px;
}
.page-syarat-ketentuan-profil .article-bullet-list li::before{
  content: "";
  display: block;
  width: 5px;
  height: 5px;
  background-color: #2563eb;
  border-radius: 2.5px;
  margin-top: 8px;
  flex-shrink: 0;
}
      `}</style>
      <section id="section-header" className="header-section">
        <button className="back-button" aria-label="Go back">
          <img src="/images/90_6425.svg" alt="" />
        </button>
        <div className="header-text-group">
          <span className="subtitle">SYARAT & KETENTUAN</span>
          <h1 className="title">Syarat & <span className="text-blue">Ketentuan</span></h1>
          <p className="description">Dengan menggunakan Sentra, kamu menyetujui syarat dan ketentuan berikut.</p>
        </div>
        <div className="date-badge">
          <img src="/images/90_6340.svg" alt="" />
          <span>Terakhir diperbarui 1 Desember 2026</span>
        </div>
      </section>
      <section id="section-toc" className="toc-section">
        <div className="toc-card">
          <h2 className="toc-title">DAFTAR ISI</h2>
          <ol className="toc-list">
            <li><a href="#article-1"><span className="toc-num">1.</span> <span className="toc-text">Tentang layanan</span></a></li>
            <li><a href="#article-2"><span className="toc-num">2.</span> <span className="toc-text">Akun pengguna</span></a></li>
            <li><a href="#article-3"><span className="toc-num">3.</span> <span className="toc-text">Akun demo</span></a></li>
            <li><a href="#article-4"><span className="toc-num">4.</span> <span className="toc-text">Penggunaan yang dilarang</span></a></li>
            <li><a href="#article-5"><span className="toc-num">5.</span> <span className="toc-text">Batasan tanggung jawab</span></a></li>
            <li><a href="#article-6"><span className="toc-num">6.</span> <span className="toc-text">Penghentian akun</span></a></li>
          </ol>
        </div>
      </section>
      <section id="section-article" className="article-section">
  
        <div id="article-1" className="article-group">
          <h3 className="article-heading"><span className="article-num">1.</span> <span className="article-title">Tentang layanan</span></h3>
          <p className="article-desc">Sentra adalah platform edukasi perdagangan komoditi yang menyediakan materi belajar, webinar, dan akun demo dengan dana virtual.</p>
        </div>

        <div id="article-2" className="article-group">
          <h3 className="article-heading mt-18"><span className="article-num">2.</span> <span className="article-title">Akun pengguna</span></h3>
          <ul className="article-bullet-list">
            <li>Pengguna minimal berusia 15 tahun.</li>
            <li>Data yang didaftarkan harus benar dan milik sendiri.</li>
            <li>Kamu bertanggung jawab menjaga kerahasiaan kata sandi.</li>
          </ul>
        </div>

        <div id="article-3" className="article-group">
          <h3 className="article-heading mt-18"><span className="article-num">3.</span> <span className="article-title">Akun demo</span></h3>
          <p className="article-desc">Seluruh transaksi di akun demo menggunakan dana virtual dan tidak dapat ditukar dengan uang sungguhan.</p>
        </div>

        <div id="article-4" className="article-group">
          <h3 className="article-heading mt-18"><span className="article-num">4.</span> <span className="article-title">Penggunaan yang dilarang</span></h3>
          <ul className="article-bullet-list">
            <li>Menyalahgunakan platform untuk tindakan melanggar hukum.</li>
            <li>Menyalin dan menyebarkan materi tanpa izin.</li>
            <li>Mengganggu keamanan atau kinerja sistem.</li>
          </ul>
        </div>

        <div id="article-5" className="article-group">
          <h3 className="article-heading mt-18"><span className="article-num">5.</span> <span className="article-title">Batasan tanggung jawab</span></h3>
          <p className="article-desc">Materi di Sentra bersifat edukasi. Kami tidak bertanggung jawab atas keputusan finansial yang kamu ambil di luar platform.</p>
        </div>

        <div id="article-6" className="article-group">
          <h3 className="article-heading mt-18"><span className="article-num">6.</span> <span className="article-title">Penghentian akun</span></h3>
          <p className="article-desc">Kami dapat menangguhkan atau menghentikan akun yang melanggar syarat dan ketentuan ini.</p>
        </div>

      </section>
    </div>
  );
}
