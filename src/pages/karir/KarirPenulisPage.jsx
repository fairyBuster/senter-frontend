import { dailyApplicants, dailyPostedAgo } from '../../lib/jobStats.js';

export default function KarirPenulisPage() {
  return (
    <div className="page page-karir-penulis">
      <style>{`
/* ---- global (scoped under .page-karir-penulis) ---- */
.page-karir-penulis{
    font-family: 'Noto Sans', sans-serif;
    margin: 0;
    padding: 0;
    background-color: #e5e5e5; /* Darker background for desktop to frame the mobile view */
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
}

.page-karir-penulis section{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    box-sizing: border-box;
}

.page-karir-penulis h1, .page-karir-penulis h2, .page-karir-penulis h3, .page-karir-penulis h4, .page-karir-penulis p, .page-karir-penulis ul, .page-karir-penulis li{
    margin: 0;
    padding: 0;
}

.page-karir-penulis ul{
    list-style: none;
}

.page-karir-penulis a{
    text-decoration: none;
}

/* Typography Utility Classes */
.page-karir-penulis .text-h1{ font-size: 24px; font-weight: 700; color: #0f172a; line-height: 32px; }
.page-karir-penulis .text-h2{ font-size: 17px; font-weight: 700; color: #0f172a; line-height: 23.15px; }
.page-karir-penulis .text-h4{ font-size: 14px; font-weight: 700; color: #0f172a; line-height: 1.4; }
.page-karir-penulis .text-body{ font-size: 13px; font-weight: 400; color: #334155; line-height: 20px; }
.page-karir-penulis .text-body-light{ font-size: 14px; font-weight: 400; color: #64748b; line-height: 18px; }
.page-karir-penulis .text-small{ font-size: 12px; font-weight: 400; color: #94a3b8; line-height: 1.4; }
.page-karir-penulis .text-small-dark{ font-size: 11px; font-weight: 500; color: #5f6372; line-height: 14.98px; }
/* ---- sections (scoped under .page-karir-penulis) ---- */

/* CSS for section section:Breadcrumb */
.page-karir-penulis #section-breadcrumb{
    padding: 16px 20px 0;
}
.page-karir-penulis .breadcrumb{
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 6px;
}
.page-karir-penulis .breadcrumb-link, .page-karir-penulis .breadcrumb-current{
    font-size: 12px;
    line-height: 16.34px;
    color: #94a3b8;
  font-weight: 400;
}
.page-karir-penulis .breadcrumb-current{
  font-weight: 600;
}
.page-karir-penulis .breadcrumb-sep{
    width: 12px;
    height: 12px;
}

/* CSS for section section:JobHeader */
.page-karir-penulis #section-job-header{
    padding: 16px 20px 20px;
}
.page-karir-penulis .job-header{
    display: flex;
    flex-direction: column;
    gap: 12px;
}
.page-karir-penulis .job-tags{
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
    margin-bottom: 12px;
}
.page-karir-penulis .tag{
    background-color: #ffffff;
    border-radius: 9px;
    height: 30px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    gap: 6px;
}
.page-karir-penulis .tag-icon{
    width: 12px;
    height: 12px;
}
.page-karir-penulis .tag-text{
    font-size: 12px;
    color: #1e293b;
    font-weight: 400;
}

/* CSS for section section:JobSummary */
.page-karir-penulis #section-job-summary{
    padding: 0 20px;
}
.page-karir-penulis .summary-grid{
    display: grid;
    grid-template-columns: 1fr 1fr;
    background-color: #ffffff;
    border-radius: 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    overflow: hidden;
}
.page-karir-penulis .summary-cell{
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}
.page-karir-penulis .summary-cell:nth-child(1){
    border-right: 1px solid #e5e9f0;
    border-bottom: 1px solid #e5e9f0;
}
.page-karir-penulis .summary-cell:nth-child(2){
    border-bottom: 1px solid #e5e9f0;
}
.page-karir-penulis .summary-cell:nth-child(3){
    border-right: 1px solid #e5e9f0;
}

/* CSS for section section:AboutRole */
.page-karir-penulis #section-about-role{
    padding: 28px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

/* CSS for section section:Responsibilities */
.page-karir-penulis #section-responsibilities{
    padding: 28px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
}
.page-karir-penulis .bullet-list{
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.page-karir-penulis .bullet-list li{
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 10px;
}
.page-karir-penulis .bullet-icon-wrapper{
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}
.page-karir-penulis .bullet-square{
    width: 6px;
    height: 6px;
    background-color: #2563eb;
    border-radius: 3px;
}

/* CSS for section section:Qualifications */
.page-karir-penulis #section-qualifications{
    padding: 28px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
}
.page-karir-penulis .icon-list{
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.page-karir-penulis .icon-list li{
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 10px;
}
.page-karir-penulis .icon-wrapper{
    width: 20px;
    height: 20px;
    background-color: rgba(37, 99, 235, 0.12);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}
.page-karir-penulis .icon-wrapper img{
    width: 14px;
    height: 14px;
}

/* CSS for section section:BonusPoints */
.page-karir-penulis #section-bonus-points{
    padding: 28px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
}
/* Reusing .bullet-list and .bullet-square from section:Responsibilities */

/* CSS for section section:Benefits */
.page-karir-penulis #section-benefits{
    padding: 28px 20px 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
}
.page-karir-penulis .benefits-tags{
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 10px;
}
.page-karir-penulis .benefit-tag{
    background-color: #ffffff;
    border-radius: 99px;
    height: 34px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #1e293b;
  font-weight: 600;
}
.page-karir-penulis .benefit-tag img{
    width: 14px;
    height: 14px;
}

/* CSS for section section:Process */
.page-karir-penulis #section-process{
    padding: 28px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}
.page-karir-penulis .process-timeline{
    display: flex;
    flex-direction: column;
}
.page-karir-penulis .process-step{
    display: flex;
    flex-direction: row;
    gap: 14px;
}
.page-karir-penulis .step-indicator{
    display: flex;
    flex-direction: column;
    align-items: center;
}
.page-karir-penulis .step-circle{
    width: 30px;
    height: 30px;
    border-radius: 15px;
    background-color: #e8edf3;
    color: #2563eb;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
    flex-shrink: 0;
}
.page-karir-penulis .step-line{
    width: 2px;
    background-color: #e5e9f0;
    flex-grow: 1;
    margin: 4px 0;
    min-height: 20px;
}
.page-karir-penulis .process-step:last-child .step-line{
    display: none;
}
.page-karir-penulis .step-content{
    padding-top: 4px;
    padding-bottom: 18px;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

/* CSS for section section:Apply */
.page-karir-penulis #section-apply{
    padding: 0 20px 28px;
}
.page-karir-penulis .apply-card{
    background-color: #ffffff;
    border-radius: 18px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.page-karir-penulis .apply-actions{
    display: flex;
    flex-direction: row;
    gap: 10px;
}
.page-karir-penulis .btn-primary{
    background: linear-gradient(90deg, #445066 0%, #232d41 100%);
    color: #ffffff;
    border-radius: 12px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
    font-size: 14px;
    font-weight: 700;
}
.page-karir-penulis .btn-icon{
    width: 48px;
    height: 48px;
    background-color: #eef2f7;
    border-radius: 12px;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
}
.page-karir-penulis .apply-note{
    font-size: 11px;
    line-height: 21px;
    color: #94a3b8;
    text-align: center;
    margin-top: 6px;
}

/* CSS for section section:OtherJobs */
.page-karir-penulis #section-other-jobs{
    padding: 0 20px 44px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.page-karir-penulis .job-card{
    background-color: #ffffff;
    border-radius: 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    padding: 14px 16px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
}
.page-karir-penulis .job-card-content{
    display: flex;
    flex-direction: column;
    gap: 2px;
}
.page-karir-penulis .job-card-arrow{
    width: 16px;
    height: 16px;
}
/* ---- Footer ---- */
.page-karir-penulis .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-karir-penulis .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-karir-penulis .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-karir-penulis .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-karir-penulis .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-karir-penulis .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-karir-penulis .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-karir-penulis .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-karir-penulis .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-karir-penulis .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-karir-penulis .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-penulis .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-karir-penulis .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-karir-penulis .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-karir-penulis .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-karir-penulis .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-karir-penulis .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-karir-penulis .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-karir-penulis .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-karir-penulis .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-karir-penulis .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-karir-penulis .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
/* ---- Figma-exact typography overrides ---- */
.page-karir-penulis .job-header > p.text-small{ font-size: 12px; font-weight: 400; line-height: 16.34px; color: #94a3b8; }
.page-karir-penulis .summary-cell .text-small{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: #94a3b8; }
.page-karir-penulis .summary-cell .text-h4{ font-size: 13px; font-weight: 700; line-height: 17.71px; color: #0f172a; }
.page-karir-penulis #section-about-role .text-body-light{ font-size: 13px; font-weight: 400; line-height: 21px; color: #64748b; }
.page-karir-penulis .step-content .text-h4{ font-size: 13px; font-weight: 700; line-height: 17.71px; color: #0f172a; }
.page-karir-penulis .step-content .text-body-light{ font-size: 12px; font-weight: 400; line-height: 18px; color: #64748b; }
.page-karir-penulis .job-card .text-h4{ font-size: 14px; font-weight: 700; line-height: 19.07px; color: #0f172a; }
.page-karir-penulis .job-card .text-body-light.text-small{ font-size: 11px; font-weight: 400; line-height: 14.98px; color: #64748b; }
      `}</style>
      <section id="section-breadcrumb">
          <nav className="breadcrumb">
              <a href="#" className="breadcrumb-link">Beranda</a>
              <img src="/images/11_19125.svg" alt="separator" className="breadcrumb-sep" />
              <a href="#" className="breadcrumb-link">Karier</a>
              <img src="/images/11_19128.svg" alt="separator" className="breadcrumb-sep" />
              <span className="breadcrumb-current">Penulis Materi Edukasi</span>
          </nav>
      </section>
      <section id="section-job-header">
          <div className="job-header">
              <h1 className="text-h1">Penulis Materi Edukasi</h1>
        
              <div className="job-tags">
                  <div className="tag">
                      <img src="/images/11_19142.svg" alt="icon" className="tag-icon" />
                      <span className="tag-text">Konten</span>
                  </div>
                  <div className="tag">
                      <img src="/images/11_19147.svg" alt="icon" className="tag-icon" />
                      <span className="tag-text">Remote</span>
                  </div>
                  <div className="tag">
                      <img src="/images/11_19152.svg" alt="icon" className="tag-icon" />
                      <span className="tag-text">Kontrak</span>
                  </div>
              </div>
        
              <p className="text-small">Diposting {dailyPostedAgo(7)} · {dailyApplicants(34)} pelamar</p>
          </div>
      </section>
      <section id="section-job-summary">
          <div className="summary-grid">
              <div className="summary-cell">
                  <span className="text-small">Pengalaman</span>
                  <span className="text-h4">Min. 1 tahun</span>
              </div>
              <div className="summary-cell">
                  <span className="text-small">Gaji</span>
                  <span className="text-h4">Per proyek</span>
              </div>
              <div className="summary-cell">
                  <span className="text-small">Pendidikan</span>
                  <span className="text-h4">Min. S1</span>
              </div>
              <div className="summary-cell">
                  <span className="text-small">Batas lamaran</span>
                  <span className="text-h4">20 Jan 2027</span>
              </div>
          </div>
      </section>
      <section id="section-about-role">
          <h2 className="text-h2">Tentang peran ini</h2>
          <p className="text-body-light">Sebagai Penulis Materi Edukasi, kamu akan menyusun materi belajar perdagangan komoditi yang mudah dipahami, dari level pemula sampai menengah.</p>
      </section>
      <section id="section-responsibilities">
          <h2 className="text-h2">Tanggung jawab</h2>
          <ul className="bullet-list">
              <li>
                  <div className="bullet-icon-wrapper"><div className="bullet-square"></div></div>
                  <span className="text-body">Menulis modul belajar, artikel, dan ringkasan materi.</span>
              </li>
              <li>
                  <div className="bullet-icon-wrapper"><div className="bullet-square"></div></div>
                  <span className="text-body">Mengubah konsep pasar yang rumit menjadi penjelasan sederhana.</span>
              </li>
              <li>
                  <div className="bullet-icon-wrapper"><div className="bullet-square"></div></div>
                  <span className="text-body">Membuat soal latihan dan studi kasus untuk akun demo.</span>
              </li>
              <li>
                  <div className="bullet-icon-wrapper"><div className="bullet-square"></div></div>
                  <span className="text-body">Memeriksa ulang materi bersama tim edukasi sebelum terbit.</span>
              </li>
          </ul>
      </section>
      <section id="section-qualifications">
          <h2 className="text-h2">Kualifikasi</h2>
          <ul className="icon-list">
              <li>
                  <div className="icon-wrapper">
                      <img src="/images/11_19210.svg" alt="check" />
                  </div>
                  <span className="text-body">Pengalaman minimal 1 tahun menulis konten edukasi atau keuangan.</span>
              </li>
              <li>
                  <div className="icon-wrapper">
                      <img src="/images/11_19215.svg" alt="check" />
                  </div>
                  <span className="text-body">Memahami dasar pasar komoditi atau trading.</span>
              </li>
              <li>
                  <div className="icon-wrapper">
                      <img src="/images/11_19220.svg" alt="check" />
                  </div>
                  <span className="text-body">Mampu menulis dengan bahasa Indonesia yang jelas dan rapi.</span>
              </li>
              <li>
                  <div className="icon-wrapper">
                      <img src="/images/11_19225.svg" alt="check" />
                  </div>
                  <span className="text-body">Bisa bekerja mandiri dengan tenggat yang jelas.</span>
              </li>
          </ul>
      </section>
      <section id="section-bonus-points">
          <h2 className="text-h2">Nilai tambah</h2>
          <ul className="bullet-list">
              <li>
                  <div className="bullet-icon-wrapper"><div className="bullet-square"></div></div>
                  <span className="text-body">Punya contoh tulisan tentang keuangan atau investasi.</span>
              </li>
              <li>
                  <div className="bullet-icon-wrapper"><div className="bullet-square"></div></div>
                  <span className="text-body">Pernah membuat materi untuk kelas online.</span>
              </li>
          </ul>
      </section>
      <section id="section-benefits">
          <h2 className="text-h2">Yang kamu dapatkan</h2>
          <div className="benefits-tags">
              <div className="benefit-tag">
                  <img src="/images/11_19245.svg" alt="check" />
                  <span>Kerja dari mana saja</span>
              </div>
              <div className="benefit-tag">
                  <img src="/images/11_19249.svg" alt="check" />
                  <span>Jam kerja fleksibel</span>
              </div>
              <div className="benefit-tag">
                  <img src="/images/11_19253.svg" alt="check" />
                  <span>Bayaran per modul</span>
              </div>
              <div className="benefit-tag">
                  <img src="/images/11_19257.svg" alt="check" />
                  <span>Akses materi</span>
              </div>
          </div>
      </section>
      <section id="section-process">
          <h2 className="text-h2">Proses rekrutmen</h2>
          <div className="process-timeline">
        
              <div className="process-step">
                  <div className="step-indicator">
                      <div className="step-circle">1</div>
                      <div className="step-line"></div>
                  </div>
                  <div className="step-content">
                      <h4 className="text-h4">Kirim lamaran</h4>
                      <p className="text-body-light">CV dan contoh tulisan akan kami tinjau dalam 7 hari kerja.</p>
                  </div>
              </div>

              <div className="process-step">
                  <div className="step-indicator">
                      <div className="step-circle">2</div>
                      <div className="step-line"></div>
                  </div>
                  <div className="step-content">
                      <h4 className="text-h4">Tes menulis</h4>
                      <p className="text-body-light">Menulis satu materi singkat sesuai topik yang diberikan.</p>
                  </div>
              </div>

              <div className="process-step">
                  <div className="step-indicator">
                      <div className="step-circle">3</div>
                      <div className="step-line"></div>
                  </div>
                  <div className="step-content">
                      <h4 className="text-h4">Wawancara</h4>
                      <p className="text-body-light">Diskusi bersama tim edukasi selama 45 menit.</p>
                  </div>
              </div>

              <div className="process-step">
                  <div className="step-indicator">
                      <div className="step-circle">4</div>
                      <div className="step-line"></div>
                  </div>
                  <div className="step-content">
                      <h4 className="text-h4">Penawaran kontrak</h4>
                      <p className="text-body-light">Pembahasan lingkup kerja dan jadwal.</p>
                  </div>
              </div>

          </div>
      </section>
      <section id="section-apply">
          <div className="apply-card">
              <div className="apply-actions">
                  <a href="#" className="btn-primary">Lamar Sekarang</a>
                  <button className="btn-icon">
                      <img src="/images/11_19311.svg" alt="save" />
                  </button>
                  <button className="btn-icon">
                      <img src="/images/11_19314.svg" alt="share" />
                  </button>
              </div>
              <p className="apply-note">Lamaran dikirim lewat email ke cs@sentrakomoditas.com</p>
          </div>
      </section>
      <section id="section-other-jobs">
          <h2 className="text-h2">Lowongan lainnya</h2>
    
          <a href="#" className="job-card">
              <div className="job-card-content">
                  <h4 className="text-h4">Community Specialist</h4>
                  <p className="text-body-light text-small">Komunitas · Jakarta · Penuh waktu</p>
              </div>
              <img src="/images/11_19327.svg" alt="arrow right" className="job-card-arrow" />
          </a>

          <a href="#" className="job-card">
              <div className="job-card-content">
                  <h4 className="text-h4">UI/UX Designer</h4>
                  <p className="text-body-light text-small">Desain · Jakarta · Hybrid · Penuh waktu</p>
              </div>
              <img src="/images/11_19335.svg" alt="arrow right" className="job-card-arrow" />
          </a>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_3011.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3018.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3023.svg" alt="Email" />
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
    </div>
  );
}
