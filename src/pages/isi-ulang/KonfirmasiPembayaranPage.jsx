export default function KonfirmasiPembayaranPage() {
  return (
    <div className="page page-konfirmasi-pembayaran">
      <style>{`
/* ---- global (scoped under .page-konfirmasi-pembayaran) ---- */
.page-konfirmasi-pembayaran *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-konfirmasi-pembayaran{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
  padding-bottom: 120px;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

.page-konfirmasi-pembayaran .section-content{
  position: relative;
  z-index: 1;
}

.page-konfirmasi-pembayaran .section-title{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  margin: 24px 20px 10px;
}

.page-konfirmasi-pembayaran .card{
  background-color: #ffffff;
  border-radius: 18px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  margin: 0 20px;
}

.page-konfirmasi-pembayaran .global-bg-image{
  position: absolute;
  top: 451px;
  left: -26px;
  width: 465px;
  height: 431px;
  z-index: 0;
  pointer-events: none;
}
/* ---- sections (scoped under .page-konfirmasi-pembayaran) ---- */

/* CSS for section section:Header */
.page-konfirmasi-pembayaran .header{
    display: flex;
    align-items: center;
    padding: 12px 16px;
    gap: 12px;
    height: 60px;
  }
  .page-konfirmasi-pembayaran .back-btn{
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
  }
  .page-konfirmasi-pembayaran .icon-badge{
    width: 32px;
    height: 32px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 8px;
    font-weight: 600;
    line-height: 10.9px;
    color: #94a3b8;
  }
  .page-konfirmasi-pembayaran .title-container{
    display: flex;
    flex-direction: column;
  }
  .page-konfirmasi-pembayaran .title{
    font-size: 15px;
    font-weight: 700;
    color: #0f172a;
    line-height: 20.43px;
  }
  .page-konfirmasi-pembayaran .subtitle{
    font-size: 11px;
    color: #94a3b8;
    margin-top: 2px;
  }

/* CSS for section section:Nominal */
.page-konfirmasi-pembayaran .nominal-card{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    margin-top: 16px;
  }
  .page-konfirmasi-pembayaran .nominal-left{
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .page-konfirmasi-pembayaran .nominal-label{
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .page-konfirmasi-pembayaran .dot-container{
    width: 13px;
    height: 13px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-konfirmasi-pembayaran .dot{
    width: 7px;
    height: 7px;
    background-color: #16a34a;
    border-radius: 50%;
    box-shadow: 0 0 0 3px #dcfce7;
  }
  .page-konfirmasi-pembayaran .label-text{
    font-size: 12px;
    color: #64748b;
  }
  .page-konfirmasi-pembayaran .nominal-value{
    font-size: 20px;
    font-weight: 700;
    line-height: 27.24px;
    color: #0f172a;
  }
  .page-konfirmasi-pembayaran .percentage-pill{
    background-color: #f0fdf4;
    color: #16a34a;
    font-size: 11px;
    font-weight: 700;
    line-height: 14.98px;
    padding: 4px 8px;
    border-radius: 8px;
  }

/* CSS for section section:Quantity */
.page-konfirmasi-pembayaran .quantity-card{
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .page-konfirmasi-pembayaran .stepper-container{
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .page-konfirmasi-pembayaran .step-btn{
    width: 44px;
    height: 44px;
    background-color: #f1f5f9;
    border: none;
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: default;
  }
  .page-konfirmasi-pembayaran .step-value{
    flex-grow: 1;
    height: 44px;
    background-color: #f8fafc;
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 20px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-konfirmasi-pembayaran .helper-text{
    text-align: center;
    font-size: 11px;
    line-height: 14.98px;
    color: #94a3b8;
  }

/* CSS for section section:NetGains */
.page-konfirmasi-pembayaran .gains-card{
    padding: 4px 16px;
  }
  .page-konfirmasi-pembayaran .gain-row{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
  }
  .page-konfirmasi-pembayaran .border-bottom{
    border-bottom: 1px solid #f1f5f9;
  }
  .page-konfirmasi-pembayaran .gain-info{
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-konfirmasi-pembayaran .gain-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-konfirmasi-pembayaran .gain-desc{
    font-size: 11px;
    color: #94a3b8;
  }
  .page-konfirmasi-pembayaran .gain-value-pill{
    background-color: #f1f5f9;
    color: #94a3b8;
    font-size: 12px;
    font-weight: 400;
    line-height: 16.34px;
    min-width: 108px;
    height: 38px;
    white-space: nowrap;
    display: flex;
    align-items: center;
    padding: 0 10px;
    border-radius: 10px;
  }

/* CSS for section section:Details */
.page-konfirmasi-pembayaran .details-card{
    padding: 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-konfirmasi-pembayaran .detail-row{
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .page-konfirmasi-pembayaran .detail-label{
    font-size: 13px;
    color: #64748b;
  }
  .page-konfirmasi-pembayaran .detail-val{
    font-size: 13px;
    font-weight: 600;
    color: #0f172a;
  }
  .page-konfirmasi-pembayaran .total-row{
    padding-top: 12px;
    border-top: 1px solid #e2e8f0;
  }
  .page-konfirmasi-pembayaran .total-val{
    font-size: 16px;
    font-weight: 700;
    line-height: 21.79px;
  }

/* CSS for section section:BottomBar */
.page-konfirmasi-pembayaran .bottom-bar{
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 412px;
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    padding: 14px 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    z-index: 10;
  }
  .page-konfirmasi-pembayaran .balance-row{
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .page-konfirmasi-pembayaran .balance-label{
    font-size: 12px;
    color: #64748b;
  }
  .page-konfirmasi-pembayaran .balance-val{
    font-size: 12px;
    font-weight: 700;
    line-height: 16.34px;
    color: #0f172a;
  }
  .page-konfirmasi-pembayaran .confirm-btn{
    width: 100%;
    height: 50px;
    border: none;
    border-radius: 14px;
    background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    cursor: pointer;
  }
      `}</style>
      <section id="section-header" className="section-content">
        <header className="header">
          <button className="back-btn">
            <img src="/images/51_104.svg" alt="Back" />
          </button>
          <div className="icon-badge">Ikon</div>
          <div className="title-container">
            <h1 className="title">Transaksi Emas</h1>
            <p className="subtitle">XAU · Logam mulia</p>
          </div>
        </header>
      </section>
      <section id="section-nominal" className="section-content">
        <div className="card nominal-card">
          <div className="nominal-left">
            <div className="nominal-label">
              <div className="dot-container">
                <div className="dot"></div>
              </div>
              <span className="label-text">Nominal yang harus diselesaikan</span>
            </div>
            <div className="nominal-value">Rp 2.154.552</div>
          </div>
          <div className="nominal-right">
            <div className="percentage-pill">+1,24%</div>
          </div>
        </div>
      </section>
      <section id="section-quantity" className="section-content">
        <h2 className="section-title">Jumlah</h2>
        <div className="card quantity-card">
          <div className="stepper-container">
            <button className="step-btn">
              <img src="/images/51_133.svg" alt="-" />
            </button>
            <div className="step-value">1</div>
            <button className="step-btn">
              <img src="/images/51_141.svg" alt="+" />
            </button>
          </div>
          <p className="helper-text">Minimal 1 pembelian dalam satu nota</p>
        </div>
      </section>
      <section id="section-net-gains" className="section-content">
        <h2 className="section-title">Realized Net Gains</h2>
        <div className="card gains-card">
          <div className="gain-row border-bottom">
            <div className="gain-info">
              <div className="gain-title">Net gains per day</div>
              <div className="gain-desc">Estimasi net yang akan didapatkan</div>
            </div>
            <div className="gain-value-pill">Rp 2.000</div>
          </div>
          <div className="gain-row">
            <div className="gain-info">
              <div className="gain-title">Net gains estimate</div>
              <div className="gain-desc">Estimasi net yang akan didapatkan</div>
            </div>
            <div className="gain-value-pill">Rp 2.500</div>
          </div>
        </div>
      </section>
      <img src="/images/e0feec00849cb9a82e72d0a0f9e417a0f04c89f9.png" className="global-bg-image" alt="" />
      <section id="section-details" className="section-content">
        <h2 className="section-title">Rincian</h2>
        <div className="card details-card">
          <div className="detail-row">
            <span className="detail-label">Harga per instrumen</span>
            <span className="detail-val">Rp 2.154.552</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Jumlah</span>
            <span className="detail-val">2</span>
          </div>
          <div className="detail-row total-row">
            <span className="detail-label">Total</span>
            <span className="detail-val total-val">Rp 4.309.104</span>
          </div>
        </div>
      </section>
      <section id="section-bottom-bar">
        <div className="bottom-bar">
          <div className="balance-row">
            <span className="balance-label">Saldo tersedia</span>
            <span className="balance-val">Rp 96.500.000</span>
          </div>
          <button className="confirm-btn">Konfirmasi Beli</button>
        </div>
      </section>
    </div>
  );
}
