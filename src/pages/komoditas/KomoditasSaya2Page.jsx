import BottomNav from '../../components/BottomNav.jsx';

export default function KomoditasSaya2Page() {
  return (
    <div className="page page-komoditas-saya-2">
      <style>{`
/* ---- global (scoped under .page-komoditas-saya-2) ---- */
.page-komoditas-saya-2{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e1e7ef;
  -webkit-font-smoothing: antialiased;
}
.page-komoditas-saya-2 *{
  box-sizing: border-box;
}
.page-komoditas-saya-2 .mobile-section{
  max-width: 412px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  padding: 0 20px;
}
.page-komoditas-saya-2 .glass-card{
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.95);
}
/* Colors */
.page-komoditas-saya-2 .text-slate-900{ color: #0f172a; }
.page-komoditas-saya-2 .text-slate-600{ color: #475569; }
.page-komoditas-saya-2 .text-slate-500{ color: #64748b; }
.page-komoditas-saya-2 .text-slate-400{ color: #94a3b8; }
.page-komoditas-saya-2 .text-green-600{ color: #16a34a; }
.page-komoditas-saya-2 .text-green-700{ color: #15803d; }
.page-komoditas-saya-2 .text-white{ color: #ffffff; }
.page-komoditas-saya-2 .bg-white-70{ background-color: rgba(255, 255, 255, 0.7); }
.page-komoditas-saya-2 .bg-white-18{ background-color: rgba(255, 255, 255, 0.18); }
.page-komoditas-saya-2 .bg-green-100{ background-color: rgba(220, 252, 231, 0.85); }
.page-komoditas-saya-2 .bg-slate-50{ background-color: #f8fafc; }
.page-komoditas-saya-2 .bg-orange-400{ background-color: #f59e0b; }
.page-komoditas-saya-2 .bg-orange-600{ background-color: #ea580c; }
.page-komoditas-saya-2 .bg-green-600{ background-color: #16a34a; }
/* Typography */
.page-komoditas-saya-2 .font-bold{ font-weight: 700; }
.page-komoditas-saya-2 .text-xs{ font-size: 10px; line-height: 13.62px; }
.page-komoditas-saya-2 .text-sm{ font-size: 11px; line-height: 14.98px; }
.page-komoditas-saya-2 .text-base{ font-size: 12px; line-height: 16.34px;
  font-weight: 700;
}
.page-komoditas-saya-2 .text-lg{ font-size: 15px; line-height: 20.43px; }
.page-komoditas-saya-2 .text-xl{ font-size: 22px; line-height: 29.96px; }
.page-komoditas-saya-2 .text-2xl{ font-size: 22px; line-height: 29.96px; }
/* Layout */
.page-komoditas-saya-2 .flex{ display: flex; }
.page-komoditas-saya-2 .flex-col{ display: flex; flex-direction: column; }
.page-komoditas-saya-2 .items-center{ align-items: center; }
.page-komoditas-saya-2 .items-end{ align-items: flex-end; }
.page-komoditas-saya-2 .justify-between{ justify-content: space-between; }
.page-komoditas-saya-2 .justify-center{ justify-content: center; }
.page-komoditas-saya-2 .flex-1{ flex: 1; }
.page-komoditas-saya-2 .grid{ display: grid; }
.page-komoditas-saya-2 .grid-cols-3{ grid-template-columns: repeat(3, 1fr); }
/* Spacing */
.page-komoditas-saya-2 .mt-0-5{ margin-top: 2px; }
.page-komoditas-saya-2 .mt-1{ margin-top: 2px; }
.page-komoditas-saya-2 .mt-3{ margin-top: 12px; }
.page-komoditas-saya-2 .mt-4{ margin-top: 16px; }
.page-komoditas-saya-2 .mb-2{ margin-bottom: 8px; }
.page-komoditas-saya-2 .mb-3{ margin-bottom: 12px; }
.page-komoditas-saya-2 .mb-24{ margin-bottom: 96px; }
.page-komoditas-saya-2 .pt-3{ padding-top: 12px; }
.page-komoditas-saya-2 .p-1{ padding: 4px; }
.page-komoditas-saya-2 .px-2{ padding-left: 7px; padding-right: 7px; }
.page-komoditas-saya-2 .px-3{ padding-left: 12px; padding-right: 12px; }
.page-komoditas-saya-2 .py-0-5{ padding-top: 2px; padding-bottom: 2px; }
.page-komoditas-saya-2 .py-2{ padding-top: 8px; padding-bottom: 8px; }
.page-komoditas-saya-2 .pl-4{ padding-left: 16px; }
.page-komoditas-saya-2 .gap-1{ gap: 4px; }
.page-komoditas-saya-2 .gap-2{ gap: 8px; }
.page-komoditas-saya-2 .gap-3{ gap: 12px; }
.page-komoditas-saya-2 .gap-y-3{ row-gap: 12px; }
/* Sizing */
.page-komoditas-saya-2 .w-full{ width: 100%; }
.page-komoditas-saya-2 .h-full{ height: 100%; }
.page-komoditas-saya-2 .w-half{ width: 50%; }
.page-komoditas-saya-2 .w-2{ width: 8px; }
.page-komoditas-saya-2 .h-2{ height: 8px; }
.page-komoditas-saya-2 .w-4{ width: 16px; }
.page-komoditas-saya-2 .h-4{ height: 16px; }
.page-komoditas-saya-2 .w-10{ width: 42px; }
.page-komoditas-saya-2 .h-10{ height: 42px; }
.page-komoditas-saya-2 .h-8{ height: 34px; }
/* Borders & Radius */
.page-komoditas-saya-2 .rounded{ border-radius: 4px; }
.page-komoditas-saya-2 .rounded-md{ border-radius: 6px; }
.page-komoditas-saya-2 .rounded-lg{ border-radius: 10px; }
.page-komoditas-saya-2 .rounded-xl{ border-radius: 12px; }
.page-komoditas-saya-2 .rounded-2xl{ border-radius: 14px; }
.page-komoditas-saya-2 .rounded-full{ border-radius: 9999px; }
.page-komoditas-saya-2 .border{ border-width: 1px; border-style: solid; }
.page-komoditas-saya-2 .border-t{ border-top-width: 1px; border-top-style: solid; }
.page-komoditas-saya-2 .border-slate-300{ border-color: #cbd5e1; }
.page-komoditas-saya-2 .border-slate-200{ border-top-color: rgba(148, 163, 184, 0.22); }
.page-komoditas-saya-2 .overflow-hidden{ overflow: hidden; }
/* ---- sections (scoped under .page-komoditas-saya-2) ---- */

/* CSS for section section:Background */
.page-komoditas-saya-2 #section-background{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  z-index: 0;
  background-color: #f5f7fa;
  overflow: hidden;
  pointer-events: none;
}
.page-komoditas-saya-2 .bg-container{
  position: relative;
  width: 100%;
  height: 100%;
}
.page-komoditas-saya-2 .blur-circle{
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
}
.page-komoditas-saya-2 .blur-1{ background: #1e3a8a; width: 260px; height: 260px; top: 20px; left: -90px; opacity: 0.35; }
.page-komoditas-saya-2 .blur-2{ background: #93c5fd; width: 240px; height: 240px; top: 120px; left: 262px; opacity: 0.5; }
.page-komoditas-saya-2 .blur-3{ background: #0f172a; width: 240px; height: 240px; top: 560px; left: -70px; opacity: 0.22; }
.page-komoditas-saya-2 .blur-4{ background: #3b82f6; width: 260px; height: 260px; top: 900px; left: 232px; opacity: 0.3; }
.page-komoditas-saya-2 .blur-5{ background: #bfdbfe; width: 240px; height: 240px; top: 1250px; left: -60px; opacity: 0.7; }
.page-komoditas-saya-2 .top-right-img{
  position: absolute;
  top: -116px;
  left: 294px;
  width: 120px;
  height: 160px;
  object-fit: cover;
}

/* CSS for section section:Header */
.page-komoditas-saya-2 .header-content{
  padding-top: 18px;
  padding-bottom: 25px;
}
.page-komoditas-saya-2 .header-content p.mt-1{
  font-size: 12px;
  font-weight: 400;
  line-height: 16.34px;
}

/* CSS for section section:SummaryCards */
.page-komoditas-saya-2 .summary-card{
  border-radius: 20px;
  padding: 16px;
}
.page-komoditas-saya-2 .summary-card .mt-4{
  margin-top: 23px;
}
.page-komoditas-saya-2 .summary-card .text-base.mt-1{
  font-size: 15px;
  font-weight: 700;
  line-height: 20.43px;
}
.page-komoditas-saya-2 .sebaran-card{
  border-radius: 16px;
  padding: 16px;
}
.page-komoditas-saya-2 .divider{
  width: 1px;
  background-color: rgba(148, 163, 184, 0.25);
  margin: 0 16px;
}
.page-komoditas-saya-2 .progress-bar{
  height: 10px;
  border-radius: 5px;
  gap: 2px;
}
.page-komoditas-saya-2 .legend{ gap: 12px; }
.page-komoditas-saya-2 .legend-item{ gap: 5px; }

/* CSS for section section:Tabs */
.page-komoditas-saya-2 .badge{
  font-size: 11px;
  line-height: 14.98px;
  padding: 2px 6px;
  border-radius: 8px;
  font-weight: 700;
}
.page-komoditas-saya-2 .sebaran-card .legend{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
}
.page-komoditas-saya-2 .distribution-empty{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  color: #94a3b8;
}
.page-komoditas-saya-2 .tab.active{
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
}
.page-komoditas-saya-2 .tab span{ text-align: center; }
.page-komoditas-saya-2 .shadow-md{ box-shadow: 0px 6px 14px 0px rgba(15, 23, 42, 0.18); }

/* CSS for section section:ProductCard */
.page-komoditas-saya-2 #section-product{
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-komoditas-saya-2 .product-card{
  border-radius: 18px;
  padding: 14px 16px;
}
.page-komoditas-saya-2 .product-card .rounded-full .text-xs{
  font-size: 9px;
  font-weight: 600;
  line-height: 12.26px;
  text-align: center;
}
.page-komoditas-saya-2 .product-card .text-green-600.text-base{
  font-size: 14px;
  line-height: 19.07px;
  text-align: right;
}
.page-komoditas-saya-2 .product-card .text-xs.mt-1{
  font-weight: 700;
  line-height: 20px;
  text-align: right;
}
.page-komoditas-saya-2 .product-card .grid .text-xs{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
}
.page-komoditas-saya-2 .product-card .grid .text-sm{
  font-size: 13px;
  font-weight: 600;
  line-height: 17.71px;
}
.page-komoditas-saya-2 .product-card .grid > div:last-child .text-xs{
  font-size: 10px;
  line-height: 13.62px;
}
.page-komoditas-saya-2 .product-card .grid > div:last-child .text-sm{
  font-size: 11.5px;
  line-height: 15.66px;
}
.page-komoditas-saya-2 .product-card .bg-slate-50 .text-sm{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
}
      `}</style>
      <section id="section-background">
        <div className="bg-container">
          <div className="blur-circle blur-1"></div>
          <div className="blur-circle blur-2"></div>
          <div className="blur-circle blur-3"></div>
          <div className="blur-circle blur-4"></div>
          <div className="blur-circle blur-5"></div>
          <img src="/images/af7c8b46515887c5cb9c123eb1f7b7ae1ee5ad2e.png" className="top-right-img" alt="" />
        </div>
      </section>
      <section id="section-header" className="mobile-section">
        <header className="header-content">
          <h1 className="text-slate-900 font-bold text-xl">Instrumen saat ini</h1>
          <p className="text-slate-500 text-sm mt-1">Pantau posisi yang sedang kamu pegang.</p>
        </header>
      </section>
      <section id="section-summary" className="mobile-section">
        <div className="glass-card summary-card mb-3">
          <div className="flex items-center gap-1">
            <span className="text-slate-500 text-sm">Nilai posisi</span>
            <img src="/images/140_9353.svg" alt="info" className="w-4 h-4" />
          </div>
          <div className="text-slate-900 font-bold text-2xl mt-1">Rp 10.842.800</div>
          <div className="mt-4 flex justify-between">
            <div className="flex-col">
              <span className="text-slate-500 text-sm">Net gains realized</span>
              <span className="text-green-600 font-bold text-base mt-1">+Rp 27.296</span>
            </div>
            <div className="divider"></div>
            <div className="flex-col w-half pl-4">
              <span className="text-slate-500 text-sm">Posisi terbuka</span>
              <span className="text-slate-900 font-bold text-base mt-1">3 komoditi</span>
            </div>
          </div>
        </div>

        <div className="glass-card sebaran-card">
          <div className="text-slate-900 font-bold text-base mb-2">Sebaran posisi</div>
          <div className="progress-bar flex overflow-hidden mb-3">
            <div className="bg-orange-400 h-full" style={{ width: '40%' }}></div>
            <div className="bg-orange-600 h-full" style={{ width: '32%' }}></div>
            <div className="bg-green-600 h-full" style={{ width: '28%' }}></div>
          </div>
          <div className="legend flex text-xs text-slate-600">
            <div className="legend-item flex items-center"><div className="w-2 h-2 rounded bg-orange-400"></div>Kategori 1</div>
            <div className="legend-item flex items-center"><div className="w-2 h-2 rounded bg-orange-600"></div>Kategori 2</div>
            <div className="legend-item flex items-center"><div className="w-2 h-2 rounded bg-green-600"></div>Kategori 3</div>
          </div>
        </div>
      </section>
      <section id="section-tabs" className="mobile-section mt-4">
        <div className="glass-card flex p-1 rounded-2xl">
          <div className="tab flex-1 flex justify-center items-center gap-2 py-2 rounded-xl">
            <span className="text-slate-500 text-base">Posisi terbuka</span>
            <span className="badge bg-white-70 text-slate-500">3</span>
          </div>
          <div className="tab active flex-1 flex justify-center items-center gap-2 py-2 rounded-xl shadow-md">
            <span className="text-white text-base">Sudah ditutup</span>
            <span className="badge bg-white-18 text-white">5</span>
          </div>
        </div>
      </section>
      <section id="section-product" className="mobile-section mt-3 mb-24">
        <div className="glass-card product-card flex-col gap-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="flex justify-center items-center rounded-full border border-slate-300 bg-white-70 w-10 h-10">
                <span className="text-xs text-slate-400">Ikon</span>
              </div>
              <div className="flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-slate-900 font-bold text-lg">Nama Produk</span>
                  <span className="text-green-700 bg-green-100 text-xs px-2 py-0-5 rounded-md font-bold">Beli</span>
                </div>
                <span className="text-slate-400 text-sm mt-0-5">XAU · Logam mulia</span>
              </div>
            </div>
            <div className="flex-col items-end">
              <span className="text-green-600 font-bold text-base">+Rp 47.696</span>
              <span className="text-green-700 bg-green-100 text-xs px-2 py-0-5 rounded-md mt-1 font-bold">+1,11%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-y-3 pt-3 mt-3 border-t border-slate-200">
            <div className="flex-col">
              <span className="text-slate-400 text-xs">Modal aktivasi</span>
              <span className="text-slate-900 text-sm font-bold mt-0-5">-</span>
            </div>
            <div className="flex-col">
              <span className="text-slate-400 text-xs">Simulasi tertinggi</span>
              <span className="text-slate-900 text-sm font-bold mt-0-5">-</span>
            </div>
            <div className="flex-col">
              <span className="text-slate-400 text-xs">Waktu tersisa</span>
              <span className="text-slate-900 text-sm font-bold mt-0-5">-</span>
            </div>
            <div className="flex-col">
              <span className="text-slate-400 text-xs">Instrumen</span>
              <span className="text-slate-900 text-sm font-bold mt-0-5">Nama produk</span>
            </div>
            <div className="flex-col">
              <span className="text-slate-400 text-xs">Simulasi terendah</span>
              <span className="text-slate-900 text-sm font-bold mt-0-5">-</span>
            </div>
            <div className="flex-col">
              <span className="text-slate-400 text-xs">Ditutup</span>
              <span className="text-slate-900 text-sm font-bold mt-0-5">16 Des, 09:12</span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg px-3 h-8 mt-3 flex items-center">
            <span className="text-slate-600 text-sm font-bold">Ambil untung tercapai</span>
          </div>
        </div>
      </section>
      <BottomNav />
    </div>
  );
}
