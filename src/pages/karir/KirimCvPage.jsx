import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const PROVINCES = [
  'Aceh',
  'Bali',
  'Banten',
  'Bengkulu',
  'DI Yogyakarta',
  'DKI Jakarta',
  'Gorontalo',
  'Jambi',
  'Jawa Barat',
  'Jawa Tengah',
  'Jawa Timur',
  'Kalimantan Barat',
  'Kalimantan Selatan',
  'Kalimantan Tengah',
  'Kalimantan Timur',
  'Kalimantan Utara',
  'Kepulauan Bangka Belitung',
  'Kepulauan Riau',
  'Lampung',
  'Maluku',
  'Maluku Utara',
  'Nusa Tenggara Barat',
  'Nusa Tenggara Timur',
  'Papua',
  'Papua Barat',
  'Papua Barat Daya',
  'Papua Pegunungan',
  'Papua Selatan',
  'Papua Tengah',
  'Riau',
  'Sulawesi Barat',
  'Sulawesi Selatan',
  'Sulawesi Tengah',
  'Sulawesi Tenggara',
  'Sulawesi Utara',
  'Sumatera Barat',
  'Sumatera Selatan',
  'Sumatera Utara',
];
const START_TIMES = ['Segera', '2 minggu', '1 bulan'];
// Job detail pages pass the position they apply from via ?posisi=<slug>.
const JOBS = {
  'ui-ux': { path: '/karir/ui-ux', title: 'UI/UX Designer', meta: 'Desain · Jakarta · Hybrid' },
  'frontend-engineer': { path: '/karir/frontend-engineer', title: 'Frontend Engineer', meta: 'Teknologi · Jakarta · Hybrid' },
  penulis: { path: '/karir/penulis', title: 'Penulis Materi Edukasi', meta: 'Konten · Remote · Kontrak' },
  specialist: { path: '/karir/specialist', title: 'Community Specialist', meta: 'Komunitas · Jakarta · Penuh waktu' },
};
const DEFAULT_JOB_KEY = 'ui-ux';
const JOB_OPTIONS = Object.entries(JOBS);

