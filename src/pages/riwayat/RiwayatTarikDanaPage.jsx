export default function RiwayatTarikDanaPage() {
  return (
    <div className="page page-riwayat-tarik-dana">
      <style>{`
/* ---- global (scoped under .page-riwayat-tarik-dana) ---- */
.page-riwayat-tarik-dana{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0 0 36px 0;
  max-width: 418px;
  background-color: #f5f7fa;
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
}

.page-riwayat-tarik-dana *{
  box-sizing: border-box;
  font-size: 11.5px;
  line-height: 15.66px;
}

.page-riwayat-tarik-dana h1, .page-riwayat-tarik-dana h2, .page-riwayat-tarik-dana h3, .page-riwayat-tarik-dana p{
  margin: 0;
}

.page-riwayat-tarik-dana .text-dark{ color: #0f172a; }
.page-riwayat-tarik-dana .text-gray{ color: #64748b; }
.page-riwayat-tarik-dana .text-light-gray{ color: #94a3b8; }
.page-riwayat-tarik-dana .text-green{ color: #15803d; }

.page-riwayat-tarik-dana .font-bold{ font-weight: 700; }
.page-riwayat-tarik-dana .font-medium{ font-weight: 500; }
.page-riwayat-tarik-dana .font-normal{ font-weight: 400; }

.page-riwayat-tarik-dana .text-xs{ font-size: 12px; line-height: 1.2; }
.page-riwayat-tarik-dana .text-sm{ font-size: 14px; line-height: 1.2; }
.page-riwayat-tarik-dana .text-base{ font-size: 16px; line-height: 21.79px; }
.page-riwayat-tarik-dana .text-lg{ font-size: 20px; line-height: 1.2; }
.page-riwayat-tarik-dana .text-xl{ font-size: 24px; line-height: 1.2; }

.page-riwayat-tarik-dana .glass-card{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
/* ---- sections (scoped under .page-riwayat-tarik-dana) ---- */

/* CSS for section section:Background */
.page-riwayat-tarik-dana #section-background{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}
.page-riwayat-tarik-dana .bg-blob{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.page-riwayat-tarik-dana .blob-1{
  background-color: #60a5fa;
  opacity: 0.4;
  width: 260px; height: 260px;
  top: 40px; left: -80px;
}
.page-riwayat-tarik-dana .blob-2{
  background-color: #cbd5e1;
  opacity: 0.9;
  width: 240px; height: 240px;
  top: 90px; right: -90px;
}
.page-riwayat-tarik-dana .blob-3{
  background-color: #93c5fd;
  opacity: 0.45;
  width: 230px; height: 230px;
  top: 430px; left: -60px;
}
.page-riwayat-tarik-dana .blob-4{
  background-color: #3b82f6;
  opacity: 0.28;
  width: 260px; height: 260px;
  top: 600px; right: -70px;
}
.page-riwayat-tarik-dana .blob-5{
  background-color: #bae6fd;
  opacity: 0.55;
  width: 240px; height: 240px;
  top: 880px; left: 10px;
}

/* CSS for section section:Header */
.page-riwayat-tarik-dana .app-header{
  display: flex;
  align-items: center;
  gap: 12px;
  height: 60px;
  padding: 0 16px;
}
.page-riwayat-tarik-dana .back-btn{
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  outline: none;
}
.page-riwayat-tarik-dana .back-btn img{
  width: 18px;
  height: 18px;
}

/* CSS for section section:Summary */
.page-riwayat-tarik-dana #section-summary{
  padding: 4px 23px 10px;
}
.page-riwayat-tarik-dana .summary-card{
  border-radius: 22px;
  padding: 16px;
  display: flex;
  flex-direction: column;
}
.page-riwayat-tarik-dana .mt-2{ margin-top: 2px; }
.page-riwayat-tarik-dana .mt-4{ margin-top: 4px; }
.page-riwayat-tarik-dana .mt-6{ margin-top: 6px; }
.page-riwayat-tarik-dana .mt-8{ margin-top: 8px; }
.page-riwayat-tarik-dana .mt-16{ margin-top: 16px; }

.page-riwayat-tarik-dana .summary-stats{
  display: flex;
  align-items: center;
  gap: 6px;
}
.page-riwayat-tarik-dana .badge-green{
  background-color: #dcfce7;
  color: #15803d;
  padding: 2px 6px;
  border-radius: 5px;
}
.page-riwayat-tarik-dana .chart-img{
  width: 100%;
  height: auto;
  display: block;
}
.page-riwayat-tarik-dana .chart-labels{
  display: flex;
  justify-content: space-between;
  padding: 0 2px;
}
.page-riwayat-tarik-dana .summary-bottom{
  display: flex;
  border-top: 1px solid rgba(148, 163, 184, 0.25);
  padding-top: 12px;
}
.page-riwayat-tarik-dana .summary-bottom-item{
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.page-riwayat-tarik-dana .summary-bottom-item:last-child{
  border-left: 1px solid rgba(148, 163, 184, 0.25);
  padding-left: 14px;
}

/* CSS for section section:Transactions */
.page-riwayat-tarik-dana #section-transactions{
  padding: 0 23px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-riwayat-tarik-dana .transaction-group{
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}
.page-riwayat-tarik-dana .group-title{
  margin-top: 10px;
  margin-bottom: 0;
}
.page-riwayat-tarik-dana .transaction-card{
  border-radius: 16px;
  padding: 16px 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-riwayat-tarik-dana .tc-header{
  display: flex;
  align-items: center;
  gap: 10px;
}
.page-riwayat-tarik-dana .bank-logo{
  width: 52px;
  height: 18px;
  object-fit: contain;
}
.page-riwayat-tarik-dana .tc-header-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-riwayat-tarik-dana .tc-body{
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 6px;
}
.page-riwayat-tarik-dana .tc-tracker{
  display: flex;
  align-items: flex-start;
  margin-top: 8px;
}
.page-riwayat-tarik-dana .tracker-step{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 92px;
}
.page-riwayat-tarik-dana .tracker-step .dot{
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: rgba(148, 163, 184, 0.3);
  box-shadow: inset 0 0 0 3px rgba(255, 255, 255, 0.9);
}
.page-riwayat-tarik-dana .tracker-step.active .dot{
  background-color: #16a34a;
  animation: rtdTrackerBlink 1.2s ease-in-out infinite;
}
.page-riwayat-tarik-dana .tracker-step.active ~ .tracker-step.active .dot{
  animation-delay: 0.25s;
}
@keyframes rtdTrackerBlink{
  0%, 100%{ opacity: 1; box-shadow: inset 0 0 0 3px rgba(255, 255, 255, 0.9), 0 0 0 0 rgba(22, 163, 74, 0.45); }
  50%{ opacity: 0.35; box-shadow: inset 0 0 0 3px rgba(255, 255, 255, 0.9), 0 0 0 4px rgba(22, 163, 74, 0); }
}
@media (prefers-reduced-motion: reduce){
  .page-riwayat-tarik-dana .tracker-step.active .dot{
    animation: none;
  }
}
.page-riwayat-tarik-dana .tracker-step.error .dot{
  background-color: #dc2626;
}
.page-riwayat-tarik-dana .tracker-step span{
  font-size: 10px;
  color: #94a3b8;
  font-weight: 400;
  line-height: 13.62px;
}
.page-riwayat-tarik-dana .tracker-step.active span, .page-riwayat-tarik-dana .tracker-step.error span{
  color: #0f172a;
  font-size: 10px;
  font-weight: 600;
  line-height: 13.62px;
}
.page-riwayat-tarik-dana .tracker-line{
  flex: 1;
  height: 2px;
  background-color: rgba(148, 163, 184, 0.35);
  margin-top: 6px;
}
.page-riwayat-tarik-dana .tracker-line.active{
  background-color: #16a34a;
}

/* ---- Figma-exact typography overrides ---- */
.page-riwayat-tarik-dana .summary-top > .text-xs.text-gray{ font-size: 11.5px; font-weight: 400; line-height: 15.66px; color: #64748b; }
.page-riwayat-tarik-dana .text-xl.font-bold.text-dark{ font-size: 25px; font-weight: 700; line-height: 31px; color: #0f172a; }
.page-riwayat-tarik-dana .badge-green.text-xs.font-bold{ font-size: 11px; font-weight: 700; line-height: 14.98px; color: #15803d; }
.page-riwayat-tarik-dana .summary-stats > .text-xs.text-gray{ font-size: 11.5px; font-weight: 400; line-height: 15.66px; color: #64748b; }
.page-riwayat-tarik-dana .chart-labels span{ font-size: 11.5px; font-weight: 400; line-height: 15.66px; color: #64748b; }
.page-riwayat-tarik-dana .summary-bottom-item p.text-xs.text-gray{ font-size: 11.5px; font-weight: 400; line-height: 15.66px; color: #64748b; }
.page-riwayat-tarik-dana .summary-bottom-item p.text-sm.font-bold.text-dark{ font-size: 14px; font-weight: 700; line-height: 19.07px; color: #0f172a; }
.page-riwayat-tarik-dana .group-title{ font-size: 12.5px; font-weight: 700; line-height: 17.02px; color: #64748b; }
.page-riwayat-tarik-dana .tc-header-info .text-sm.font-bold.text-dark{ font-size: 13px; font-weight: 700; line-height: 17.71px; color: #0f172a; }
.page-riwayat-tarik-dana .tc-header-info .text-xs.text-light-gray{ font-size: 10.5px; font-weight: 400; line-height: 14.3px; color: #94a3b8; }
.page-riwayat-tarik-dana .tc-body .text-xs.text-light-gray{ font-size: 10.5px; font-weight: 400; line-height: 14.3px; color: #94a3b8; }
.page-riwayat-tarik-dana .tc-body .text-lg.font-bold.text-dark{ font-size: 20px; font-weight: 700; line-height: 26px; color: #0f172a; }
.page-riwayat-tarik-dana .tc-body .text-xs.text-gray{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: #64748b; }
      `}</style>
      <section id="section-background">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
        <div className="bg-blob blob-3"></div>
        <div className="bg-blob blob-4"></div>
        <div className="bg-blob blob-5"></div>
      </section>
      <section id="section-header">
        <header className="app-header">
          <button className="back-btn glass-card">
            <img src="/images/133_5185.svg" alt="Back" />
          </button>
          <h1 className="text-base font-bold text-dark">Riwayat tarik dana</h1>
        </header>
      </section>
      <section id="section-summary">
        <div className="summary-card glass-card">
          <div className="summary-top">
            <p className="text-xs text-gray">Total dana terkirim</p>
            <h2 className="text-xl font-bold text-dark mt-2">Rp 21.000.000</h2>
            {/* <div className="summary-stats mt-6">
              <span className="badge-green text-xs font-bold">+67%</span>
              <span className="text-xs text-gray">hari ini dibanding hari kemarin</span>
            </div> */}
          </div>
    
          <div className="summary-chart mt-16">
            <img src="/images/133_5199.svg" alt="Chart" className="chart-img" />
            <div className="chart-labels text-xs text-gray mt-8">
              <span>Jul</span>
              <span>Agu</span>
              <span>Sep</span>
              <span>Okt</span>
              <span>Nov</span>
              <span>Des</span>
            </div>
          </div>

          <div className="summary-bottom mt-16">
            <div className="summary-bottom-item">
              <p className="text-xs text-gray">Bulan ini</p>
              <p className="text-sm font-bold text-dark mt-4">Rp 7.500.000</p>
            </div>
            <div className="summary-bottom-item">
              <p className="text-xs text-gray">Transaksi</p>
              <p className="text-sm font-bold text-dark mt-4">24 · 20 terkirim</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-transactions">
        {/* Group: Hari ini */}
        <div className="transaction-group">
          <h3 className="group-title text-sm font-bold text-gray">Hari ini</h3>
    
          {/* Card 1 */}
          <div className="transaction-card glass-card">
            <div className="tc-header">
              <img src="/images/d7f3255a9bd0d511e81c7a877cecb6a3f257008c.png" alt="BCA" className="bank-logo" />
              <div className="tc-header-info">
                <p className="text-sm font-bold text-dark">Bank BCA •••• 4821</p>
                <p className="text-xs text-light-gray">23:10 WIB · 20261217231019</p>
              </div>
            </div>
            <div className="tc-body">
              <p className="text-xs text-light-gray">Dana diterima</p>
              <p className="text-lg font-bold text-dark">Rp 4.500.000</p>
              <p className="text-xs text-gray">Rp 5.000.000 − biaya admin Rp 500.000</p>
            </div>
            <div className="tc-tracker">
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diajukan</span>
              </div>
              <div className="tracker-line active"></div>
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diproses</span>
              </div>
              <div className="tracker-line"></div>
              <div className="tracker-step">
                <div className="dot"></div>
                <span>Terkirim</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="transaction-card glass-card">
            <div className="tc-header">
              <img src="/images/d7f3255a9bd0d511e81c7a877cecb6a3f257008c.png" alt="BCA" className="bank-logo" />
              <div className="tc-header-info">
                <p className="text-sm font-bold text-dark">Bank BCA •••• 4821</p>
                <p className="text-xs text-light-gray">14:02 WIB · 20261217140211</p>
              </div>
            </div>
            <div className="tc-body">
              <p className="text-xs text-light-gray">Dana diterima</p>
              <p className="text-lg font-bold text-dark">Rp 2.700.000</p>
              <p className="text-xs text-gray">Rp 3.000.000 − biaya admin Rp 300.000</p>
            </div>
            <div className="tc-tracker">
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diajukan</span>
              </div>
              <div className="tracker-line active"></div>
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diproses</span>
              </div>
              <div className="tracker-line active"></div>
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Terkirim</span>
              </div>
            </div>
          </div>
        </div>

        {/* Group: Kemarin */}
        <div className="transaction-group">
          <h3 className="group-title text-sm font-bold text-gray">Kemarin</h3>
    
          {/* Card 3 */}
          <div className="transaction-card glass-card">
            <div className="tc-header">
              <img src="/images/d7f3255a9bd0d511e81c7a877cecb6a3f257008c.png" alt="BCA" className="bank-logo" />
              <div className="tc-header-info">
                <p className="text-sm font-bold text-dark">Bank BCA •••• 4821</p>
                <p className="text-xs text-light-gray">19:45 WIB · 20261216194507</p>
              </div>
            </div>
            <div className="tc-body">
              <p className="text-xs text-light-gray">Dana diterima</p>
              <p className="text-lg font-bold text-dark">Rp 1.800.000</p>
              <p className="text-xs text-gray">Rp 2.000.000 − biaya admin Rp 200.000</p>
            </div>
            <div className="tc-tracker">
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diajukan</span>
              </div>
              <div className="tracker-line active"></div>
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diproses</span>
              </div>
              <div className="tracker-line active"></div>
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Terkirim</span>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="transaction-card glass-card">
            <div className="tc-header">
              <img src="/images/d7f3255a9bd0d511e81c7a877cecb6a3f257008c.png" alt="BCA" className="bank-logo" />
              <div className="tc-header-info">
                <p className="text-sm font-bold text-dark">Bank BCA •••• 4821</p>
                <p className="text-xs text-light-gray">09:20 WIB · 20261216092003</p>
              </div>
            </div>
            <div className="tc-body">
              <p className="text-xs text-light-gray">Dana kembali ke saldo</p>
              <p className="text-lg font-bold text-dark">Rp 1.500.000</p>
              <p className="text-xs text-gray">Rp 1.500.000 − biaya admin Rp 0</p>
            </div>
            <div className="tc-tracker">
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diajukan</span>
              </div>
              <div className="tracker-line active"></div>
              <div className="tracker-step active">
                <div className="dot"></div>
                <span>Diproses</span>
              </div>
              <div className="tracker-line"></div>
              <div className="tracker-step error">
                <div className="dot"></div>
                <span>Dikembalikan</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
