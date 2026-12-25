import BottomNav from '../../components/BottomNav.jsx';

export default function ProfilPage() {
  return (
    <div className="page page-profil">
      <style>{`
/* ---- global (scoped under .page-profil) ---- */
.page-profil{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  padding-bottom: 80px;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
  overflow-x: hidden;
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
}

.page-profil *{
  box-sizing: border-box;
  font-size: 12px;
  font-weight: 600;
}

.page-profil a{
  text-decoration: none;
  color: inherit;
}

.page-profil button{
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
}

.page-profil .flex-row{ display: flex; flex-direction: row; }
.page-profil .flex-col{ display: flex; flex-direction: column; }
.page-profil .items-center{ align-items: center; }
.page-profil .justify-between{ justify-content: space-between; }
.page-profil .justify-center{ justify-content: center; }
.page-profil .gap-1{ gap: 4px; }
.page-profil .gap-2{ gap: 8px; }
.page-profil .gap-3{ gap: 12px; }
.page-profil .mt-1{ margin-top: 4px; }
.page-profil .mt-2{ margin-top: 8px; }
.page-profil .mt-3{ margin-top: 12px; }
.page-profil .mt-4{ margin-top: 16px; }
.page-profil .mb-2{ margin-bottom: 8px; }
.page-profil .ml-2{ margin-left: 8px; }
.page-profil .ml-3{ margin-left: 12px; }
.page-profil .mr-2{ margin-right: 8px; }
.page-profil .pb-6{ padding-bottom: 24px; }
.page-profil .flex-1{ flex: 1; }
.page-profil .mt-auto{ margin-top: auto; }
.page-profil .pt-3{ padding-top: 12px; }
.page-profil .pt-4{ padding-top: 16px; }
.page-profil > section{ position: relative; z-index: 2; }
.page-profil .text-xs{ font-size: 11px;
  font-weight: 400;
}
.page-profil .text-sm{ font-size: 14px; }
.page-profil .text-lg{ font-size: 18px; }
.page-profil .font-bold{ font-weight: 700; }
.page-profil .font-semibold{ font-weight: 700;
  font-size: 12px;
}
.page-profil .text-gray{ color: #94a3b8;
  font-weight: 400;
}
.page-profil .text-dark-gray{ color: #475569;
  font-size: 11px;
  font-weight: 400;
}
.page-profil .text-right{ text-align: right;
  font-size: 11px;
  color: #64748b;
  font-weight: 400;
}
.page-profil .relative{ position: relative; }
.page-profil .section-padding{ padding: 0 20px; margin-top: 20px; }
.page-profil .section-title{ font-size: 13px; font-weight: 700; margin: 0 0 12px 0; }
/* ---- sections (scoped under .page-profil) ---- */

/* CSS for section section:ProfileHeader */
.page-profil .profile-header{
  padding: 20px 20px 1px;
  position: relative;
  z-index: 1;
}
.page-profil .page-title{
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
  margin: 0 0 14px 0;
  color: #0f172a;
  position: relative;
  top: -1.5px;
  z-index: 1;
}
.page-profil .profile-card{
  background:
    radial-gradient(46px 20px at 185px 4px, rgba(255,220,130,0.034) 0%, rgba(255,220,130,0.034) 45%, rgba(255,220,130,0) 100%),
    radial-gradient(16px 20px at 10px 28px, rgba(160,225,150,0.04) 0%, rgba(160,225,150,0.04) 40%, rgba(160,225,150,0) 100%),
    radial-gradient(14px 24px at 35px 102px, rgba(160,225,150,0.034) 0%, rgba(160,225,150,0.034) 45%, rgba(160,225,150,0) 100%),
    radial-gradient(64px 40px at 177px 141px, rgba(255,218,115,0.034) 0%, rgba(255,218,115,0.034) 45%, rgba(255,218,115,0) 100%),
    radial-gradient(16px 34px at 6px 144px, rgba(255,218,115,0.028) 0%, rgba(255,218,115,0.028) 45%, rgba(255,218,115,0) 100%),
    radial-gradient(135px 95px at 264px 66px, rgba(255,232,168,0.054) 0%, rgba(255,232,168,0.054) 55%, rgba(255,232,168,0) 100%),
    linear-gradient(180deg, rgba(255,242,212,0.042) 0px, rgba(255,242,212,0.031) 12px, rgba(255,242,212,0) 30px),
    radial-gradient(50px 64px at 99px 86px, rgba(56,106,138,0.20) 0%, rgba(56,106,138,0.20) 45%, rgba(56,106,138,0) 100%),
    radial-gradient(170px 82px at 74px 208px, rgba(255,218,115,0.048) 0%, rgba(255,218,115,0.048) 50%, rgba(255,218,115,0) 100%),
    radial-gradient(26px 62px at 8px 88px, rgba(160,225,150,0.05) 0%, rgba(160,225,150,0.05) 50%, rgba(160,225,150,0) 100%),
    linear-gradient(135deg, rgba(45,65,100,0.70) 0%, rgba(15,23,42,0.78) 100%);
  border: 1px solid rgba(255, 255, 255, 0);
  border-radius: 22px;
  padding: 17px 18px 18px;
  margin-right: 1.5px;
  top: 1px;
  backdrop-filter: blur(4px);
  box-shadow: 0px 14px 30px 0px rgba(15, 23, 42, 0.22);
  position: relative;
  z-index: 2;
}
.page-profil .avatar{
  width: 63px;
  height: 63px;
  border-radius: 50%;
  object-fit: cover;
}
.page-profil .text-white{ color: #ffffff; }
.page-profil .text-white-70{ color: rgba(255, 255, 255, 0.7); }
.page-profil .text-white-60{ color: rgba(255, 255, 255, 0.6);
  font-size: 9px;
  letter-spacing: 0.5px;
  font-weight: 400;
}
.page-profil .rank-badge{
  background-color: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 11px;
  padding: 3px 8px 3px 4px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #ffffff;
}
.page-profil .rank-badge-icon{
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  display: block;
  border-radius: 7px;
  object-fit: contain;
  background: linear-gradient(135deg, #f1f5f9 0%, #94a3b8 100%);
}
.page-profil .border-top-light{
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}
.page-profil .btn-action{
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: 11px;
  font-size: 14px;
  font-weight: 600;
}
.page-profil .btn-white{
  background-color: #ffffff;
  color: #0f172a;
}
.page-profil .btn-glass{
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
}
.page-profil .floating-pin{
  position: absolute;
  top: 0;
  right: -10.5px;
  width: 148.5px;
  z-index: 3;
  pointer-events: none;
  animation: profilPinMelayang 3s ease-in-out infinite;
  will-change: transform;
}
@keyframes profilPinMelayang{
  0%, 100%{ transform: translateY(0); }
  50%{ transform: translateY(6px); }
}
@media (prefers-reduced-motion: reduce){
  .page-profil .floating-pin{ animation: none; }
}
.page-profil .bg-blob{
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  z-index: 0;
}
.page-profil .blob-1{ background: radial-gradient(closest-side, rgba(59,130,246,0.434) 0%, rgba(59,130,246,0.332) 20%, rgba(59,130,246,0.344) 45%, rgba(59,130,246,0.162) 65%, rgba(59,130,246,0.046) 85%, rgba(59,130,246,0) 100%); width: 232.1px; height: 180.2px; top: 31.5px; left: -47.4px; opacity: 1; filter: none; }
.page-profil .blob-2{ background: radial-gradient(closest-side, rgba(59,130,246,0.46) 0%, rgba(59,130,246,0.42) 30%, rgba(59,130,246,0.282) 50%, rgba(59,130,246,0.233) 62%, rgba(59,130,246,0.159) 72%, rgba(59,130,246,0.079) 84%, rgba(59,130,246,0) 100%); width: 211px; height: 224.3px; top: 97.9px; right: -23.2px; opacity: 1; filter: none; }
.page-profil .blob-3{ background: radial-gradient(closest-side, rgba(59,130,246,0.074) 0%, rgba(59,130,246,0.051) 42%, rgba(59,130,246,0.019) 75%, rgba(59,130,246,0) 100%); width: 35.1px; height: 103.8px; top: 119.6px; left: -6.2px; opacity: 1; filter: none; }
.page-profil .blob-glow{ background: radial-gradient(closest-side, rgba(147,197,253,0.704) 0%, rgba(147,197,253,0.511) 20%, rgba(147,197,253,0.419) 35%, rgba(147,197,253,0.193) 50%, rgba(147,197,253,0.092) 65%, rgba(147,197,253,0.025) 80%, rgba(147,197,253,0) 100%); width: 279.6px; height: 136.6px; top: -7.3px; left: -43.5px; opacity: 1; filter: none; }
.page-profil .profile-card .text-xs.text-white-70.mt-1{ margin-top: 2px; }
.page-profil .profile-card .rank-badge.mt-2{ margin-top: 3px; }
.page-profil .profile-card .flex-row.justify-between > .flex-col:first-child{ gap: 6px; }

/* CSS for section section:RankStatus */
.page-profil .card{
  background-color: #ffffff;
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
}
.page-profil .icon-box-dark{
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-profil .rank-status-badge{
  width: 30px;
  height: 30px;
  display: block;
  border-radius: 50%;
  object-fit: contain;
}
.page-profil .link-text{
  font-size: 12px;
  line-height: 16.34px;
  color: #334155;
  font-weight: 700;
}
.page-profil .progress-container{
  position: relative;
}
.page-profil .progress-bar-bg{
  background-color: #f1f5f9;
  height: 8px;
  border-radius: 4px;
  width: 100%;
  position: relative;
}
.page-profil .progress-bar-fill{
  background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  height: 100%;
  border-radius: 4px;
}
.page-profil .milestones{
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.page-profil .milestones::-webkit-scrollbar{
  display: none;
}
.page-profil .milestones-track{
  display: flex;
  justify-content: space-between;
  position: relative;
  padding-top: 8px;
  width: max-content;
  min-width: 100%;
}
.page-profil .milestone-line{
  position: absolute;
  top: 13px;
  left: 12px;
  right: 12px;
  height: 2px;
  background-color: #e2e8f0;
  z-index: 0;
}
.page-profil .milestone{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  z-index: 1;
  flex: 0 0 auto;
  min-width: 56px;
}
.page-profil .dot{
  width: 14px;
  height: 14px;
  border-radius: 7px;
  display: block;
  flex-shrink: 0;
  object-fit: contain;
  margin-top: -1px;
  background-color: #ffffff;
}
.page-profil .dot-light{ opacity: 0.4; filter: grayscale(0.35); }
.page-profil .dot-active{
  width: 18px;
  height: 18px;
  border-radius: 9px;
  margin-top: -3px;
  box-shadow: 0 0 0 2px #ffffff, 0 2px 5px 0 rgba(15, 23, 42, 0.18);
  position: relative;
  z-index: 1;
}
.page-profil .milestone.active span{ color: #0f172a; }
.page-profil .milestone span{ padding: 0 3px; white-space: nowrap; }

/* CSS for section section:Referral */
.page-profil .code-box{
  background-color: #f1f5f9;
  border-radius: 10px;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-profil .border-top-light-gray{
  border-top: 1px solid #f1f5f9;
}
.page-profil .avatar-group{
  display: flex;
}
.page-profil .avatar-circle{
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background-color: #e2e8f0;
  border: 2px solid #ffffff;
  margin-left: -6px;
}
.page-profil .avatar-circle:first-child{ margin-left: 0; }
.page-profil .avatar-circle.more{
  background-color: #0f172a;
  color: white;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* CSS for section section:Menu */
.page-profil .menu-grid{
  display: grid;
  gap: 10px;
  position: relative;
  z-index: 1;
}
.page-profil .top-grid{
  grid-template-columns: 1fr 1fr;
}
.page-profil .bottom-grid{
  grid-template-columns: repeat(3, 1fr);
}
.page-profil .menu-card{
  border-radius: 16px;
  padding: 12px;
}
.page-profil .glass-card{
  background-color: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.5);
}
.page-profil .riwayat-card{
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  min-height: 128px;
}
.page-profil .row-card{
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  height: 60px;
  background-color: rgba(255,255,255,0.1);
}
.page-profil .white-card{
  background-color: #ffffff;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  height: 85px;
}
.page-profil .icon-box-light{
  width: 44px;
  height: 44px;
  border-radius: 11px;
  background-color: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-profil .icon-box-light-small{
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background-color: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-profil .center-content img{
  width: 36px;
  height: 36px;
  object-fit: contain;
}

/* CSS for section section:Security */
.page-profil .security-card{
  padding: 12px;
  border-radius: 16px;
}

/* CSS for section section:CommunityCS */
.page-profil .z-1{ z-index: 1;
  font-size: 13px;
}
.page-profil .blob-4{ background: radial-gradient(closest-side, rgba(56,189,248,0.496) 0%, rgba(56,189,248,0.487) 10%, rgba(56,189,248,0.460) 20%, rgba(56,189,248,0.418) 30%, rgba(56,189,248,0.361) 40%, rgba(56,189,248,0.294) 50%, rgba(56,189,248,0.220) 60%, rgba(56,189,248,0.145) 70%, rgba(56,189,248,0.077) 80%, rgba(56,189,248,0.024) 90%, rgba(56,189,248,0) 100%); width: 249px; height: 206.3px; top: -31px; left: -39.3px; opacity: 1; filter: none; }
.page-profil .blob-5{ background: radial-gradient(closest-side, rgba(96,165,250,0.387) 0%, rgba(96,165,250,0.381) 10%, rgba(96,165,250,0.359) 20%, rgba(96,165,250,0.325) 30%, rgba(96,165,250,0.280) 40%, rgba(96,165,250,0.226) 50%, rgba(96,165,250,0.167) 60%, rgba(96,165,250,0.109) 70%, rgba(96,165,250,0.057) 80%, rgba(96,165,250,0.018) 90%, rgba(96,165,250,0) 100%); width: 237.7px; height: 167.7px; top: 122.1px; left: 4.6px; opacity: 1; filter: none; }
.page-profil .blob-6{ background: radial-gradient(closest-side, rgba(56,189,248,0.265) 0%, rgba(56,189,248,0.262) 10%, rgba(56,189,248,0.249) 20%, rgba(56,189,248,0.228) 30%, rgba(56,189,248,0.200) 40%, rgba(56,189,248,0.167) 50%, rgba(56,189,248,0.129) 60%, rgba(56,189,248,0.089) 70%, rgba(56,189,248,0.050) 80%, rgba(56,189,248,0.017) 90%, rgba(56,189,248,0) 100%); width: 255px; height: 167.5px; top: 56.1px; left: 190.4px; opacity: 1; filter: none; }
.page-profil .glass-card-heavy{
  display: flex;
  align-items: center;
  padding: 12px 14px;
  border-radius: 18px;
  background-color: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.42);
  backdrop-filter: blur(3px);
  box-shadow: inset 0px 1px 0px 1px rgba(255, 255, 255, 0.35), 0px 8px 24px 0px rgba(15, 23, 42, 0.08);
}
.page-profil .icon-box-white{
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* CSS for section section:SettingsHelp */
.page-profil .list-container{
  padding: 0 14px;
}
.page-profil .list-item{
  display: flex;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid #f1f5f9;
}
.page-profil .list-item.border-none{
  border-bottom: none;
}

/* CSS for section section:Logout */
.page-profil .btn-logout{
  width: 100%;
  background-color: #fef2f2;
  color: #dc2626;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 8px;
  height: 48px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 600;
}

/* ---- Layout refinement ---- */
.page-profil #rank-status{ margin-top: 9px; }
.page-profil #rank-status .progress-container{ margin-top: 12px; }
.page-profil #rank-status .milestones{ margin-top: 5px; }
.page-profil #rank-status .card{ margin-right: 1.5px; padding-top: 15px; padding-right: 14.5px; padding-bottom: 13px; }
.page-profil #rank-status .icon-box-dark{ position: relative; top: -1px; }
.page-profil #rank-status .flex-row.gap-3 .text-xs.text-gray{ position: relative; top: -0.5px; }
.page-profil #rank-status .text-sm.font-bold.mt-1{ margin-top: 0; position: relative; top: -1.15px; }
.page-profil #rank-status .milestone span{ position: relative; }
.page-profil #rank-status .milestone.active span{ top: -1px; }
.page-profil #rank-status .milestone:not(.active) span{ top: 0.5px; }
.page-profil #rank-status .milestone:nth-child(4) span,
.page-profil #rank-status .milestone:nth-child(5) span,
.page-profil #rank-status .milestone:nth-child(6) span{ top: 1px; }
.page-profil #rank-status .milestone:nth-child(5) span,
.page-profil #rank-status .milestone:nth-child(6) span{ left: -1px; }
.page-profil #rank-status .progress-container .text-right{ position: relative; top: -1.5px; left: -2px; }
.page-profil #rank-status .link-text img{ position: relative; left: -1px; top: -1px; }
.page-profil .progress-bar-bg{ top: 0.5px; }
.page-profil .progress-bar-fill{ background-size: 340px 100%; background-repeat: no-repeat; }
.page-profil #profile-header .btn-glass{ height: 36px; transform: translateY(0.8px); }
.page-profil #profile-header .btn-white span{ position: relative; top: 1px; }
.page-profil #profile-header .btn-glass span{ position: relative; top: 1.2px; }
.page-profil .profile-card .flex-row.justify-between > .flex-col:last-child{ gap: 4px; }
.page-profil .profile-card .flex-row.justify-between > .flex-col:first-child{ gap: 7px; position: relative; top: 3px; }
.page-profil .profile-card .text-sm.mt-1{ margin-top: 1px; }
.page-profil #referral{ margin-top: 11px; }
.page-profil #referral .card{ margin-right: 1.5px; padding-top: 14px; padding-right: 14.5px; padding-bottom: 12px; }
.page-profil #referral .text-xs.text-gray.mt-1{ margin-top: 3px; }
.page-profil #referral .code-box{ height: 36px; padding: 0 12px; }
.page-profil #referral .avatar-circle{ width: 21px; height: 21px; border-radius: 10.5px; margin-left: -3px; }
.page-profil #referral .avatar-circle:first-child{ margin-left: 0; }
.page-profil #referral .avatar-circle.more{ border-color: #0f172a; margin-left: -0.5px; width: 20px; height: 20px; border-radius: 10px; position: relative; left: -0.4px; top: 1.4px; }
.page-profil #referral .avatar-group{ position: relative; top: -1.2px; }
.page-profil #referral .font-bold.text-sm{ position: relative; top: 1.4px; }
.page-profil #referral .text-xs.ml-2.font-semibold{ margin-left: 10.5px; line-height: 16px; color: #9eacc0; }
.page-profil #referral .text-xs.ml-2.font-semibold::first-line{ color: #0f172a; }
.page-profil #referral .flex-row.justify-between.items-center.pt-3{ justify-content: center; gap: 57px; margin-top: 15px; }
.page-profil #referral .link-text img{ position: relative; left: -0.5px; top: -1px; }
.page-profil #menu{ margin-top: 16px; padding: 0 28px 0 14px; }
.page-profil #menu .section-title{ margin-bottom: 13px; margin-left: 6px; position: relative; z-index: 1; }
.page-profil #menu .top-grid{ grid-template-columns: minmax(0,1fr) minmax(0,1fr); }
.page-profil #menu .top-grid > .flex-col{ gap: 8px; min-width: 0; }
.page-profil #menu .riwayat-card{ padding-left: 10.5px; }
.page-profil #menu .riwayat-card .icon-box-light img{ width: 36px; height: 36px; max-width: none; position: relative; left: 0.4px; top: -1.55px; }
.page-profil #menu .riwayat-card .text-xs.mt-1{ margin-top: -1px; position: relative; top: 1px; }
.page-profil #menu .row-card{ gap: 8px; padding-left: 8px; background-image: linear-gradient(180deg, rgba(15,23,42,0.02) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.55) 100%); }
.page-profil #menu .row-card .icon-box-light-small{ flex: 0 0 36px; }
.page-profil #menu .row-card .text-xs{ white-space: nowrap; }
.page-profil #menu .row-card .text-xs.mt-1{ margin-top: 1px; }
.page-profil #menu .row-card .font-bold.text-sm{ position: relative; left: 1px; top: 1px; }
.page-profil #menu .row-card .icon-box-light-small img{ max-width: none; height: auto; position: relative; }
.page-profil #menu .flex-col > .row-card:nth-child(1) .icon-box-light-small img{ width: 73.8px; left: -2.25px; top: -2.1px; }
.page-profil #menu .flex-col > .row-card:nth-child(2) .icon-box-light-small img{ width: 75.1px; left: -1.3px; top: -0.8px; }
.page-profil #security{ margin-top: 6px; padding: 0 28px 0 14px; }
.page-profil #security .security-card{ gap: 10.5px; padding-bottom: 12.69px; }
.page-profil #security .icon-box-light-small img{ width: 22px; height: 22px; object-fit: contain; max-width: none; position: relative; left: -1.3px; top: -1.6px; }
.page-profil #security .font-bold.text-sm{ position: relative; top: 1.5px; }
.page-profil #security .text-xs.text-gray.mt-1{ margin-top: 2px; }
.page-profil #community-cs{ margin-top: 14px; }
.page-profil #community-cs .list-card{ margin-right: 1.5px; padding-right: 12.5px; }
.page-profil #community-cs .list-card .flex-1{ position: relative; top: 1px; }
.page-profil #community-cs .flex-col.gap-3 > .list-card:nth-child(2) .flex-1{ top: -0.3px; }
.page-profil #community-cs .flex-col.gap-3 > .list-card:nth-child(3) .flex-1{ top: -0.7px; }
.page-profil #community-cs .section-title{ margin-bottom: 7px; position: relative; top: 1px; }
.page-profil #community-cs .flex-col.gap-3{ gap: 9px; }
.page-profil #community-cs .flex-col.mt-3{ margin-top: 7px; }
.page-profil #settings-help{ margin-top: 19px; }
.page-profil #settings-help .section-title{ margin-bottom: 9px; position: relative; top: 2px; }
.page-profil #settings-help .card.list-container.mt-3{ margin-top: 8px; margin-right: 1.5px; padding-right: 13.5px; }
.page-profil #settings-help .list-item{ border-bottom-color: #f8fafc; }
.page-profil #settings-help .list-item.border-none{ padding-bottom: 17px; }
.page-profil #settings-help .list-item > *{ position: relative; top: 1.4px; }
.page-profil #settings-help .list-item.border-none > *{ top: 2px; }
.page-profil #settings-help .list-item .merged-icon{ top: 0.4px; }
.page-profil #settings-help .list-item:nth-child(6) .merged-icon{ left: -1px; }
.page-profil #settings-help .list-item.border-none .merged-icon{ top: 0px; left: -1px; }
.page-profil #logout{ margin-top: 13px; }
.page-profil #menu .bottom-grid .white-card:nth-child(1) img{ width: 37.5px; height: 37.5px; }
.page-profil #menu .bottom-grid .white-card:nth-child(3) img{ width: 72px; height: 48px; max-width: none; position: relative; top: -9px; margin-bottom: -8px; }
/* ---- Figma-exact typography overrides ---- */
.page-profil .profile-card .text-lg{ font-size: 17px; font-weight: 700; line-height: 23.15px; }
.page-profil .profile-card .text-xs.text-white-70{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: rgba(255,255,255,0.7); }
.page-profil .rank-badge{ font-size: 10px; font-weight: 700; line-height: 13.62px; }
.page-profil .rank-badge span{ font-size: 10px; font-weight: 700; line-height: 13.62px; color: #ffffff; }
.page-profil .text-white-60{ font-size: 9px; font-weight: 400; line-height: 12.26px; color: rgba(255,255,255,0.6); }
.page-profil .profile-card .text-sm.text-white{ font-size: 13px; font-weight: 700; line-height: 17.71px; letter-spacing: 1.5px; }
.page-profil .profile-card .text-sm.text-white.join-date{ letter-spacing: 0.5px; }
.page-profil .btn-action{ font-size: 12px; font-weight: 700; line-height: 16.34px; }
.page-profil .btn-action span{ font-size: 12px; font-weight: 700; line-height: 16.34px; }
.page-profil .btn-logout span{ font-size: 14px; font-weight: 700; line-height: 19.07px; }
.page-profil .text-xs.text-gray{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: #94a3b8; }
.page-profil #rank-status .text-sm.font-bold{ font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-profil .text-right.text-xs{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: #64748b; }
.page-profil .milestone .text-xs{ font-size: 10px; font-weight: 600; line-height: 13.62px; color: #94a3b8; }
.page-profil .milestone.active span{ font-size: 10px; font-weight: 700; line-height: 13.62px; color: #0f172a; }
.page-profil #referral .font-bold.text-sm{ font-size: 13px; font-weight: 700; line-height: 17.71px; }
.page-profil .code-box .font-bold.text-sm{ font-size: 13px; font-weight: 700; line-height: 17.71px; letter-spacing: 0.5px; color: #0f172a; }
.page-profil .avatar-circle.more{ font-size: 9px; font-weight: 700; line-height: 12.26px; color: #ffffff; }
.page-profil .text-xs.font-semibold{ font-size: 12px; font-weight: 700; line-height: 16.34px; color: #0f172a; }
.page-profil #referral .text-xs.text-gray{ color: #64748b; }
.page-profil #menu .font-bold.text-sm{ font-size: 13px; font-weight: 700; line-height: 17.71px; }
.page-profil #menu .riwayat-card .font-bold.text-sm{ font-size: 15px; font-weight: 700; line-height: 20.43px; }
.page-profil #menu .text-xs.mt-1{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: #010101; }
.page-profil #menu .flex-col > .row-card:nth-child(1) .text-xs.mt-1{ color: #000000; }
.page-profil #menu .flex-col > .row-card:nth-child(2) .text-xs.mt-1{ color: #060606; }
.page-profil #menu .white-card .font-bold.text-sm{ font-size: 11.5px; font-weight: 700; line-height: 15.66px; }
.page-profil #security .font-bold.text-sm{ font-size: 13px; font-weight: 700; line-height: 17.71px; }
.page-profil #community-cs .font-bold.text-sm{ font-size: 13px; font-weight: 700; line-height: 17.71px; }
.page-profil #community-cs .text-xs.text-dark-gray{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: #475569; }
.page-profil #settings-help .list-item .text-sm.font-bold{ font-size: 13px; font-weight: 500; line-height: 17.71px; }
.page-profil #settings-help .text-xs.text-gray.mr-2{ font-size: 12px; font-weight: 400; line-height: 16.34px; color: #94a3b8; }
.page-profil #logout .btn-logout{ font-size: 14px; font-weight: 700; line-height: 19.07px; }
      `}</style>
      <section id="profile-header" className="profile-header">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
        <div className="bg-blob blob-3"></div>
        <div className="bg-blob blob-glow"></div>

        <h1 className="page-title">Profil</h1>

        <div className="profile-card">
          <div className="flex-row items-center gap-3">
            <img src="/images/c1719bdc92ad96730d0479e6e3550de60721c58c.png" className="avatar" alt="Avatar" />
            <div className="flex-col">
              <div className="text-lg font-bold text-white">@username</div>
              <div className="text-xs text-white-70 mt-1">Nama saya tapi disensor tengah2</div>
              <div className="rank-badge mt-2">
                <img src="/images/rank-badge-perak.svg" className="rank-badge-icon" alt="" />
                <span>Rank Perak</span>
              </div>
            </div>
          </div>

          <div className="flex-row justify-between items-center mt-4 pt-4 border-top-light">
            <div className="flex-col gap-2">
              <div>
                <div className="text-xs text-white-60">Ponsel</div>
                <div className="text-sm text-white font-semibold mt-1">0811******78</div>
              </div>
              <div>
                <div className="text-xs text-white-60">BERGABUNG</div>
                <div className="text-sm text-white font-semibold mt-1 join-date">AGU 2026</div>
              </div>
            </div>
            <div className="flex-col gap-2">
              <button className="btn-action btn-white">
                <img src="/images/76_2012.svg" alt="Isi Ulang" />
                <span>Isi Ulang</span>
              </button>
              <button className="btn-action btn-glass">
                <img src="/images/76_2016.svg" alt="Tarik Uang" />
                <span>Tarik Uang</span>
              </button>
            </div>
          </div>
        </div>

        <img src="/images/d0d03d48dcbafa6144b0f53acdd8b19aa989e704.png" className="floating-pin" alt="Location Pin" />
      </section>
      <section id="rank-status" className="section-padding">
        <div className="card">
          <div className="flex-row justify-between items-center">
            <div className="flex-row items-center gap-3">
              <div className="icon-box-dark">
                <img src="/images/rank-badge-perak.svg" className="rank-status-badge" alt="" />
              </div>
              <div>
                <div className="text-xs text-gray">Rank kamu saat ini</div>
                <div className="text-sm font-bold mt-1">Perak</div>
              </div>
            </div>
            <a href="#" className="link-text flex-row items-center gap-1">
              Lihat rank <img src="/images/76_2036.svg" alt="arrow" />
            </a>
          </div>

          <div className="progress-container mt-4">
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: '45%' }}></div>
            </div>
            <div className="text-right text-xs mt-2">sedikit lagi menuju tingkat Emas</div>
          </div>

          <div className="milestones mt-3">
            <div className="milestones-track">
              <div className="milestone-line"></div>
              <div className="milestone">
                <img src="/images/rank-badge-perunggu.svg" className="dot dot-dark" alt="" />
                <span className="text-xs text-gray">Perunggu</span>
              </div>
              <div className="milestone active">
                <img src="/images/rank-badge-perak.svg" className="dot dot-active" alt="" />
                <span className="text-xs font-bold">Perak</span>
              </div>
              <div className="milestone">
                <img src="/images/rank-badge-emas.svg" className="dot dot-light" alt="" />
                <span className="text-xs text-gray">Emas</span>
              </div>
              <div className="milestone">
                <img src="/images/rank-badge-platinum.svg" className="dot dot-light" alt="" />
                <span className="text-xs text-gray">Platinum</span>
              </div>
              <div className="milestone">
                <img src="/images/rank-badge-berlian.svg" className="dot dot-light" alt="" />
                <span className="text-xs text-gray">Berlian</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="referral" className="section-padding">
        <div className="card">
          <div className="flex-row justify-between items-center">
            <div>
              <div className="font-bold text-sm">Ajak teman, dapat bonus</div>
              <div className="text-xs text-gray mt-1">Bagikan kode referral kamu</div>
            </div>
            <div className="code-box">
              <span className="font-bold text-sm">LOREM26</span>
              <img src="/images/76_2072.svg" alt="copy" />
            </div>
          </div>
    
          <div className="flex-row justify-between items-center mt-3 pt-3 border-top-light-gray">
            <div className="flex-row items-center">
              <div className="avatar-group">
                <div className="avatar-circle"></div>
                <div className="avatar-circle"></div>
                <div className="avatar-circle"></div>
                <div className="avatar-circle more">+1</div>
              </div>
              <div className="text-xs ml-2 font-semibold">4 teman<br />diundang</div>
            </div>
            <a href="#" className="link-text flex-row items-center gap-1">
              Lihat detail <img src="/images/76_2089.svg" alt="arrow" />
            </a>
          </div>
        </div>
      </section>
      <section id="menu" className="section-padding relative">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
        <div className="bg-blob blob-3"></div>
        <div className="bg-blob blob-glow"></div>

        <h2 className="section-title">Menu</h2>

        <div className="menu-grid top-grid mt-3">
          <div className="menu-card glass-card riwayat-card">
            <div className="icon-box-light">
              <img src="/images/dbda8d0eb501f560a751088f953dd5d71b3d9b65.png" alt="Riwayat" />
            </div>
            <div className="mt-auto">
              <div className="font-bold text-sm">Riwayat</div>
              <div className="text-xs mt-1">Semua transaksi</div>
            </div>
          </div>
          <div className="flex-col gap-2">
            <div className="menu-card glass-card row-card">
              <div className="icon-box-light-small">
                <img src="/images/34a9882222edb5fd5d38ceca375763feb112daf2.png" alt="Lucky draw" />
              </div>
              <div>
                <div className="font-bold text-sm">Lucky draw</div>
                <div className="text-xs mt-1">Ambil keberuntungan</div>
              </div>
            </div>
            <div className="menu-card glass-card row-card">
              <div className="icon-box-light-small">
                <img src="/images/15503468b7e83cf7abbefe9b5ef36db2c9548fd8.png" alt="Absen harian" />
              </div>
              <div>
                <div className="font-bold text-sm">Absen harian</div>
                <div className="text-xs mt-1">Hari ke-7</div>
              </div>
            </div>
          </div>
        </div>

        <div className="menu-grid bottom-grid mt-2">
          <div className="menu-card white-card center-content">
            <img src="/images/1797f7f6c8facf9ef1fb2628133a4e83afda2989.png" alt="Kartu bank" className="mb-2" />
            <div className="text-sm font-bold">Kartu bank</div>
          </div>
          <div className="menu-card white-card center-content">
            <img src="/images/7df610777db1d13643c39deec009a3b895ff5396.png" alt="Data pribadi" className="mb-2" />
            <div className="text-sm font-bold">Data pribadi</div>
          </div>
          <div className="menu-card white-card center-content">
            <img src="/images/b152af9aad8d097d1b8101e0411ba03d307ac223.png" alt="Unduh aplikasi" className="mb-2" />
            <div className="text-sm font-bold">Unduh aplikasi</div>
          </div>
        </div>
      </section>
      <section id="security" className="section-padding">
        <div className="card flex-row items-center gap-3 security-card">
          <div className="icon-box-light-small">
            <img src="/images/9f7d754916398a8633c4778a14f23314cc6e35ee.png" alt="Keamanan" />
          </div>
          <div>
            <div className="font-bold text-sm">Keamanan</div>
            <div className="text-xs text-gray mt-1">Kata sandi</div>
          </div>
        </div>
      </section>
      <section id="community-cs" className="section-padding relative">
        <div className="bg-blob blob-4"></div>
        <div className="bg-blob blob-5"></div>
        <div className="bg-blob blob-6"></div>

        <h2 className="section-title relative z-1">Komunitas & CS</h2>

        <div className="flex-col gap-3 mt-3 relative z-1">
          <div className="list-card glass-card-heavy">
            <div className="icon-box-white">
              {/* merged image */}
              <div className="merged-icon" style={{ width: '22px', height: '22px', position: 'relative' }}>
                <img src="/images/76_2310.svg" style={{ position: 'absolute', left: '1.8px', top: '1.8px' }} alt="icon" />
                <img src="/images/76_2312.svg" style={{ position: 'absolute', left: '1.8px', top: '1.8px' }} alt="icon" />
              </div>
            </div>
            <div className="flex-1 ml-3">
              <div className="font-bold text-sm">Saluran Telegram</div>
              <div className="text-xs text-dark-gray mt-1">Update harian & event</div>
            </div>
            <img src="/images/76_2319.svg" alt="arrow" />
          </div>

          <div className="list-card glass-card-heavy">
            <div className="icon-box-white">
              {/* merged image */}
              <div className="merged-icon" style={{ width: '22px', height: '22px', position: 'relative' }}>
                <img src="/images/76_2324.svg" style={{ position: 'absolute', left: '2.7px', top: '3.4px' }} alt="icon" />
                <img src="/images/76_2326.svg" style={{ position: 'absolute', left: '2.7px', top: '3.4px' }} alt="icon" />
              </div>
            </div>
            <div className="flex-1 ml-3">
              <div className="font-bold text-sm">Saluran WhatsApp</div>
              <div className="text-xs text-dark-gray mt-1">Info terbaru langsung ke HP</div>
            </div>
            <img src="/images/76_2333.svg" alt="arrow" />
          </div>

          <div className="list-card glass-card-heavy">
            <div className="icon-box-white">
              {/* merged image */}
              <div className="merged-icon" style={{ width: '22px', height: '22px', position: 'relative' }}>
                <img src="/images/76_2338.svg" style={{ position: 'absolute', left: '2.7px', top: '12.8px' }} alt="icon" />
                <img src="/images/76_2340.svg" style={{ position: 'absolute', left: '2.7px', top: '2.7px' }} alt="icon" />
              </div>
            </div>
            <div className="flex-1 ml-3">
              <div className="font-bold text-sm">CS Telegram</div>
              <div className="text-xs text-dark-gray mt-1">Butuh bantuan? Chat kami</div>
            </div>
            <img src="/images/76_2347.svg" alt="arrow" />
          </div>
        </div>
      </section>
      <section id="settings-help" className="section-padding">
        <h2 className="section-title">Pengaturan & bantuan</h2>
        <div className="card list-container mt-3">
          <div className="list-item">
            {/* merged image */}
            <div className="merged-icon" style={{ width: '19px', height: '19px', position: 'relative' }}>
              <img src="/images/76_2195.svg" style={{ position: 'absolute', left: '2.3px', top: '1.5px' }} alt="icon" />
              <img src="/images/76_2197.svg" style={{ position: 'absolute', left: '2.3px', top: '1.5px' }} alt="icon" />
            </div>
            <span className="flex-1 ml-3 text-sm font-bold">Notifikasi</span>
            <img src="/images/76_2203.svg" alt="arrow" />
          </div>
    
          <div className="list-item">
            {/* merged image */}
            <div className="merged-icon" style={{ width: '19px', height: '19px', position: 'relative' }}>
              <img src="/images/76_2207.svg" style={{ position: 'absolute', left: '2.3px', top: '2.3px' }} alt="icon" />
              <img src="/images/76_2209.svg" style={{ position: 'absolute', left: '2.3px', top: '2.3px' }} alt="icon" />
            </div>
            <span className="flex-1 ml-3 text-sm font-bold">Bahasa</span>
            <span className="text-xs text-gray mr-2">Indonesia</span>
            <img src="/images/76_2216.svg" alt="arrow" />
          </div>
    
          <div className="list-item">
            {/* merged image */}
            <div className="merged-icon" style={{ width: '19px', height: '19px', position: 'relative' }}>
              <img src="/images/76_2220.svg" style={{ position: 'absolute', left: '2.3px', top: '2.3px' }} alt="icon" />
              <img src="/images/76_2222.svg" style={{ position: 'absolute', left: '2.3px', top: '2.3px' }} alt="icon" />
            </div>
            <span className="flex-1 ml-3 text-sm font-bold">Pusat bantuan</span>
            <img src="/images/76_2227.svg" alt="arrow" />
          </div>
    
          <div className="list-item">
            {/* merged image */}
            <div className="merged-icon" style={{ width: '19px', height: '19px', position: 'relative' }}>
              <img src="/images/76_2231.svg" style={{ position: 'absolute', left: '2.3px', top: '11px' }} alt="icon" />
              <img src="/images/76_2233.svg" style={{ position: 'absolute', left: '2.3px', top: '2.3px' }} alt="icon" />
            </div>
            <span className="flex-1 ml-3 text-sm font-bold">Hubungi kami</span>
            <img src="/images/76_2238.svg" alt="arrow" />
          </div>
    
          <div className="list-item">
            {/* merged image */}
            <div className="merged-icon" style={{ width: '19px', height: '19px', position: 'relative' }}>
              <img src="/images/76_2242.svg" style={{ position: 'absolute', left: '2.3px', top: '2.3px' }} alt="icon" />
              <img src="/images/76_2244.svg" style={{ position: 'absolute', left: '2.3px', top: '2.3px' }} alt="icon" />
            </div>
            <span className="flex-1 ml-3 text-sm font-bold">Tentang kami</span>
            <img src="/images/76_2249.svg" alt="arrow" />
          </div>
    
          <div className="list-item">
            {/* merged image */}
            <div className="merged-icon" style={{ width: '19px', height: '19px', position: 'relative' }}>
              <img src="/images/76_2253.svg" style={{ position: 'absolute', left: '3.9px', top: '2.3px' }} alt="icon" />
              <img src="/images/76_2255.svg" style={{ position: 'absolute', left: '3.9px', top: '2.3px' }} alt="icon" />
            </div>
            <span className="flex-1 ml-3 text-sm font-bold">Syarat & ketentuan</span>
            <img src="/images/76_2260.svg" alt="arrow" />
          </div>
    
          <div className="list-item border-none">
            {/* merged image */}
            <div className="merged-icon" style={{ width: '19px', height: '19px', position: 'relative' }}>
              <img src="/images/76_2264.svg" style={{ position: 'absolute', left: '3.1px', top: '2.3px' }} alt="icon" />
              <img src="/images/76_2266.svg" style={{ position: 'absolute', left: '3.1px', top: '2.3px' }} alt="icon" />
            </div>
            <span className="flex-1 ml-3 text-sm font-bold">Kebijakan privasi</span>
            <img src="/images/76_2270.svg" alt="arrow" />
          </div>
        </div>
      </section>
      <section id="logout" className="section-padding pb-6">
        <button className="btn-logout">
          <img src="/images/76_2273.svg" alt="logout" />
          <span>Keluar</span>
        </button>
      </section>
      <BottomNav />
    </div>
  );
}