export default function KirimCvPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedJob = searchParams.get('posisi');
  const jobKey = JOBS[requestedJob] ? requestedJob : DEFAULT_JOB_KEY;
  const job = JOBS[jobKey];
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [jobPickerOpen, setJobPickerOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const countryPickerRef = useRef(null);

  useEffect(() => {
    const handleOpenPicker = () => setJobPickerOpen(true);
    window.addEventListener('sntr:job-picker', handleOpenPicker);
    return () => window.removeEventListener('sntr:job-picker', handleOpenPicker);
  }, []);

  useEffect(() => {
    if (!jobPickerOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setJobPickerOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [jobPickerOpen]);

  const selectJob = (slug) => {
    if (slug !== jobKey) setSearchParams({ posisi: slug }, { replace: true });
    setJobPickerOpen(false);
  };

  useEffect(() => {
    if (!countryOpen) return undefined;
    const handlePointerDown = (e) => {
      if (countryPickerRef.current && !countryPickerRef.current.contains(e.target)) {
        setCountryOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setCountryOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    const cleanup = () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
    return cleanup;
  }, [countryOpen]);

  return (
    <div className="page page-kirim-cv">
      <style>{`
/* ---- global (scoped under .page-kirim-cv) ---- */
.page-kirim-cv *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.page-kirim-cv{
  font-family: 'Noto Sans', sans-serif;
  background-color: #e5e5e5;
  display: flex;
  justify-content: center;
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
}
.page-kirim-cv .app-container{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}
.page-kirim-cv a{
  text-decoration: none;
}
.page-kirim-cv input, .page-kirim-cv textarea, .page-kirim-cv select, .page-kirim-cv button{
  font-family: inherit;
  border: none;
  outline: none;
  background: none;
}
/* ---- sections (scoped under .page-kirim-cv) ---- */

/* CSS for section section:Header */
.page-kirim-cv #section-header .app-container{
  padding: 16px 20px;
}
.page-kirim-cv .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 32px;
}
.page-kirim-cv .breadcrumb a{
  color: #94a3b8;
}
.page-kirim-cv .breadcrumb .current{
  color: #94a3b8;
  font-weight: 600;
}
.page-kirim-cv .hero-title{
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 32px;
}
.page-kirim-cv .hero-title h1{
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  line-height: 34px;
}
.page-kirim-cv .hero-title p{
  font-size: 14px;
  color: #64748b;
  line-height: 22px;
}
.page-kirim-cv .job-card{
  background: linear-gradient(135deg, #1d4ed8 0%, #3b82f6 50%, #38bdf8 100%);
  border-radius: 16px;
  padding: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 4px 12px 0px rgba(29, 78, 216, 0.24);
}
.page-kirim-cv .job-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-kirim-cv .job-info h2{
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}
.page-kirim-cv .job-info p{
  font-size: 11px;
  color: rgba(255, 255, 255, 0.85);
}
.page-kirim-cv .btn-ganti{
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.18);
  padding: 6px 12px;
  border-radius: 8px;
}

/* Job picker sheet (dibuka lewat tombol Ganti) */
.page-kirim-cv .job-picker{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}
.page-kirim-cv .job-picker-overlay{
  position: absolute;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  animation: ovFadeIn 0.2s ease;
}
.page-kirim-cv .job-picker-sheet{
  position: relative;
  background-color: #ffffff;
  border-radius: 24px 24px 0 0;
  padding: 10px 20px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0px -10px 30px 0px rgba(15, 23, 42, 0.18);
  animation: ovIn 0.28s cubic-bezier(0.2, 1, 0.3, 1);
}
.page-kirim-cv .job-picker-handle{
  width: 40px;
  height: 4px;
  background-color: #e2e8f0;
  border-radius: 2px;
  margin-bottom: 14px;
}
.page-kirim-cv .job-picker-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}
.page-kirim-cv .job-picker-desc{
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
  margin-bottom: 16px;
  text-align: center;
}
.page-kirim-cv .job-picker-list{
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-kirim-cv .job-picker-option{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.page-kirim-cv .job-picker-option:hover{
  background-color: #eef2f7;
}
.page-kirim-cv .job-picker-option.selected{
  background-color: #eff6ff;
  border-color: #2563eb;
}
.page-kirim-cv .job-picker-radio{
  position: relative;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid #cbd5e1;
  background-color: #ffffff;
}
.page-kirim-cv .job-picker-option.selected .job-picker-radio{
  border-color: #2563eb;
  background-color: #2563eb;
}
.page-kirim-cv .job-picker-option.selected .job-picker-radio::after{
  content: '';
  position: absolute;
  left: 5px;
  top: 1px;
  width: 5px;
  height: 9px;
  border: solid #ffffff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.page-kirim-cv .job-picker-option-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.page-kirim-cv .job-picker-option-title{
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}
.page-kirim-cv .job-picker-option-meta{
  font-size: 11.5px;
  color: #64748b;
}
.page-kirim-cv .job-picker-cancel{
  width: 100%;
  height: 48px;
  background-color: #f1f5f9;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 700;
  color: #334155;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 16px;
  cursor: pointer;
}

/* CSS for section section:Form */
.page-kirim-cv #section-form .app-container{
  padding: 10px 20px 40px;
}
.page-kirim-cv .application-form{
  display: flex;
  flex-direction: column;
}
.page-kirim-cv .form-section{
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-kirim-cv .mt-32{
  margin-top: 32px;
}
.page-kirim-cv .section-title{
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 4px;
}
.page-kirim-cv .form-group{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-kirim-cv .form-group label{
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
}
.page-kirim-cv .input-wrapper{
  background-color: #eef2f7;
  border-radius: 12px;
  height: 48px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  position: relative;
}
.page-kirim-cv .input-wrapper input{
  width: 100%;
  height: 100%;
  font-size: 14px;
  color: #0f172a;
}
.page-kirim-cv .input-wrapper input::placeholder{
  color: #94a3b8;
}
.page-kirim-cv .select-wrapper{
  cursor: pointer;
}
.page-kirim-cv .select-wrapper select{
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0 36px 0 14px;
  font-size: 14px;
  color: #0f172a;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  border-radius: 12px;
}
.page-kirim-cv .select-wrapper select:invalid{
  color: #94a3b8;
}
.page-kirim-cv .select-wrapper select option{
  color: #0f172a;
}
.page-kirim-cv .icon-right{
  position: absolute;
  right: 14px;
  pointer-events: none;
  transition: transform 0.2s ease;
}
.page-kirim-cv .country-select.open .icon-right{
  transform: rotate(180deg);
}
.page-kirim-cv .form-row{
  display: flex;
  gap: 10px;
}
.page-kirim-cv .col-code{
  width: 108px;
}
.page-kirim-cv .col-phone{
  flex: 1;
}
.page-kirim-cv .col-half{
  flex: 1;
}
.page-kirim-cv .flag-id{
  width: 22px;
  height: 15px;
  border-radius: 3px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-right: 8px;
}
.page-kirim-cv .flag-id svg{
  display: block;
  width: 100%;
  height: 100%;
}
.page-kirim-cv .code-text{
  font-size: 14px;
  color: #0f172a;
  font-weight: 600;
}
.page-kirim-cv .country-picker{
  position: relative;
}
.page-kirim-cv .country-dropdown{
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  width: 216px;
  margin: 0;
  padding: 6px;
  list-style: none;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0px 12px 28px rgba(15, 23, 42, 0.16), 0px 2px 6px rgba(15, 23, 42, 0.08);
  z-index: 30;
}
.page-kirim-cv .country-option{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  line-height: 18px;
  color: #0f172a;
  text-align: left;
}
.page-kirim-cv .country-option:hover{
  background-color: #eef2f7;
}
.page-kirim-cv .country-option.selected{
  background-color: #eff6ff;
}
.page-kirim-cv .country-option .flag-id{
  margin-right: 0;
}
.page-kirim-cv .country-option-code{
  font-weight: 600;
}
.page-kirim-cv .country-option-name{
  margin-left: auto;
  font-size: 12px;
  color: #64748b;
}
.page-kirim-cv .country-option.selected .country-option-name{
  color: #2563eb;
  font-weight: 600;
}

.page-kirim-cv .textarea-wrapper{
  background-color: #eef2f7;
  border-radius: 12px;
  padding: 14px;
  height: 120px;
  position: relative;
  display: flex;
  flex-direction: column;
}
.page-kirim-cv .textarea-wrapper textarea{
  width: 100%;
  flex: 1;
  resize: none;
  font-size: 14px;
  line-height: 21px;
  color: #0f172a;
}
.page-kirim-cv .textarea-wrapper textarea::placeholder{
  color: #94a3b8;
}
.page-kirim-cv .char-count{
  align-self: flex-end;
  font-size: 11px;
  line-height: 21px;
  color: #94a3b8;
  margin-top: 4px;
}

.page-kirim-cv .info-box{
  background-color: rgba(37, 99, 235, 0.08);
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 24px;
}
.page-kirim-cv .info-box img{
  margin-top: 2px;
}
.page-kirim-cv .info-box p{
  font-size: 12px;
  color: #1e293b;
  line-height: 1.5;
}

.page-kirim-cv .checkbox-container{
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 20px;
  cursor: pointer;
}
.page-kirim-cv .custom-checkbox{
  width: 20px;
  height: 20px;
  background-color: #eef2f7;
  border-radius: 6px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  flex-shrink: 0;
  margin-top: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-kirim-cv .custom-checkbox::after{
  content: '';
  width: 5px;
  height: 10px;
  border: solid #ffffff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  transition: transform 0.15s ease;
  margin-top: -2px;
}
.page-kirim-cv .checkbox-container.checked .custom-checkbox{
  background-color: #2563eb;
}
.page-kirim-cv .checkbox-container.checked .custom-checkbox::after{
  transform: rotate(45deg) scale(1);
}
.page-kirim-cv .checkbox-container.has-error .checkbox-text{
  color: #dc2626;
}
.page-kirim-cv .checkbox-text{
  font-size: 12px;
  color: #64748b;
  line-height: 1.5;
}

.page-kirim-cv .submit-area{
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-kirim-cv .btn-submit{
  width: 100%;
  height: 48px;
  background: linear-gradient(90deg, #414d62 0%, #252f43 100%);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  border-radius: 12px;
  cursor: pointer;
}
.page-kirim-cv .submit-note{
  font-size: 11px;
  color: #94a3b8;
}
.page-kirim-cv .input-wrapper.has-error,
.page-kirim-cv .textarea-wrapper.has-error{
  box-shadow: inset 0 0 0 1px #dc2626;
}
.page-kirim-cv .field-error{
  display: none;
  font-size: 11px;
  line-height: 1.4;
  color: #dc2626;
}
.page-kirim-cv .field-error.show{
  display: block;
}
.page-kirim-cv .checkbox-container + .field-error{
  margin-top: 6px;
}
.page-kirim-cv .brand-desc{
  font-size: 12px;
  color: #64748b;
  line-height: 19px;
}
.page-kirim-cv .link-col{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-kirim-cv .link-col h4{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 4px;
}
.page-kirim-cv .link-col a{
  font-size: 12px;
  color: #64748b;
}

.page-kirim-cv .legal-bottom{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  border-top: 1px solid #e5e9f0;
  padding-top: 20px;
}
.page-kirim-cv .legal-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 24px;
}
.page-kirim-cv .legal-links a{
  font-size: 11px;
  color: #5f6372;
  font-weight: 500;
}
  
/* ---- stack fix (multi-section flex-row body) ---- */
.page-kirim-cv{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-kirim-cv > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-kirim-cv > section .app-container{ min-height: 0; }
/* ---- Footer ---- */
.page-kirim-cv .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-kirim-cv .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-kirim-cv .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-kirim-cv .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-kirim-cv .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-kirim-cv .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-kirim-cv .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-kirim-cv .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-kirim-cv .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-kirim-cv .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-kirim-cv .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-kirim-cv .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-kirim-cv .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-kirim-cv .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-kirim-cv .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-kirim-cv .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-kirim-cv .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-kirim-cv .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-kirim-cv .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-kirim-cv .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-kirim-cv .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-kirim-cv .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-header">
        <div className="app-container">
          <nav className="breadcrumb">
            <a href="#">Karier</a>
            <img src="/images/10_18883.svg" alt=">" />
            <a href="#" className="breadcrumb-job" data-path={job.path}>{job.title}</a>
            <img src="/images/10_18886.svg" alt=">" />
            <span className="current">Lamar</span>
          </nav>
    
          <div className="hero-title">
            <h1>Lamar posisi ini</h1>
            <p>Isi data di bawah dengan benar. Lamaranmu akan langsung diterima tim rekrutmen kami.</p>
          </div>

          <div className="job-card">
            <div className="job-info">
              <h2>{job.title}</h2>
              <p>{job.meta}</p>
            </div>
            <a href="#" className="btn-ganti">Ganti</a>
          </div>
        </div>
      </section>
      <section id="section-form">
        <div className="app-container">
          <form className="application-form" noValidate>
      
            {/* Data Diri */}
            <div className="form-section">
              <h3 className="section-title">Data diri</h3>
        
              <div className="form-group">
                <label>Nama lengkap *</label>
                <div className="input-wrapper">
                  <input type="text" name="fullname" placeholder="Nama lengkap sesuai KTP" required />
                </div>
                <p className="field-error" data-error-for="fullname"></p>
              </div>

              <div className="form-group">
                <label>Email *</label>
                <div className="input-wrapper">
                  <input type="email" name="email" placeholder="Masukkan email aktif" required />
                </div>
                <p className="field-error" data-error-for="email"></p>
              </div>

              <div className="form-row">
                <div className="form-group col-code">
                  <label>Kode negara</label>
                  <div className="country-picker" ref={countryPickerRef}>
                    <div
                      className={`input-wrapper select-wrapper country-select${countryOpen ? ' open' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-haspopup="listbox"
                      aria-expanded={countryOpen}
                      onClick={() => setCountryOpen((o) => !o)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setCountryOpen((o) => !o);
                        }
                      }}
                    >
                      <div className="flag-id"><CountryFlag code={country.code} /></div>
                      <span className="code-text">{country.code}</span>
                      <img src="/images/10_18939.svg" alt="arrow down" className="icon-right" />
                    </div>
                    {countryOpen && (
                      <ul className="country-dropdown" role="listbox" aria-label="Pilih kode negara">
                        {COUNTRIES.map((c) => (
                          <li key={c.code}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={c.code === country.code}
                              className={`country-option${c.code === country.code ? ' selected' : ''}`}
                              onClick={() => {
                                setCountry(c);
                                setCountryOpen(false);
                              }}
                            >
                              <span className="flag-id"><CountryFlag code={c.code} /></span>
                              <span className="country-option-code">{c.code}</span>
                              <span className="country-option-name">{c.name}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                <div className="form-group col-phone">
                  <label>Nomor ponsel *</label>
                  <div className="input-wrapper">
                    <input
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={15}
                      placeholder="812 3456 7890"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                      required
                    />
                  </div>
                  <p className="field-error" data-error-for="phone"></p>
                </div>
              </div>

              <div className="form-group">
                <label>Kota domisili *</label>
                <div className="input-wrapper select-wrapper">
                  <select name="province" defaultValue="" required aria-label="Kota domisili">
                    <option value="" disabled>Pilih provinsi</option>
                    {PROVINCES.map((province) => (
                      <option key={province} value={province}>{province}</option>
                    ))}
                  </select>
                  <img src="/images/10_18956.svg" alt="arrow down" className="icon-right" />
                </div>
                <p className="field-error" data-error-for="province"></p>
              </div>
            </div>

            {/* Pertanyaan Singkat */}
            <div className="form-section mt-32">
              <h3 className="section-title">Pertanyaan singkat</h3>
        
              <div className="form-group">
                <label>Kenapa kamu tertarik dengan posisi ini? *</label>
                <div className="textarea-wrapper">
                  <textarea
                    name="about"
                    placeholder="Ceritakan singkat tentang dirimu dan alasanmu melamar"
                    maxLength={500}
                    required
                    onInput={(e) => {
                      const count = e.target.closest('.textarea-wrapper')?.querySelector('.char-count');
                      if (count) count.textContent = `${e.target.value.length}/500`;
                    }}
                  ></textarea>
                  <span className="char-count">0/500</span>
                </div>
                <p className="field-error" data-error-for="about"></p>
              </div>

              <div className="form-row">
                <div className="form-group col-half">
                  <label>Bisa mulai kerja *</label>
                  <div className="input-wrapper select-wrapper">
                    <select name="start" defaultValue="" required aria-label="Bisa mulai kerja">
                      <option value="" disabled>Pilih</option>
                      {START_TIMES.map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                    <img src="/images/10_18978.svg" alt="arrow down" className="icon-right" />
                  </div>
                  <p className="field-error" data-error-for="start"></p>
                </div>
                <div className="form-group col-half">
                  <label>Ekspektasi gaji *</label>
                  <div className="input-wrapper">
                    <input type="text" name="salary" placeholder="Rp" required />
                  </div>
                  <p className="field-error" data-error-for="salary"></p>
                </div>
              </div>
            </div>

            {/* Info & Consent */}
            <div className="info-box">
              <img src="/images/10_18990.svg" alt="info" />
              <p>Tidak perlu unggah dokumen sekarang. Jika lamaranmu lolos tahap awal, tim kami akan menghubungi lewat email untuk meminta CV dan dokumen lainnya.</p>
            </div>

            <label className="checkbox-container">
              <div className="custom-checkbox"></div>
              <span className="checkbox-text">Saya menyatakan data yang saya isi benar dan menyetujui Kebijakan Privasi Sentra untuk proses rekrutmen.</span>
            </label>
            <p className="field-error" data-error-for="consent"></p>

            {/* Submit */}
            <div className="submit-area">
              <button type="button" className="btn-submit">Kirim Lamaran</button>
              <p className="submit-note">Data kamu hanya digunakan untuk proses rekrutmen.</p>
            </div>

          </form>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_3367.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3374.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3379.svg" alt="Email" />
            <span>cs@sentrakomoditas.com</span>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-link-col">
            <h4>Perusahaan</h4>
            <a href="#">Tentang Kami</a>
            <a href="#">Tim Pengajar</a>
            <a href="#section-hero">Karier</a>
            <a href="#">Berita</a>
          </div>
          <div className="footer-link-col">
            <h4>Belajar</h4>
            <a href="#">Materi Edukasi</a>
            <a href="#">Akun Demo</a>
            <a href="#">Webinar</a>
            <a href="#">Kamus Istilah</a>
          </div>
          <div className="footer-link-col">
            <h4>Bantuan</h4>
            <a href="#">Pusat Bantuan</a>
            <a href="#">FAQ</a>
            <a href="#">Hubungi Kami</a>
            <a href="#">Laporkan Masalah</a>
          </div>
          <div className="footer-link-col">
            <h4>Legal</h4>
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat & Ketentuan</a>
            <a href="#">Disclaimer</a>
            <a href="#">Kebijakan Konten</a>
          </div>
        </div>

        <div className="footer-supported">
          <h4>Didukung oleh</h4>
          <div className="supported-logos">
            <div className="supported-logo ojk" role="img" aria-label="OJK"></div>
            <div className="supported-logo bappebti" role="img" aria-label="BAPPEBTI"></div>
          </div>
        </div>

        <div className="footer-disclaimer">
          <p>Disclaimer: Commodity trading involves the risk of financial loss. All information provided on the Sentra Komoditas platform is for informational purposes only and does not constitute investment advice or recommendations. Users are solely responsible for their trading decisions.</p>
        </div>

        <div className="footer-bottom">
          <div className="bottom-links">
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat &amp; Ketentuan</a>
            <a href="#">Kebijakan Cookie</a>
            <a href="#">Peta Situs</a>
          </div>
          <p className="copyright">© 2026 PT Sentra Komoditas Indonesia. Hak cipta dilindungi.</p>
        </div>
      </section>

      {jobPickerOpen && (
        <div className="job-picker" role="dialog" aria-modal="true" aria-label="Pilih lowongan">
          <div className="job-picker-overlay" onClick={() => setJobPickerOpen(false)}></div>
          <div className="job-picker-sheet">
            <div className="job-picker-handle"></div>
            <h2 className="job-picker-title">Ganti posisi</h2>
            <p className="job-picker-desc">Pilih lowongan yang ingin kamu lamar.</p>
            <div className="job-picker-list">
              {JOB_OPTIONS.map(([slug, item]) => (
                <button
                  key={slug}
                  type="button"
                  className={`job-picker-option${slug === jobKey ? ' selected' : ''}`}
                  aria-pressed={slug === jobKey}
                  onClick={() => selectJob(slug)}
                >
                  <span className="job-picker-radio" aria-hidden="true"></span>
                  <span className="job-picker-option-info">
                    <span className="job-picker-option-title">{item.title}</span>
                    <span className="job-picker-option-meta">{item.meta}</span>
                  </span>
                </button>
              ))}
            </div>
            <button type="button" className="job-picker-cancel" onClick={() => setJobPickerOpen(false)}>Batal</button>
          </div>
        </div>
      )}
    </div>
  );
}

const COUNTRIES = [
  { code: '+62', name: 'Indonesia' },
  { code: '+65', name: 'Singapura' },
  { code: '+60', name: 'Malaysia' },
  { code: '+63', name: 'Filipina' },
  { code: '+84', name: 'Vietnam' },
];

function CountryFlag({ code }) {
  if (code === '+65') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="15" fill="#ffffff" />
        <rect width="22" height="7.5" fill="#ed2939" />
        <circle cx="5" cy="3.75" r="2.4" fill="#ffffff" />
        <circle cx="6" cy="3.75" r="1.9" fill="#ed2939" />
      </svg>
    );
  }
  if (code === '+60') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="15" fill="#ffffff" />
        <rect y="0" width="22" height="2.14" fill="#cc1f2d" />
        <rect y="4.29" width="22" height="2.14" fill="#cc1f2d" />
        <rect y="8.57" width="22" height="2.14" fill="#cc1f2d" />
        <rect y="12.86" width="22" height="2.14" fill="#cc1f2d" />
        <rect width="11" height="8" fill="#1c3f95" />
        <circle cx="4.6" cy="4" r="2" fill="#ffd100" />
        <circle cx="5.4" cy="4" r="1.6" fill="#1c3f95" />
      </svg>
    );
  }
  if (code === '+63') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="7.5" fill="#0038a8" />
        <rect y="7.5" width="22" height="7.5" fill="#ce1126" />
        <polygon points="0,0 8.5,7.5 0,15" fill="#ffffff" />
        <circle cx="2.6" cy="7.5" r="1.2" fill="#fcd116" />
      </svg>
    );
  }
  if (code === '+84') {
    return (
      <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
        <rect width="22" height="15" fill="#da251d" />
        <polygon
          points="11,3.5 12.09,6.4 15.19,6.54 12.76,8.47 13.59,11.46 11,9.75 8.41,11.46 9.24,8.47 6.81,6.54 9.91,6.4"
          fill="#ffff00"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 22 15" aria-hidden="true" focusable="false">
      <rect width="22" height="7.5" fill="#e11d2e" />
      <rect y="7.5" width="22" height="7.5" fill="#ffffff" />
    </svg>
  );
}
