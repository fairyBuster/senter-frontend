export default function LuckyDrawPage() {
  return (
    <div className="page page-lucky-draw">
      <style>{`
/* ---- global (scoped under .page-lucky-draw) ---- */
.page-lucky-draw{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

.page-lucky-draw section{
  width: 100%;
  display: flex;
  justify-content: center;
  background-color: #f5f7fa;
}

.page-lucky-draw .section-inner{
  width: 100%;
  max-width: 412px;
  position: relative;
}

.page-lucky-draw *{
  box-sizing: border-box;
}

.page-lucky-draw p, .page-lucky-draw h1, .page-lucky-draw h2, .page-lucky-draw h3, .page-lucky-draw h4, .page-lucky-draw h5, .page-lucky-draw h6{
  margin: 0;
}

.page-lucky-draw button, .page-lucky-draw a{
  -webkit-tap-highlight-color: transparent;
}
/* ---- sections (scoped under .page-lucky-draw) ---- */

/* CSS for section section:Header */
.page-lucky-draw #section-header .header{
    display: flex;
    align-items: center;
    height: 60px;
    padding: 0 16px;
  }
  .page-lucky-draw #section-header .back-btn{
    width: 36px;
    height: 36px;
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    padding: 0;
  }
  .page-lucky-draw #section-header .page-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin-left: 12px;
  }

/* CSS for section section:Hero */
.page-lucky-draw #section-hero .hero-container{
    padding: 4px 20px 12px;
    position: relative;
  }
  .page-lucky-draw #section-hero .hero-blur{
    position: absolute;
    border-radius: 70px;
    filter: blur(60px);
    z-index: 0;
  }
  .page-lucky-draw #section-hero .hero-blur-1{
    width: 160px;
    height: 120px;
    background-color: #60a5fa;
    opacity: 0.75;
    top: -4px;
    left: 8px;
  }
  .page-lucky-draw #section-hero .hero-blur-2{
    width: 150px;
    height: 130px;
    background-color: #93c5fd;
    opacity: 0.8;
    bottom: 0;
    right: 0;
  }
  .page-lucky-draw #section-hero .hero-card{
    position: relative;
    z-index: 1;
    background: linear-gradient(135deg, rgba(51, 65, 85, 0.62) 0%, rgba(15, 23, 42, 0.78) 100%);
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 22px;
    padding: 16px;
    display: flex;
    backdrop-filter: blur(4px);
    box-shadow: inset 0px 1px 0px 1px rgba(255, 255, 255, 0.25), 0px 14px 30px 0px rgba(15, 23, 42, 0.22);
    overflow: hidden;
    min-height: 166px;
  }
  .page-lucky-draw #section-hero .hero-content{
    flex: 1;
    display: flex;
    flex-direction: column;
    z-index: 2;
    position: relative;
  }
  .page-lucky-draw #section-hero .hero-badge{
    background-color: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 11px;
    padding: 3px 9px;
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    display: inline-block;
    align-self: flex-start;
    margin-bottom: 8px;
  }
  .page-lucky-draw #section-hero .hero-title{
    color: #ffffff;
    font-size: 18px;
    font-weight: 700;
    line-height: 24px;
    margin-bottom: 12px;
  }
  .page-lucky-draw #section-hero .hero-desc{
    color: rgba(255, 255, 255, 0.72);
    font-size: 11.5px;
    font-weight: 400;
    line-height: 17px;
  }
  .page-lucky-draw #section-hero .hero-desc strong{
    color: #ffffff;
    font-weight: 700;
  }
  .page-lucky-draw #section-hero .hero-image-wrapper{
    position: absolute;
    right: -16px;
    top: 0;
    width: 176px;
    height: 166px;
    z-index: 1;
  }
  .page-lucky-draw #section-hero .hero-image{
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

/* CSS for section section:Notification */
.page-lucky-draw #section-notification .notif-container{
    padding: 0 20px 16px;
  }
  .page-lucky-draw #section-notification .notif-pill{
    background-color: #ffffff;
    border-radius: 19px;
    height: 38px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    gap: 8px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-lucky-draw #section-notification .notif-dot{
    width: 8px;
    height: 8px;
    background-color: #16a34a;
    border-radius: 4px;
    box-shadow: 0px 0px 0px 3px #dcfce7;
    flex-shrink: 0;
  }
  .page-lucky-draw #section-notification .notif-text{
    font-size: 12px;
    color: #0f172a;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  font-weight: 700;
  transition: opacity 0.24s ease, transform 0.24s ease;
}
.page-lucky-draw #section-notification .notif-text.is-out{
    opacity: 0;
    transform: translateY(4px);
}

/* CSS for section section:GameBoard */
.page-lucky-draw #section-gameboard .board-container{
    padding: 0 20px 24px;
    position: relative;
  }
  .page-lucky-draw #section-gameboard .board-blur{
    position: absolute;
    border-radius: 100px;
    filter: blur(68px);
    z-index: 0;
  }
  .page-lucky-draw #section-gameboard .board-blur-1{
    width: 200px;
    height: 200px;
    background-color: #3b82f6;
    opacity: 0.45;
    top: -20px;
    left: -20px;
  }
  .page-lucky-draw #section-gameboard .board-blur-2{
    width: 200px;
    height: 200px;
    background-color: #94a3b8;
    opacity: 0.55;
    bottom: -20px;
    right: -20px;
  }
  .page-lucky-draw #section-gameboard .board-main{
    position: relative;
    z-index: 1;
    background-color: rgba(255, 255, 255, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 26px;
    padding: 18px 14px 14px;
    backdrop-filter: blur(4px);
    box-shadow: 0px 12px 28px 0px rgba(15, 23, 42, 0.1), inset 0px 1px 0px 1px #ffffff;
  }
  .page-lucky-draw #section-gameboard .board-dots{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding: 0 8px;
  }
  .page-lucky-draw #section-gameboard .dot{
    width: 5px;
    height: 5px;
    background-color: #cbd5e1;
    border-radius: 2.5px;
  }
  .page-lucky-draw #section-gameboard .dot.active{
    background-color: #3b82f6;
    box-shadow: 0px 0px 6px 0px #60a5fa;
    animation: ldDotBlink 1.2s ease-in-out infinite;
  }
  .page-lucky-draw #section-gameboard .dot.active:nth-child(4n+3){
    animation-delay: 0.3s;
  }
  .page-lucky-draw #section-gameboard .dot.active:nth-child(4n+5){
    animation-delay: 0.6s;
  }
  @keyframes ldDotBlink{
    0%, 100%{ opacity: 1; box-shadow: 0px 0px 6px 0px #60a5fa; }
    50%{ opacity: 0.2; box-shadow: 0px 0px 0px 0px rgba(96, 165, 250, 0); }
  }
  .page-lucky-draw #section-gameboard .board-grid{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
  }
  .page-lucky-draw #section-gameboard .grid-item{
    background-color: rgba(255, 255, 255, 0.85);
    border-radius: 16px;
    height: 96px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    border: 2px solid transparent;
    transition: transform 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
  }
  .page-lucky-draw #section-gameboard .grid-item.active-border{
    border-color: #2563eb;
    box-shadow: 0px 8px 18px 0px rgba(37, 99, 235, 0.2), 0px 0px 0px 4px rgba(37, 99, 235, 0.15);
  }
  .page-lucky-draw #section-gameboard .grid-item.spin-active{
    border-color: #2563eb;
    box-shadow: 0px 8px 18px 0px rgba(37, 99, 235, 0.2), 0px 0px 0px 4px rgba(37, 99, 235, 0.15);
    transform: scale(1.04);
  }
  .page-lucky-draw #section-gameboard .board-grid.spinning .grid-item.active-border:not(.spin-active){
    border-color: transparent;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-lucky-draw #section-gameboard .board-grid.spinning .center-item{
    pointer-events: none;
    cursor: default;
  }
  .page-lucky-draw #section-gameboard .item-icon{
    width: 48px;
    height: 48px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 6px;
  }
  .page-lucky-draw #section-gameboard .item-text{
    font-size: 11px;
    line-height: 14.98px;
    color: #0f172a;
    font-weight: 700;
    text-align: center;
  }
  .page-lucky-draw #section-gameboard .center-item{
    background: linear-gradient(180deg, #60a5fa 0%, #3b82f6 50%, #1e3a8a 100%);
    border-radius: 46px;
    border: none;
    position: relative;
    box-shadow: inset 0px 2px 0px 0px rgba(255, 255, 255, 0.4), 0px 12px 24px 0px rgba(37, 99, 235, 0.45), 0px 0px 0px 9px rgba(59, 130, 246, 0.3), 0px 0px 0px 5px rgba(255, 255, 255, 0.85);
    cursor: pointer;
    padding: 0;
  }
  .page-lucky-draw #section-gameboard .center-text-main{
    color: #ffffff;
    font-size: 16px;
    font-weight: 700;
    display: block;
    margin-bottom: 2px;
  letter-spacing: 1px;
}
  .page-lucky-draw #section-gameboard .center-text-sub{
    color: rgba(255, 255, 255, 0.7);
    font-size: 9px;
    font-weight: 600;
    line-height: 12.26px;
    display: block;
  }

/* CSS for section section:Status */
.page-lucky-draw #section-status .status-container{
    padding: 0 20px 24px;
  }
  .page-lucky-draw #section-status .status-card{
    background-color: #ffffff;
    border-radius: 16px;
    padding: 12px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-lucky-draw #section-status .status-label{
    color: #64748b;
    font-size: 12.5px;
    line-height: 17.02px;
  }
  .page-lucky-draw #section-status .status-value{
    color: #94a3b8;
    font-size: 12px;
    font-weight: 600;
    line-height: 16.34px;
  }
  .page-lucky-draw #section-status .status-value strong{
    color: #0f172a;
    font-size: 16px;
    font-weight: 700;
    line-height: 21.79px;
  }

/* CSS for section section:History */
.page-lucky-draw #section-history .history-container{
    padding: 0 20px 24px;
  }
  .page-lucky-draw #section-history .history-header{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }
  .page-lucky-draw #section-history .section-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-lucky-draw #section-history .see-all{
    font-size: 12px;
    color: #334155;
    text-decoration: none;
  font-weight: 600;
}
  .page-lucky-draw #section-history .history-list{
    background-color: #ffffff;
    border-radius: 18px;
    padding: 0 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  }
  .page-lucky-draw #section-history .history-item{
    display: flex;
    align-items: center;
    padding: 11px 0;
    border-bottom: 1px solid #f1f5f9;
    gap: 10px;
  }
  .page-lucky-draw #section-history .history-item.no-border{
    border-bottom: none;
  }
  .page-lucky-draw #section-history .h-icon{
    width: 40px;
    height: 40px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .page-lucky-draw #section-history .h-details{
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .page-lucky-draw #section-history .h-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-lucky-draw #section-history .h-date{
    font-size: 11px;
    color: #94a3b8;
    margin-top: 2px;
  }
  .page-lucky-draw #section-history .h-status{
    font-size: 10.5px;
    font-weight: 700;
    line-height: 14.3px;
    padding: 4px 8px;
    border-radius: 7px;
    white-space: nowrap;
  }
  .page-lucky-draw #section-history .status-green{
    background-color: #f0fdf4;
    color: #16a34a;
  }
  .page-lucky-draw #section-history .status-orange{
    background-color: #fffbeb;
    color: #b45309;
  }

/* CSS for section section:Rules */
.page-lucky-draw #section-rules .rules-container{
    padding: 0 20px 40px;
  }
  .page-lucky-draw #section-rules .rules-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 12px;
  }
  .page-lucky-draw #section-rules .rules-content{
    background-color: #ffffff;
    border-radius: 18px;
    padding: 14px 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .page-lucky-draw #section-rules .rules-content p{
    font-size: 12.5px;
    color: #475569;
    line-height: 20px;
  }
  .page-lucky-draw #section-rules .rules-content p strong{
    font-weight: 700;
  }
  .page-lucky-draw #section-rules .rules-content .rules-muted{
    color: #475569;
  font-size: 12.5px;
  line-height: 20px;
}
      `}</style>
      <section id="section-header">
        <div className="section-inner">
          <header className="header">
            <button className="back-btn" aria-label="Go back">
              <img src="/images/97_795.svg" alt="" />
            </button>
            <h1 className="page-title">Lucky Draw</h1>
          </header>
        </div>
      </section>
      <section id="section-hero">
        <div className="section-inner">
          <div className="hero-container">
            <div className="hero-blur hero-blur-1"></div>
            <div className="hero-blur hero-blur-2"></div>
            <div className="hero-card">
              <div className="hero-content">
                <div className="hero-badge">Gratis setiap hari</div>
                <h2 className="hero-title">Putar dan<br />menangkan<br />hadiahnya</h2>
                <p className="hero-desc">Dapat <strong>3 kesempatan gratis</strong><br />setiap hari. Putaran tambahan<br />pakai <strong>100 poin</strong>.</p>
              </div>
              <div className="hero-image-wrapper">
                <img src="/images/34a9882222edb5fd5d38ceca375763feb112daf2.png" alt="3D Gold Roulette Wheel" className="hero-image" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-gameboard">
        <div className="section-inner">
          <div className="board-container">
            <div className="board-blur board-blur-1"></div>
            <div className="board-blur board-blur-2"></div>
      
            <div className="board-main">
              <div className="board-dots">
                <div className="dot active"></div>
                <div className="dot"></div>
                <div className="dot active"></div>
                <div className="dot"></div>
                <div className="dot active"></div>
                <div className="dot"></div>
                <div className="dot active"></div>
                <div className="dot"></div>
                <div className="dot active"></div>
                <div className="dot"></div>
                <div className="dot active"></div>
                <div className="dot"></div>
                <div className="dot active"></div>
                <div className="dot"></div>
              </div>
        
              <div className="board-grid">
                <div className="grid-item">
                  <div className="item-icon"><img src="/images/97_912.svg" alt="" /></div>
                  <span className="item-text">Emas 1 gram</span>
                </div>
                <div className="grid-item active-border">
                  <div className="item-icon"><img src="/images/97_921.svg" alt="" /></div>
                  <span className="item-text">Rp 100.000</span>
                </div>
                <div className="grid-item">
                  <div className="item-icon"><img src="/images/97_929.svg" alt="" /></div>
                  <span className="item-text">+100 poin</span>
                </div>
                <div className="grid-item">
                  <div className="item-icon"><img src="/images/97_937.svg" alt="" /></div>
                  <span className="item-text">+50 poin</span>
                </div>
          
                <button className="grid-item center-item">
                  <span className="center-text-main">PUTAR</span>
                  <span className="center-text-sub">Sisa 2x gratis</span>
                </button>
          
                <div className="grid-item">
                  <div className="item-icon"><img src="/images/97_951.svg" alt="" /></div>
                  <span className="item-text">Rp 1.000.000</span>
                </div>
                <div className="grid-item">
                  <div className="item-icon"><img src="/images/97_959.svg" alt="" /></div>
                  <span className="item-text">Rp 500.000</span>
                </div>
                <div className="grid-item">
                  <div className="item-icon"><img src="/images/97_967.svg" alt="" /></div>
                  <span className="item-text">Power bank</span>
                </div>
                <div className="grid-item">
                  <div className="item-icon"><img src="/images/97_975.svg" alt="" /></div>
                  <span className="item-text">Rp 50.000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-status">
        <div className="section-inner">
          <div className="status-container">
            <div className="status-card">
              <span className="status-label">Kesempatan gratis hari ini</span>
              <span className="status-value"><strong>2</strong> dari 3</span>
            </div>
          </div>
        </div>
      </section>
      <section id="section-history">
        <div className="section-inner">
          <div className="history-container">
            <div className="history-header">
              <h3 className="section-title">Riwayat hadiah kamu</h3>
              <a href="#" className="see-all">Lihat semua</a>
            </div>
            <div className="history-list">
              <div className="history-item">
                <div className="h-icon"><img src="/images/97_817.svg" alt="" /></div>
                <div className="h-details">
                  <div className="h-title">Rp 100.000</div>
                  <div className="h-date">14 Des 2026, 20:15</div>
                </div>
                <div className="h-status status-green">Masuk ke saldo</div>
              </div>
              <div className="history-item">
                <div className="h-icon"><img src="/images/97_830.svg" alt="" /></div>
                <div className="h-details">
                  <div className="h-title">+50 poin</div>
                  <div className="h-date">13 Des 2026, 19:02</div>
                </div>
                <div className="h-status status-green">Masuk ke poin</div>
              </div>
              <div className="history-item">
                <div className="h-icon"><img src="/images/97_843.svg" alt="" /></div>
                <div className="h-details">
                  <div className="h-title">Power bank</div>
                  <div className="h-date">10 Des 2026, 08:41</div>
                </div>
                <div className="h-status status-orange">Sedang dikirim</div>
              </div>
              <div className="history-item no-border">
                <div className="h-icon"><img src="/images/97_856.svg" alt="" /></div>
                <div className="h-details">
                  <div className="h-title">Rp 50.000</div>
                  <div className="h-date">9 Des 2026, 21:30</div>
                </div>
                <div className="h-status status-green">Masuk ke saldo</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-rules">
        <div className="section-inner">
          <div className="rules-container">
            <h3 className="section-title rules-title">Aturan main</h3>
            <div className="rules-content">
              <p>Untuk mendapatkan tiket Roulette, Anda cukup melakukan transaksi deposit minimal Rp100.000 dan berlaku kelipatan. Setiap transaksi sebesar Rp100.000 akan memberikan 1 tiket Roulette. Sebagai contoh, apabila Anda melakukan deposit sebesar Rp1.000.000, maka Anda akan memperoleh 10 tiket Roulette. Seluruh tiket akan ditambahkan secara otomatis dan real-time setelah transaksi berhasil, tanpa perlu melakukan klaim secara manual.</p>
              <p>Setiap tiket Roulette memberikan kesempatan untuk memenangkan berbagai hadiah menarik, mulai dari uang tunai, saldo digital, hingga hadiah fisik eksklusif. Apabila Anda mendapatkan hadiah fisik, hadiah akan dikirimkan langsung ke alamat tujuan melalui layanan ekspedisi yang telah bekerja sama dengan kami. Proses pengiriman akan dilakukan secepat mungkin dengan tetap mengutamakan keamanan dan kondisi hadiah hingga sampai ke tangan Anda. Estimasi waktu pengiriman menyesuaikan lokasi tujuan dan jangkauan ekspedisi.</p>
              <p className="rules-muted">Seluruh proses perolehan tiket, penerimaan hadiah, dan pengiriman dilakukan sesuai dengan syarat dan ketentuan yang berlaku.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
