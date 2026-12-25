import { useEffect, useRef } from 'react';

export default function RiwayatLainnyaPage() {
  const pageRef = useRef(null);
  const bgRef = useRef(null);
  useEffect(() => {
    const page = pageRef.current;
    const bg = bgRef.current;
    if (!page || !bg) return undefined;
    const TILE = 900;
    const fill = () => {
      const height = Math.max(page.scrollHeight, document.documentElement.scrollHeight, window.innerHeight);
      const need = Math.max(1, Math.ceil(height / TILE));
      let rows = bg.querySelectorAll('.blob-row').length;
      while (rows < need) {
        const src = bg.firstElementChild;
        if (!src) return;
        const row = src.cloneNode(true);
        row.style.transform = `translateY(${rows * TILE}px)`;
        row.setAttribute('aria-hidden', 'true');
        bg.appendChild(row);
        rows += 1;
      }
    };
    fill();
    const mo = new MutationObserver(fill);
    mo.observe(page, { childList: true, subtree: true });
    window.addEventListener('resize', fill);
    const cleanup = () => {
      mo.disconnect();
      window.removeEventListener('resize', fill);
    };
    return cleanup;
  }, []);
  return (
    <div className="page page-riwayat-lainnya" ref={pageRef}>
      <style>{`
/* ---- global (scoped under .page-riwayat-lainnya) ---- */
.page-riwayat-lainnya *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-riwayat-lainnya{
  font-family: 'Noto Sans', sans-serif;
  background-color: #eef2f7;
  display: flex;
  justify-content: center;
  min-height: 100vh;
  position: relative;
}

.page-riwayat-lainnya .app-container{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-riwayat-lainnya button{
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
}
/* ---- sections (scoped under .page-riwayat-lainnya) ---- */

/* CSS for section section:Background */
.page-riwayat-lainnya .bg-blobs{
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.page-riwayat-lainnya .blob-row{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 900px;
}

.page-riwayat-lainnya .blob{
  position: absolute;
  border-radius: 50%;
}

.page-riwayat-lainnya .blob-1{
  width: 260px;
  height: 260px;
  left: -80px;
  top: 40px;
  background-color: #60a5fa;
  opacity: 0.4;
  filter: blur(100px);
}

.page-riwayat-lainnya .blob-2{
  width: 240px;
  height: 240px;
  right: -90px;
  top: 90px;
  background-color: #cbd5e1;
  opacity: 0.9;
  filter: blur(100px);
}

.page-riwayat-lainnya .blob-3{
  width: 230px;
  height: 230px;
  left: -60px;
  top: 430px;
  background-color: #93c5fd;
  opacity: 0.45;
  filter: blur(100px);
}

.page-riwayat-lainnya .blob-4{
  width: 260px;
  height: 260px;
  right: -70px;
  top: 600px;
  background-color: #3b82f6;
  opacity: 0.28;
  filter: blur(100px);
}

/* CSS for section section:Header */
.page-riwayat-lainnya #section-header{
  position: relative;
  z-index: 10;
}

.page-riwayat-lainnya .header{
  display: flex;
  align-items: center;
  gap: 16px;
  height: 60px;
  padding: 0 16px;
}

.page-riwayat-lainnya .back-btn{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}

.page-riwayat-lainnya .back-btn img{
  width: 18px;
  height: 18px;
}

.page-riwayat-lainnya .header-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}

/* CSS for section section:Summary */
.page-riwayat-lainnya #section-summary{
  position: relative;
  z-index: 10;
  padding: 4px 29px 16px;
}

.page-riwayat-lainnya .summary-card{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 22px;
  padding: 17px;
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}

.page-riwayat-lainnya .summary-content{
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.page-riwayat-lainnya .summary-subtitle{
  color: #64748b;
  font-size: 11.5px;
  font-weight: 400;
}

.page-riwayat-lainnya .summary-title{
  color: #0f172a;
  font-size: 25px;
  font-weight: 700;
  line-height: 31px;
  margin: 2px 0;
}

.page-riwayat-lainnya .summary-desc{
  color: #64748b;
  font-size: 11.5px;
  font-weight: 400;
}

.page-riwayat-lainnya .summary-image-wrapper{
  width: 78px;
  height: 68px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.page-riwayat-lainnya .summary-img{
  width: 84px;
  height: 84px;
  object-fit: cover;
  margin-top: -8px;
}

/* CSS for section section:History */
.page-riwayat-lainnya #section-history{
  position: relative;
  z-index: 10;
  padding: 0 29px 28px;
  flex: 1;
}

.page-riwayat-lainnya .history-container{
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page-riwayat-lainnya .date-group{
  display: flex;
  flex-direction: column;
}

.page-riwayat-lainnya .date-header{
  font-size: 12.5px;
  line-height: 17.02px;
  color: #64748b;
  font-weight: 700;
  padding: 12px 0 8px 0;
}

.page-riwayat-lainnya .transaction-list{
  position: relative;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-riwayat-lainnya .timeline-line{
  position: absolute;
  left: 5px;
  top: 24px;
  height: calc(100% - 24px);
  width: 2px;
  background-color: rgba(255, 255, 255, 0.95);
  box-shadow: 0px 0px 0px 1px rgba(148, 163, 184, 0.2);
  z-index: 1;
}

.page-riwayat-lainnya .transaction-item{
  position: relative;
  z-index: 2;
}

.page-riwayat-lainnya .timeline-dot{
  position: absolute;
  left: -21px;
  top: 18px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0px 2px 6px 0px rgba(15, 23, 42, 0.15);
  z-index: 3;
}

.page-riwayat-lainnya .dot-green{
  background-color: #16a34a;
}

.page-riwayat-lainnya .dot-red{
  background-color: #dc2626;
}

.page-riwayat-lainnya .tx-card{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 14px;
  padding: 11px 12px;
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
  min-height: 74px;
}

.page-riwayat-lainnya .tx-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.page-riwayat-lainnya .tx-title{
  color: #0f172a;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 18.39px;
  margin-bottom: 1px;
}

.page-riwayat-lainnya .tx-desc{
  color: #94a3b8;
  font-size: 10.5px;
  font-weight: 400;
  line-height: 15px;
  margin-bottom: 2px;
}

.page-riwayat-lainnya .tx-time{
  color: #94a3b8;
  font-size: 10px;
  line-height: 13.62px;
}

.page-riwayat-lainnya .tx-amount{
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
  white-space: nowrap;
  padding-top: 1px;
}

.page-riwayat-lainnya .text-green{
  color: #16a34a;
  font-size: 15px;
}

.page-riwayat-lainnya .text-red{
  color: #dc2626;
  font-size: 15px;
}
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-riwayat-lainnya{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-riwayat-lainnya > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-riwayat-lainnya > section .app-container{ min-height: 0; }
      `}</style>
      <section id="section-background">
        <div className="bg-blobs" ref={bgRef}>
          <div className="blob-row">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>
            <div className="blob blob-4"></div>
          </div>
        </div>
      </section>
      <section id="section-header">
        <header className="header">
          <button className="back-btn" aria-label="Go back">
            <img src="/images/139_6931.svg" alt="" />
          </button>
          <h1 className="header-title">Riwayat lainnya</h1>
        </header>
      </section>
      <section id="section-summary">
        <div className="summary-container">
          <div className="summary-card">
            <div className="summary-content">
              <span className="summary-subtitle">Transaksi lainnya</span>
              <h2 className="summary-title">Jumlah transaksi</h2>
              <span className="summary-desc">Catatan transaksi lainnya tersedia disini</span>
            </div>
            <div className="summary-image-wrapper">
              <img src="/images/50e0a5bd92550ad3fa4965f3b04253fd629e87a5.png" alt="Transaction Summary" className="summary-img" />
            </div>
          </div>
        </div>
      </section>
      <section id="section-history">
        <div className="history-container">
    
          {/* Group: Hari ini */}
          <div className="date-group">
            <h3 className="date-header">Hari ini</h3>
            <div className="transaction-list">
              <div className="timeline-line"></div>
        
              <div className="transaction-item">
                <div className="timeline-dot dot-green"></div>
                <div className="tx-card">
                  <div className="tx-info">
                    <h4 className="tx-title">Hadiah lucky draw</h4>
                    <p className="tx-desc">Melakukan putaran hadiah dan mendapatkan bonus tambahan</p>
                    <span className="tx-time">08:40 WIB</span>
                  </div>
                  <span className="tx-amount text-green">+Rp 250.000</span>
                </div>
              </div>

              <div className="transaction-item">
                <div className="timeline-dot dot-green"></div>
                <div className="tx-card">
                  <div className="tx-info">
                    <h4 className="tx-title">Hadiah lucky draw</h4>
                    <p className="tx-desc">Melakukan putaran hadiah dan mendapatkan Nama barang</p>
                    <span className="tx-time">07:20 WIB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Group: 8 Des 2026 */}
          <div className="date-group">
            <h3 className="date-header">8 Des 2026</h3>
            <div className="transaction-list">
              <div className="timeline-line"></div>
        
              <div className="transaction-item">
                <div className="timeline-dot dot-green"></div>
                <div className="tx-card">
                  <div className="tx-info">
                    <h4 className="tx-title">Sentra menambahkan</h4>
                    <p className="tx-desc">Kamu mendapatkan saldo tambahan dari Sentra sebesar,</p>
                    <span className="tx-time">15:02 WIB</span>
                  </div>
                  <span className="tx-amount text-green">+Rp 50.000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Group: 5 Des 2026 */}
          <div className="date-group">
            <h3 className="date-header">5 Des 2026</h3>
            <div className="transaction-list">
              <div className="timeline-line"></div>
        
              <div className="transaction-item">
                <div className="timeline-dot dot-red"></div>
                <div className="tx-card">
                  <div className="tx-info">
                    <h4 className="tx-title">Saldo digunakan</h4>
                    <p className="tx-desc">Mengaktifkan instrumen Nama Produk sebesar,</p>
                    <span className="tx-time">11:15 WIB</span>
                  </div>
                  <span className="tx-amount text-red">-Rp 120.000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Group: 3 Des 2026 */}
          <div className="date-group">
            <h3 className="date-header">3 Des 2026</h3>
            <div className="transaction-list">
              <div className="timeline-line"></div>
        
              <div className="transaction-item">
                <div className="timeline-dot dot-green"></div>
                <div className="tx-card">
                  <div className="tx-info">
                    <h4 className="tx-title">Saldo bertambah</h4>
                    <p className="tx-desc">Saldo dikembalikan dari penarikan yang dibatalkan,</p>
                    <span className="tx-time">07:58 WIB</span>
                  </div>
                  <span className="tx-amount text-green">+Rp 100.000.000</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
