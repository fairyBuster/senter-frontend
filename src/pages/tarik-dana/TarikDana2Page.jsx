import StatusIkon from '../../components/paket/StatusIkon.jsx';

// Halaman status penarikan: satu file untuk semua status.
// Tampilan yang aktif dipilih lewat `data-view` di root oleh binding tarik-dana-2:
//   pending   -> Menunggu / Sedang diproses (Tarik dana 2)
//   completed -> Terkirim (Tarik dana 4)
//   returned  -> Dikembalikan / ditolak / dibatalkan (Tarik dana 5)
export default function TarikDana2Page() {
  return (
    <div className="page page-tarik-dana-2" data-view="pending">
      <style>{`
/* ---- global (scoped under .page-tarik-dana-2) ---- */
.page-tarik-dana-2{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
  min-height: 100vh;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
  overflow: hidden;
}
.page-tarik-dana-2 *{ box-sizing: border-box; }
.page-tarik-dana-2 h1, .page-tarik-dana-2 h2, .page-tarik-dana-2 h3, .page-tarik-dana-2 p{ margin: 0; }

/* ---- status views: hanya view yang cocok dengan data-view yang tampil ---- */
.page-tarik-dana-2 .status-view{ display: none; }
.page-tarik-dana-2[data-view="pending"] .view-pending{ display: flex; flex-direction: column; min-height: 100vh; position: relative; }
.page-tarik-dana-2[data-view="completed"] .view-completed{ display: block; min-height: 100vh; padding: 0 0 160px 0; position: relative; overflow: hidden; }
.page-tarik-dana-2[data-view="returned"] .view-returned{ display: flex; flex-direction: column; min-height: 100vh; position: relative; overflow-x: hidden; }

/* ---- view: pending / Menunggu & Sedang diproses (Tarik dana 2) ---- */
.page-tarik-dana-2 .view-pending button{ font-family: inherit; }
.page-tarik-dana-2 .view-pending .header-section{ position: relative; z-index: 1; padding: 12px 20px 0; }
.page-tarik-dana-2 .view-pending .top-bar{ height: 36px; display: flex; align-items: center; margin-left: -4px; }
.page-tarik-dana-2 .view-pending .close-btn{ width: 36px; height: 36px; background-color: #ffffff; border: none; border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08); backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); cursor: pointer; padding: 0; }
.page-tarik-dana-2 .view-pending .header-content{ padding-top: 39px; display: flex; flex-direction: column; gap: 8px; }
.page-tarik-dana-2 .view-pending .title{ color: #0f172a; font-size: 26px; font-weight: 700; line-height: 34px; }
.page-tarik-dana-2 .view-pending .subtitle{ color: #64748b; font-size: 13px; line-height: 20px; max-width: 300px; }
.page-tarik-dana-2 .view-pending .status-card-section{ position: relative; z-index: 1; padding: 19px 0 10px; display: flex; justify-content: center; }
.page-tarik-dana-2 .view-pending .card-container{ width: 320px; height: 294px; position: relative; }
.page-tarik-dana-2 .view-pending .white-card{ position: absolute; top: 2px; left: 14px; width: 292px; height: 64px; background-color: #ffffff; border-radius: 20px 20px 0 0; box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.1); display: flex; flex-direction: column; justify-content: flex-start; gap: 2px; padding: 13px 16px 0; z-index: 3; }
.page-tarik-dana-2 .view-pending .white-card::after{ content: ''; position: absolute; top: 100%; left: 0; width: 100%; height: 18.5px; background-color: #ffffff; clip-path: polygon(0 0, 100% 0, 60% 100%, 40% 100%); }
.page-tarik-dana-2 .view-pending .white-card-label{ color: #94a3b8; font-size: 11px; line-height: 15px; }
.page-tarik-dana-2 .view-pending .white-card-amount{ color: #0f172a; font-size: 20px; font-weight: 700; line-height: 27.24px; }
.page-tarik-dana-2 .view-pending .dark-card{ position: absolute; top: 27px; left: 0; width: 320px; height: 267px; border-radius: 26px 26px 25px 25px; background: linear-gradient(135deg, #94a3b8 0%, #475569 60%, #1e293b 100%); overflow: hidden; z-index: 1; }
.page-tarik-dana-2 .view-pending .dark-card-pattern{ position: absolute; top: 34px; left: 0; width: 100%; height: 232px; z-index: 1; }
.page-tarik-dana-2 .view-pending .dark-card-pattern img{ width: 100%; height: 100%; object-fit: cover; }
.page-tarik-dana-2 .view-pending .dark-card-content{ position: absolute; top: 60px; left: 0; width: 320px; height: 232px; z-index: 2; display: flex; flex-direction: column; align-items: center; padding-top: 47px; }
.page-tarik-dana-2 .view-pending .status-icon{ width: 54px; height: 54px; margin-bottom: 14px; }
.page-tarik-dana-2 .view-pending .status-badge{ margin-bottom: 4px; }
.page-tarik-dana-2 .view-pending .status-text{ color: #fffca4; font-size: 16px; font-weight: 700; }
.page-tarik-dana-2 .view-pending .status-desc{ color: rgba(255, 255, 255, 0.65); font-size: 12px; margin: 0 0 12px 0; }
.page-tarik-dana-2 .view-pending .status-id-badge{ background-color: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 19px; height: 38px; padding: 0 17px; display: flex; align-items: center; justify-content: center; }
.page-tarik-dana-2 .view-pending .status-id-text{ color: #ffffff; font-size: 12px; font-weight: 600; }
.page-tarik-dana-2 .view-pending .details-section{ position: relative; z-index: 1; padding: 0 20px; margin-top: 7.5px; }
.page-tarik-dana-2 .view-pending .details-card{
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.025) 0px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(90deg, rgba(15, 23, 42, 0.025) 0px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(270deg, rgba(255, 255, 255, 0.75) 0px, rgba(255, 255, 255, 0) 14px),
    linear-gradient(0deg, rgba(255, 255, 255, 0.7) 0px, rgba(255, 255, 255, 0) 19px),
    rgba(255, 255, 255, 0.12);
  background-repeat: no-repeat;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 4px 16px;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-right-color: rgba(255, 255, 255, 0.7);
  border-bottom-color: rgba(255, 255, 255, 0.7);
}
.page-tarik-dana-2 .view-pending .detail-row{ display: flex; justify-content: space-between; align-items: center; padding: 12.5px 0; border-bottom: 1px solid rgba(241, 245, 249, 0.6); }
.page-tarik-dana-2 .view-pending .detail-row:last-child{ border-bottom: none; padding-bottom: 10.5px; }
.page-tarik-dana-2 .view-pending .detail-label{ color: #64748b; font-size: 13px; line-height: 17.71px; }
.page-tarik-dana-2 .view-pending .detail-value{ color: #0f172a; font-size: 13px; font-weight: 600; line-height: 17.71px; text-align: right; }
.page-tarik-dana-2 .view-pending .detail-row:last-child .detail-value{ font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-tarik-dana-2 .view-pending .bg-waves{ position: absolute; bottom: -3px; left: 50%; transform: translateX(-50%); width: 434px; max-width: none; height: 402px; z-index: 0; pointer-events: none; }
.page-tarik-dana-2 .view-pending .footer-section{ position: relative; z-index: 1; margin-top: auto; }
.page-tarik-dana-2 .view-pending .footer-container{ background-color: rgba(245, 247, 250, 0.18); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 20px 20px 30px; display: flex; flex-direction: column; gap: 10px; border-top: 1px solid rgba(226, 232, 240, 0.2); border-radius: 18px 18px 0 0; }
.page-tarik-dana-2 .view-pending .btn{ width: 100%; border-radius: 14px; font-family: 'Noto Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: opacity 0.2s; }
.page-tarik-dana-2 .view-pending .btn:active{ opacity: 0.8; }
.page-tarik-dana-2 .view-pending .btn-primary{ height: 52px; background: linear-gradient(139deg, #64748b 0%, #334155 45%, #0f172a 100%); color: #ffffff; border: none; box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25); font-size: 15px; font-weight: 700; }
.page-tarik-dana-2 .view-pending .btn-secondary{ height: 48px; background-color: #ffffff; color: #334155; border: 1px solid #e2e8f0; font-weight: 700; }

/* ---- view: completed / Terkirim (Tarik dana 4) ---- */
.page-tarik-dana-2 .view-completed #completed-section-header{ padding: 0 20px; position: relative; z-index: 10; }
.page-tarik-dana-2 .view-completed .header-top{ height: 60px; display: flex; align-items: center; margin-left: -4px; }
.page-tarik-dana-2 .view-completed .btn-close{ width: 36px; height: 36px; border-radius: 10px; background-color: #ffffff; box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08); border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.page-tarik-dana-2 .view-completed .header-title{ padding-top: 26px; display: flex; flex-direction: column; gap: 8px; }
.page-tarik-dana-2 .view-completed .header-title h1{ margin: 0; font-size: 26px; font-weight: 700; line-height: 34px; color: #0f172a; }
.page-tarik-dana-2 .view-completed .header-title p{ margin: 0; font-size: 13px; line-height: 20px; color: #64748b; }
.page-tarik-dana-2 .view-completed #completed-section-status-card{ display: flex; justify-content: center; margin-top: 20px; position: relative; z-index: 10; }
.page-tarik-dana-2 .view-completed .wallet-wrapper{ position: relative; width: 320px; height: 292px; }
.page-tarik-dana-2 .view-completed .wallet-card{ position: absolute; top: 0; left: 14px; width: 292px; height: 96px; background-color: #ffffff; border-radius: 20px; box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.1); padding: 14px 16px; display: flex; flex-direction: column; gap: 4px; z-index: 2; }
.page-tarik-dana-2 .view-completed .card-label{ font-size: 11px; color: #94a3b8; }
.page-tarik-dana-2 .view-completed .card-amount{ font-size: 20px; font-weight: 700; color: #0f172a; }
.page-tarik-dana-2 .view-completed .wallet-pocket-bg{ position: absolute; top: 26px; left: 0; width: 320px; height: 266px; border-radius: 28px; background: linear-gradient(135deg, #94a3b8 0%, #475569 60%, #1e293b 100%); z-index: 1; }
.page-tarik-dana-2 .view-completed .wallet-pocket-front{ position: absolute; top: 60px; left: 0; width: 320px; height: 232px; z-index: 3; }
.page-tarik-dana-2 .view-completed .pocket-shape{ position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
.page-tarik-dana-2 .view-completed .pocket-content{ position: relative; z-index: 4; display: flex; flex-direction: column; align-items: center; padding-top: 48px; }
.page-tarik-dana-2 .view-completed .icon-check{ width: 54px; height: 40px; margin-bottom: 12px; }
.page-tarik-dana-2 .view-completed .status-text{ margin: 0 0 4px 0; font-size: 16px; font-weight: 700; color: #99ffbe; }
.page-tarik-dana-2 .view-completed .status-date{ margin: 0 0 14px 0; font-size: 12px; color: #ffffff; opacity: 0.8; }
.page-tarik-dana-2 .view-completed .transaction-id{ background-color: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 18px; padding: 0 16px; height: 36px; display: flex; align-items: center; justify-content: center; }
.page-tarik-dana-2 .view-completed .transaction-id span{ font-size: 12px; color: #ffffff; font-weight: 600; }
.page-tarik-dana-2 .view-completed #completed-section-details{ padding: 0 30px; margin-top: 20px; margin-bottom: 40px; position: relative; z-index: 10; }
.page-tarik-dana-2 .view-completed .details-card{
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.025) 0px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(90deg, rgba(15, 23, 42, 0.025) 0px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(270deg, rgba(255, 255, 255, 0.75) 0px, rgba(255, 255, 255, 0) 14px),
    linear-gradient(0deg, rgba(255, 255, 255, 0.7) 0px, rgba(255, 255, 255, 0) 19px),
    rgba(255, 255, 255, 0.12);
  background-repeat: no-repeat;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 4px 16px;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-right-color: rgba(255, 255, 255, 0.7);
  border-bottom-color: rgba(255, 255, 255, 0.7);
}
.page-tarik-dana-2 .view-completed .detail-row{ display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid rgba(241, 245, 249, 0.6); }
.page-tarik-dana-2 .view-completed .detail-row:last-child{ border-bottom: none; }
.page-tarik-dana-2 .view-completed .detail-label{ font-size: 13px; font-weight: 400; line-height: 17.71px; color: #64748b; }
.page-tarik-dana-2 .view-completed .detail-value{ font-size: 13px; font-weight: 600; line-height: 17.71px; color: #0f172a; text-align: right; }
.page-tarik-dana-2 .view-completed .detail-row:last-child .detail-value{ font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-tarik-dana-2 .view-completed .bg-wave{ position: absolute; bottom: -9px; left: 50%; transform: translateX(-50%); width: 434px; max-width: none; height: 402px; z-index: 0; pointer-events: none; }
.page-tarik-dana-2 .view-completed .footer-actions{ position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 412px; background-color: rgba(245, 247, 250, 0.18); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 22px 20px 48px; display: flex; flex-direction: column; gap: 10px; border-top: 1px solid rgba(226, 232, 240, 0.2); border-radius: 18px 18px 0 0; z-index: 20; }
.page-tarik-dana-2 .view-completed .btn-primary{ background: linear-gradient(139deg, #64748b 0%, #334155 45%, #0f172a 100%); color: #ffffff; border-radius: 14px; height: 52px; border: none; font-weight: 700; font-size: 15px; box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25); cursor: pointer; width: 100%; }
.page-tarik-dana-2 .view-completed .btn-secondary{ background-color: #ffffff; color: #334155; border: 1px solid #e2e8f0; border-radius: 14px; height: 48px; font-weight: 700; font-size: 14px; cursor: pointer; width: 100%; }

/* ---- view: returned / Dikembalikan (Tarik dana 5) ---- */
.page-tarik-dana-2 .view-returned{
  --bg-main: #f5f7fa;
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --text-tertiary: #94a3b8;
  --white: #ffffff;
  --border-light: #f1f5f9;
  --btn-border: #e2e8f0;
  --btn-text: #334155;
  background-color: var(--bg-main);
  color: var(--text-primary);
}
.page-tarik-dana-2 .view-returned #returned-section-header{ width: 100%; z-index: 20; }
.page-tarik-dana-2 .view-returned .app-header{ height: 60px; padding: 0 16px; display: flex; align-items: center; }
.page-tarik-dana-2 .view-returned .btn-close{ width: 36px; height: 36px; border-radius: 10px; background-color: rgba(255, 255, 255, 0.9); backdrop-filter: blur(2px); border: none; box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08); display: flex; justify-content: center; align-items: center; cursor: pointer; }
.page-tarik-dana-2 .view-returned #returned-section-status-card{ width: 100%; display: flex; flex-direction: column; align-items: center; z-index: 10; }
.page-tarik-dana-2 .view-returned .status-text-container{ width: 100%; padding: 26px 20px 0; }
.page-tarik-dana-2 .view-returned .status-title{ font-size: 26px; font-weight: 700; line-height: 34px; color: var(--text-primary); margin-bottom: 8px; }
.page-tarik-dana-2 .view-returned .status-desc{ font-size: 13px; color: var(--text-secondary); line-height: 20px; font-weight: 400; }
.page-tarik-dana-2 .view-returned .wallet-card-wrapper{ position: relative; width: 320px; height: 292px; margin-top: 20px; }
.page-tarik-dana-2 .view-returned .wallet-pocket-bg{ position: absolute; top: 26px; left: 0; width: 320px; height: 266px; border-radius: 28px; background: linear-gradient(145deg, rgb(148, 163, 184) 0%, rgb(71, 85, 105) 60%, rgb(30, 41, 59) 100%); z-index: 1; }
.page-tarik-dana-2 .view-returned .wallet-amount-card{ position: absolute; top: 0; left: 14px; width: 292px; height: 96px; background-color: var(--white); border-radius: 20px; box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.1); padding: 14px 16px; display: flex; flex-direction: column; justify-content: center; gap: 4px; z-index: 2; }
.page-tarik-dana-2 .view-returned .amount-label{ font-size: 11px; line-height: 14.98px; color: var(--text-tertiary); font-weight: 400; }
.page-tarik-dana-2 .view-returned .amount-value{ font-size: 20px; font-weight: 700; line-height: 27.24px; color: var(--text-primary); }
.page-tarik-dana-2 .view-returned .wallet-pocket-front{ position: absolute; top: 60px; left: 0; width: 320px; height: 232px; z-index: 3; }
.page-tarik-dana-2 .view-returned .pocket-svg{ position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
.page-tarik-dana-2 .view-returned .pocket-content{ position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; padding-top: 46px; }
.page-tarik-dana-2 .view-returned .status-icon{ width: 54px; height: 60px; margin-bottom: 16px; }
.page-tarik-dana-2 .view-returned .status-state{ font-size: 16px; font-weight: 700; line-height: 21.79px; color: var(--white); margin-bottom: 4px; }
.page-tarik-dana-2 .view-returned .status-note{ font-size: 12px; line-height: 16.34px; color: rgba(255, 255, 255, 0.65); margin-bottom: 14px; font-weight: 400; }
.page-tarik-dana-2 .view-returned .transaction-id{ background-color: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 18px; padding: 0 16px; height: 36px; display: flex; align-items: center; font-size: 12px; line-height: 16.34px; color: var(--white); font-weight: 600; }
.page-tarik-dana-2 .view-returned #returned-section-transaction-details{ width: 100%; padding: 20px 25px; z-index: 10; }
.page-tarik-dana-2 .view-returned .details-card{
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.025) 0px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(90deg, rgba(15, 23, 42, 0.025) 0px, rgba(15, 23, 42, 0) 14px),
    linear-gradient(270deg, rgba(255, 255, 255, 0.75) 0px, rgba(255, 255, 255, 0) 14px),
    linear-gradient(0deg, rgba(255, 255, 255, 0.7) 0px, rgba(255, 255, 255, 0) 19px),
    rgba(255, 255, 255, 0.12);
  background-repeat: no-repeat;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 4px 16px;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-right-color: rgba(255, 255, 255, 0.7);
  border-bottom-color: rgba(255, 255, 255, 0.7);
}
.page-tarik-dana-2 .view-returned .detail-row{ display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border-light); }
.page-tarik-dana-2 .view-returned .detail-row:last-child{ border-bottom: none; }
.page-tarik-dana-2 .view-returned .detail-label{ font-size: 13px; line-height: 17.71px; color: var(--text-secondary); font-weight: 400; }
.page-tarik-dana-2 .view-returned .detail-value{ font-size: 13px; font-weight: 600; line-height: 17.71px; color: var(--text-primary); text-align: right; }
.page-tarik-dana-2 .view-returned .detail-row:last-child .detail-value{ font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-tarik-dana-2 .view-returned #returned-section-bottom-actions{ margin-top: auto; width: 100%; position: relative; display: flex; flex-direction: column; justify-content: flex-end; }
.page-tarik-dana-2 .view-returned .bg-waves{ position: absolute; bottom: 37px; left: 50%; transform: translateX(-50%); width: 434px; max-width: none; height: 402px; z-index: 0; pointer-events: none; }
.page-tarik-dana-2 .view-returned .actions-container{ position: relative; z-index: 10; background-color: rgba(245, 247, 250, 0.18); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); padding: 22px 20px 28px; display: flex; flex-direction: column; gap: 10px; border-top: 1px solid rgba(226, 232, 240, 0.2); border-radius: 18px 18px 0 0; }
.page-tarik-dana-2 .view-returned .btn{ border: none; cursor: pointer; font-family: 'Noto Sans', sans-serif; text-align: center; }
.page-tarik-dana-2 .view-returned .btn-primary{ height: 52px; border-radius: 14px; background: linear-gradient(139deg, #64748b 0%, #334155 45%, #0f172a 100%); color: #ffffff; border: none; box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25); font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-tarik-dana-2 .view-returned .btn-secondary{ height: 48px; border-radius: 14px; background-color: #ffffff; border: 1px solid var(--btn-border); color: var(--btn-text); font-size: 14px; font-weight: 700; line-height: 19.07px; }
      `}</style>

      {/* Tampilan 1: Menunggu / Sedang diproses (Tarik dana 2) */}
      <div className="status-view view-pending">
        <section id="pending-section-header" className="header-section">
          <div className="top-bar">
            <button className="close-btn" aria-label="Close">
              <img src="/images/32_1386.svg" alt="Close" />
            </button>
          </div>
          <div className="header-content">
            <h1 className="title">Status penarikan</h1>
            <p className="subtitle">Keterangan pengajuan penarikan kamu.</p>
          </div>
        </section>
        <section id="pending-section-status-card" className="status-card-section">
          <div className="card-container">
            {/* Dark Card */}
            <div className="dark-card">
              {/* merged image */}
              <div className="dark-card-pattern">
                <img src="/images/32_1402.svg" alt="" />
              </div>
            </div>

            {/* White Card */}
            <div className="white-card">
              <span className="white-card-label">Jumlah penarikan</span>
              <span className="white-card-amount">Rp 5.000.000</span>
            </div>

            {/* Dark Card Content */}
            <div className="dark-card-content">
              <StatusIkon type="berputar" className="status-icon" />
              <div className="status-badge">
                <span className="status-text">Status</span>
              </div>
              <p className="status-desc">Keterangan status penarikan</p>
              <div className="status-id-badge">
                <span className="status-id-text">ID: PS171220261327</span>
              </div>
            </div>
          </div>
        </section>
        <section id="pending-section-details" className="details-section">
          <div className="details-card">
            <div className="detail-row">
              <span className="detail-label">Rekening tujuan</span>
              <span className="detail-value">Bank BCA •••• 4821</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Waktu pengajuan</span>
              <span className="detail-value">10 Des 2026, 23:10</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Biaya admin</span>
              <span className="detail-value">Rp 0</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Dana diterima</span>
              <span className="detail-value">Rp 5.000.000</span>
            </div>
          </div>
        </section>
        <img src="/images/462f0aaeeebebeeea78b51bd9ff6e1195a783f20.png" className="bg-waves" alt="" />
        <section id="pending-section-footer" className="footer-section">
          <div className="footer-container">
            <button className="btn btn-primary">Kembali ke Beranda</button>
            <button className="btn btn-secondary">Lihat Riwayat</button>
          </div>
        </section>
      </div>

      {/* Tampilan 2: Terkirim (Tarik dana 4) */}
      <div className="status-view view-completed">
        <section id="completed-section-header">
          <div className="header-top">
            <button className="btn-close" aria-label="Close">
              <img src="/images/32_1687.svg" alt="" />
            </button>
          </div>
          <div className="header-title">
            <h1>Penarikan terkirim</h1>
            <p>Dana sudah dikirim ke rekening tujuan kamu.</p>
          </div>
        </section>
        <section id="completed-section-status-card">
          <div className="wallet-wrapper">
            <div className="wallet-card">
              <span className="card-label">Jumlah penarikan</span>
              <span className="card-amount">Rp 5.000.000</span>
            </div>
            <div className="wallet-pocket-bg"></div>
            <div className="wallet-pocket-front">
              <img src="/images/32_1703.svg" className="pocket-shape" alt="" />
              <div className="pocket-content">
                <StatusIkon type="sukses" className="icon-check" />
                <h2 className="status-text">Terkirim</h2>
                <p className="status-date">Dana dikirim pada 11 Des 2026, 09:15</p>
                <div className="transaction-id">
                  <span>ID: PS171220261327</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="completed-section-details">
          <div className="details-card">
            <div className="detail-row">
              <span className="detail-label">Rekening tujuan</span>
              <span className="detail-value">Bank BCA •••• 4821</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Waktu pengajuan</span>
              <span className="detail-value">10 Des 2026, 23:10</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Biaya admin</span>
              <span className="detail-value">Rp 0</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Dana diterima</span>
              <span className="detail-value">Rp 5.000.000</span>
            </div>
          </div>
        </section>
        <section id="completed-section-footer">
          <img src="/images/462f0aaeeebebeeea78b51bd9ff6e1195a783f20.png" className="bg-wave" alt="" />
          <div className="footer-actions">
            <button className="btn-primary">Kembali ke Beranda</button>
            <button className="btn-secondary">Lihat Riwayat</button>
          </div>
        </section>
      </div>

      {/* Tampilan 3: Dikembalikan (Tarik dana 5) */}
      <div className="status-view view-returned">
        <section id="returned-section-header">
          <header className="app-header">
            <button className="btn-close" aria-label="Close">
              <img src="/images/32_1843.svg" alt="Close icon" />
            </button>
          </header>
        </section>
        <section id="returned-section-status-card">
          <div className="status-text-container">
            <h1 className="status-title">Penarikan dikembalikan</h1>
            <p className="status-desc">Dana sudah kembali ke saldo kamu. Silakan cek lagi data rekening tujuan.</p>
          </div>

          <div className="wallet-card-wrapper">
            <div className="wallet-pocket-bg"></div>

            <div className="wallet-amount-card">
              <span className="amount-label">Jumlah penarikan</span>
              <span className="amount-value">Rp 5.000.000</span>
            </div>

            <div className="wallet-pocket-front">
              <img className="pocket-svg" src="/images/32_1859.svg" alt="" />
              <div className="pocket-content">
                <StatusIkon type="dikembalikan" className="status-icon" />
                <h2 className="status-state">Dikembalikan</h2>
                <p className="status-note">Dana kembali ke saldo dompet</p>
                <div className="transaction-id">ID: PS171220261327</div>
              </div>
            </div>
          </div>
        </section>
        <section id="returned-section-transaction-details">
          <div className="details-card">
            <div className="detail-row">
              <span className="detail-label">Rekening tujuan</span>
              <span className="detail-value">Bank BCA •••• 4821</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Waktu pengajuan</span>
              <span className="detail-value">10 Des 2026, 23:10</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Biaya admin</span>
              <span className="detail-value">Rp 0</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Dana diterima</span>
              <span className="detail-value">Rp 5.000.000</span>
            </div>
          </div>
        </section>
        <section id="returned-section-bottom-actions">
          <img className="bg-waves" src="/images/462f0aaeeebebeeea78b51bd9ff6e1195a783f20.png" alt="Background waves" />
          <div className="actions-container">
            <button className="btn btn-primary">Tarik Ulang</button>
            <button className="btn btn-secondary">Hubungi CS</button>
          </div>
        </section>
      </div>
    </div>
  );
}
