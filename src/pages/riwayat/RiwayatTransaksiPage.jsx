export default function RiwayatTransaksiPage() {
  return (
    <div className="page page-riwayat-transaksi">
      <style>{`
/* ---- global (scoped under .page-riwayat-transaksi) ---- */
.page-riwayat-transaksi{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.page-riwayat-transaksi *{
  box-sizing: border-box;
}

.page-riwayat-transaksi a{
  text-decoration: none;
}
/* ---- sections (scoped under .page-riwayat-transaksi) ---- */

/* CSS for section section:Main */
.page-riwayat-transaksi #section-main{
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .page-riwayat-transaksi .app-container{
    width: 100%;
    max-width: 412px;
    min-height: 800px;
    background-color: #f5f7fa;
    position: relative;
    overflow: hidden;
    box-shadow: 0 0 20px rgba(0,0,0,0.05);
  }

  .page-riwayat-transaksi .app-header{
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    position: relative;
    z-index: 1;
    margin-top: 12px;
  }

  .page-riwayat-transaksi .back-button{
    width: 36px;
    height: 36px;
    background-color: #ffffff;
    border: none;
    border-radius: 10px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;
  }

  .page-riwayat-transaksi .page-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
  }

  .page-riwayat-transaksi .intro-section{
    padding: 0 32px 24px 32px;
    position: relative;
    z-index: 1;
  }

  .page-riwayat-transaksi .intro-text{
    margin: 0;
    color: #64748b;
    font-size: 14px;
    line-height: 1.4;
  }

  .page-riwayat-transaksi .categories-grid{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 0 25px 40px 25px;
    position: relative;
    z-index: 1;
  }

  .page-riwayat-transaksi .category-card{
    border-radius: 18px;
    padding: 14px;
    height: 104px;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s ease;
  }

  .page-riwayat-transaksi .category-card:active{
    transform: scale(0.98);
  }

  .page-riwayat-transaksi .card-content{
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .page-riwayat-transaksi .card-title{
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
  }

  .page-riwayat-transaksi .card-subtitle{
    font-size: 12px;
    color: #64748b;
    margin: 0;
  }

  .page-riwayat-transaksi .card-icon{
    position: absolute;
    right: 0;
    bottom: 0;
    width: 81px;
    height: 81px;
    z-index: 1;
    object-fit: contain;
    transform-origin: 50% 80%;
    animation: rtIconGerak 2.6s ease-in-out infinite;
    will-change: transform;
  }

  .page-riwayat-transaksi .category-card:nth-child(2n) .card-icon{
    animation-duration: 3.1s;
    animation-delay: -0.5s;
  }

  .page-riwayat-transaksi .category-card:nth-child(3n) .card-icon{
    animation-duration: 2.8s;
    animation-delay: -1.1s;
  }

  @keyframes rtIconGerak{
    0%, 100%{ transform: translateY(0) rotate(-2.5deg); }
    50%{ transform: translateY(-7px) rotate(2.5deg); }
  }

  @media (prefers-reduced-motion: reduce){
    .page-riwayat-transaksi .card-icon{ animation: none; }
  }

  /* Card Theme Colors */
  .page-riwayat-transaksi .card-blue{ background-color: rgba(37, 99, 235, 0.07); }
  .page-riwayat-transaksi .card-purple{ background-color: rgba(124, 58, 237, 0.07); }
  .page-riwayat-transaksi .card-green{ background-color: rgba(22, 163, 74, 0.07); }
  .page-riwayat-transaksi .card-orange{ background-color: rgba(234, 88, 12, 0.07); }
  .page-riwayat-transaksi .card-teal{ background-color: rgba(13, 148, 136, 0.07); }
  .page-riwayat-transaksi .card-yellow{ background-color: rgba(245, 158, 11, 0.07); }
  .page-riwayat-transaksi .card-grey{ background-color: rgba(71, 85, 105, 0.07); }

  /* Specific positioning for the last card based on design */
  .page-riwayat-transaksi .card-offset{
    grid-column: 2;
  }
      `}</style>
      <section id="section-main">
        <div className="app-container">
          {/* Header */}
          <header className="app-header">
            <button className="back-button" aria-label="Go back">
              <img src="/images/127_3677.svg" alt="" />
            </button>
            <h1 className="page-title">Riwayat transaksi</h1>
          </header>

          {/* Introduction Text */}
          <div className="intro-section">
            <p className="intro-text">Pilih kategori untuk melihat catatan aktivitas<br />akunmu.</p>
          </div>

          {/* Categories Grid */}
          <div className="categories-grid">
            {/* Card: Isi saldo */}
            <a href="#" className="category-card card-blue">
              <div className="card-content">
                <h3 className="card-title">Isi saldo</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <img className="card-icon" src="/images/dfcdac57499cfe951bf1ef0c5b3edaf9b15b1b93.png" alt="" />
            </a>

            {/* Card: Tarik dana */}
            <a href="#" className="category-card card-purple">
              <div className="card-content">
                <h3 className="card-title">Tarik dana</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <img className="card-icon" src="/images/b93230ce46d9a2372af58ebe20669b27eac2cb18.png" alt="" />
            </a>

            {/* Card: Hasil komoditi */}
            <a href="#" className="category-card card-green">
              <div className="card-content">
                <h3 className="card-title">Hasil komoditi</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <img className="card-icon" src="/images/4c66c17ae9fac8b569db7015cb78dd595cb9bb4b.png" alt="" />
            </a>

            {/* Card: Referral */}
            <a href="#" className="category-card card-orange">
              <div className="card-content">
                <h3 className="card-title">Referral</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <img className="card-icon" src="/images/8dfde22e7629fe5a36a7ebde97f3bc846db215a5.png" alt="" />
            </a>

            {/* Card: Kehadiran */}
            <a href="#" className="category-card card-teal">
              <div className="card-content">
                <h3 className="card-title">Kehadiran</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <img className="card-icon" src="/images/d85d4a40bd90f46403db7d2f0bb8d6185113be7d.png" alt="" />
            </a>

            {/* Card: Bonus */}
            <a href="#" className="category-card card-yellow">
              <div className="card-content">
                <h3 className="card-title">Bonus</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <img className="card-icon" src="/images/238ea3510adecff720e6488b5f52e9d1e22ca072.png" alt="" />
            </a>

            {/* Card: Lainnya */}
            <a href="#" className="category-card card-grey card-offset">
              <div className="card-content">
                <h3 className="card-title">Lainnya</h3>
                <p className="card-subtitle">Lihat riwayat</p>
              </div>
              <img className="card-icon" src="/images/294949887173a18e11190afc741a0dc7e9be5b92.png" alt="" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
