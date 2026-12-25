export default function KebijakanPrivasiProfilPage() {
  return (
    <div className="page page-kebijakan-privasi-profil">
      <style>{`
/* ---- global (scoped under .page-kebijakan-privasi-profil) ---- */
.page-kebijakan-privasi-profil{
  background-color: #e5e7eb;
  display: flex;
  justify-content: center;
}

.page-kebijakan-privasi-profil{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  width: 100%;
  max-width: 412px;
  min-height: 100vh;
  margin: 0;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
  position: relative;
  overflow-x: hidden;
}

.page-kebijakan-privasi-profil *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-kebijakan-privasi-profil a{
  text-decoration: none;
}
/* ---- sections (scoped under .page-kebijakan-privasi-profil) ---- */

/* CSS for section section:Header */
.page-kebijakan-privasi-profil #section-header{
    padding: 12px 20px 20px 20px;
  }
  .page-kebijakan-privasi-profil .header-wrapper{
    display: flex;
    flex-direction: column;
  }
  .page-kebijakan-privasi-profil .back-btn{
    width: 36px;
    height: 36px;
    background-color: #ffffff;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.12);
    margin-bottom: 8px;
  }
  .page-kebijakan-privasi-profil .back-btn img{
    width: 18px;
    height: 18px;
  }
  .page-kebijakan-privasi-profil .header-content{
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-kebijakan-privasi-profil .badge-text{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }
  .page-kebijakan-privasi-profil .main-title{
    font-size: 26px;
    font-weight: 700;
    color: #0f172a;
    line-height: 34px;
  }
  .page-kebijakan-privasi-profil .main-title .highlight{
    color: #2563eb;
  }
  .page-kebijakan-privasi-profil .desc{
    color: #64748b;
    font-size: 14px;
    line-height: 22px;
  }
  .page-kebijakan-privasi-profil .date-info{
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: #ffffff;
    padding: 6px 10px;
    border-radius: 8px;
    align-self: flex-start;
    margin-top: 4px;
  }
  .page-kebijakan-privasi-profil .date-info img{
    width: 13px;
    height: 13px;
  }
  .page-kebijakan-privasi-profil .date-info span{
    color: #64748b;
    font-size: 11px;
    font-weight: 400;
  }

/* CSS for section section:TOC */
.page-kebijakan-privasi-profil #section-toc{
    padding: 0 20px 24px 20px;
  }
  .page-kebijakan-privasi-profil .toc-container{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 20px 16px;
  }
  .page-kebijakan-privasi-profil .toc-heading{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 16px;
    letter-spacing: 0.6px;
  }
  .page-kebijakan-privasi-profil .toc-list{
    list-style: none;
    display: flex;
    flex-direction: column;
  }
  .page-kebijakan-privasi-profil .toc-list li{
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 8px 0;
    border-bottom: 1px solid #e8edf3;
  }
  .page-kebijakan-privasi-profil .toc-list li:last-child{
    border-bottom: none;
    padding-bottom: 0;
  }
  .page-kebijakan-privasi-profil .toc-list li:first-child{
    padding-top: 0;
  }
  .page-kebijakan-privasi-profil .toc-num{
    color: #94a3b8;
    font-size: 13px;
    font-weight: 600;
    width: 16px;
  }
  .page-kebijakan-privasi-profil .toc-text{
    color: #1e293b;
    font-size: 13px;
    font-weight: 400;
  }

/* CSS for section section:Article */
.page-kebijakan-privasi-profil #section-article{
    padding: 8px 20px 40px 20px;
  }
  .page-kebijakan-privasi-profil .article-wrapper{
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .page-kebijakan-privasi-profil .article-block{
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-kebijakan-privasi-profil .block-title{
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    line-height: 23px;
  }
  .page-kebijakan-privasi-profil .block-num{
    color: #2563eb;
  line-height: 23px;
}
  .page-kebijakan-privasi-profil .block-text{
    color: #64748b;
    font-size: 13px;
    line-height: 21px;
  }
  .page-kebijakan-privasi-profil .block-list{
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-kebijakan-privasi-profil .block-list li{
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }
  .page-kebijakan-privasi-profil .bullet{
    width: 5px;
    height: 5px;
    background-color: #2563eb;
    border-radius: 50%;
    margin-top: 8px;
    flex-shrink: 0;
  }
  .page-kebijakan-privasi-profil .list-text{
    color: #64748b;
    font-size: 13px;
    line-height: 20px;
  }
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-kebijakan-privasi-profil{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-kebijakan-privasi-profil > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
      `}</style>
      <section id="section-header">
        <div className="header-wrapper">
          <a href="#" className="back-btn">
            <img src="/images/90_6650.svg" alt="Back" />
          </a>
          <div className="header-content">
            <span className="badge-text">Kebijakan Privasi</span>
            <h1 className="main-title">Kebijakan <span className="highlight">Privasi</span></h1>
            <p className="desc">Kami menghargai privasimu. Halaman ini menjelaskan data apa yang kami kumpulkan dan bagaimana kami menggunakannya.</p>
            <div className="date-info">
              <img src="/images/90_6552.svg" alt="Calendar" />
              <span>Terakhir diperbarui 1 Desember 2026</span>
            </div>
          </div>
        </div>
      </section>
      <section id="section-toc">
        <div className="toc-container">
          <h2 className="toc-heading">DAFTAR ISI</h2>
          <ol className="toc-list">
            <li>
              <span className="toc-num">1.</span>
              <span className="toc-text">Data yang kami kumpulkan</span>
            </li>
            <li>
              <span className="toc-num">2.</span>
              <span className="toc-text">Cara kami menggunakan data</span>
            </li>
            <li>
              <span className="toc-num">3.</span>
              <span className="toc-text">Berbagi data dengan pihak lain</span>
            </li>
            <li>
              <span className="toc-num">4.</span>
              <span className="toc-text">Keamanan data</span>
            </li>
            <li>
              <span className="toc-num">5.</span>
              <span className="toc-text">Hak kamu</span>
            </li>
            <li>
              <span className="toc-num">6.</span>
              <span className="toc-text">Perubahan kebijakan</span>
            </li>
          </ol>
        </div>
      </section>
      <section id="section-article">
        <div className="article-wrapper">
    
          <div className="article-block">
            <h3 className="block-title"><span className="block-num">1.</span> Data yang kami kumpulkan</h3>
            <p className="block-text">Kami mengumpulkan data yang kamu berikan saat mendaftar dan menggunakan Sentra, antara lain:</p>
            <ul className="block-list">
              <li>
                <span className="bullet"></span>
                <span className="list-text">Nama, username, email, dan nomor ponsel.</span>
              </li>
              <li>
                <span className="bullet"></span>
                <span className="list-text">Aktivitas belajar dan riwayat latihan di akun demo.</span>
              </li>
              <li>
                <span className="bullet"></span>
                <span className="list-text">Informasi perangkat dan cara kamu menggunakan aplikasi.</span>
              </li>
            </ul>
          </div>

          <div className="article-block">
            <h3 className="block-title"><span className="block-num">2.</span> Cara kami menggunakan data</h3>
            <ul className="block-list">
              <li>
                <span className="bullet"></span>
                <span className="list-text">Membuat dan mengelola akun kamu.</span>
              </li>
              <li>
                <span className="bullet"></span>
                <span className="list-text">Menyesuaikan materi belajar dengan perkembanganmu.</span>
              </li>
              <li>
                <span className="bullet"></span>
                <span className="list-text">Mengirim informasi penting terkait layanan.</span>
              </li>
              <li>
                <span className="bullet"></span>
                <span className="list-text">Meningkatkan kualitas dan keamanan platform.</span>
              </li>
            </ul>
          </div>

          <div className="article-block">
            <h3 className="block-title"><span className="block-num">3.</span> Berbagi data dengan pihak lain</h3>
            <p className="block-text">Kami tidak menjual data pribadimu. Data hanya dibagikan kepada mitra yang membantu operasional layanan, dan hanya sebatas yang diperlukan.</p>
          </div>

          <div className="article-block">
            <h3 className="block-title"><span className="block-num">4.</span> Keamanan data</h3>
            <p className="block-text">Kami menjaga data dengan langkah keamanan yang wajar, termasuk enkripsi dan pembatasan akses.</p>
          </div>

          <div className="article-block">
            <h3 className="block-title"><span className="block-num">5.</span> Hak kamu</h3>
            <ul className="block-list">
              <li>
                <span className="bullet"></span>
                <span className="list-text">Melihat dan memperbarui data pribadimu.</span>
              </li>
              <li>
                <span className="bullet"></span>
                <span className="list-text">Meminta penghapusan akun dan data.</span>
              </li>
              <li>
                <span className="bullet"></span>
                <span className="list-text">Berhenti menerima email informasi kapan saja.</span>
              </li>
            </ul>
          </div>

          <div className="article-block">
            <h3 className="block-title"><span className="block-num">6.</span> Perubahan kebijakan</h3>
            <p className="block-text">Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan penting akan kami informasikan lewat email atau aplikasi.</p>
          </div>

        </div>
      </section>
    </div>
  );
}
