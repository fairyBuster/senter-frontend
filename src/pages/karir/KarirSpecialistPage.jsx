import { dailyApplicants, dailyPostedAgo } from '../../lib/jobStats.js';

export default function KarirSpecialistPage() {
  return (
    <div className="page page-karir-specialist">
      <style>{`
/* ---- global (scoped under .page-karir-specialist) ---- */
.page-karir-specialist{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  color: #334155;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-karir-specialist .container{
  max-width: 412px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
  padding: 0 20px;
}
.page-karir-specialist h1, .page-karir-specialist h2, .page-karir-specialist h3, .page-karir-specialist h4, .page-karir-specialist h5, .page-karir-specialist h6, .page-karir-specialist p{
  margin: 0;
}
.page-karir-specialist a{
  text-decoration: none;
  color: inherit;
}
.page-karir-specialist *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-karir-specialist) ---- */

/* CSS for section section:Breadcrumb */
.page-karir-specialist #section-breadcrumb{
  width: 100%;
  padding-top: 16px;
}
.page-karir-specialist .breadcrumb-container{
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}
.page-karir-specialist .breadcrumb-item{
  color: #94a3b8;
}
.page-karir-specialist .breadcrumb-item.active{
  color: #94a3b8;
  font-weight: 600;
}
.page-karir-specialist .breadcrumb-icon{
  width: 12px;
  height: 12px;
}

/* CSS for section section:JobHeader */
.page-karir-specialist #section-job-header{
  width: 100%;
  padding-top: 16px;
  padding-bottom: 20px;
}
.page-karir-specialist .job-header-container{
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-specialist .job-title{
  color: #0f172a;
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
}
.page-karir-specialist .job-tags{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.page-karir-specialist .job-tag{
  background-color: #ffffff;
  border-radius: 9px;
  height: 30px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 16.34px;
  color: #1e293b;
  font-weight: 400;
}
.page-karir-specialist .job-tag img{
  width: 12px;
  height: 12px;
}
.page-karir-specialist .job-meta{
  color: #94a3b8;
  font-size: 12px;
}

/* CSS for section section:JobSummary */
.page-karir-specialist #section-job-summary{
  width: 100%;
  padding-bottom: 28px;
}
.page-karir-specialist .summary-grid{
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: grid;
  grid-template-columns: 1fr 1fr;
  overflow: hidden;
  border: 1px solid #e5e9f0;
}
.page-karir-specialist .summary-item{
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-right: 1px solid #e5e9f0;
  border-bottom: 1px solid #e5e9f0;
}
.page-karir-specialist .summary-item:nth-child(2n){
  border-right: none;
}
.page-karir-specialist .summary-item:nth-last-child(-n+2){
  border-bottom: none;
}
.page-karir-specialist .summary-label{
  color: #94a3b8;
  font-size: 11px;
}
.page-karir-specialist .summary-value{
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
}

/* CSS for section section:AboutRole */
.page-karir-specialist #section-about-role{
  width: 100%;
  padding-top: 28px;
}
.page-karir-specialist .about-container{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-karir-specialist .section-title{
  color: #0f172a;
  font-size: 17px;
  font-weight: 700;
}
.page-karir-specialist .section-desc{
  color: #64748b;
  font-size: 13px;
  line-height: 21px;
}

/* CSS for section section:Responsibilities */
.page-karir-specialist #section-responsibilities{
  width: 100%;
  padding-top: 28px;
}
.page-karir-specialist .list-section-container{
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-specialist .bullet-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-specialist .bullet-item{
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
}
.page-karir-specialist .bullet-icon-wrapper{
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
.page-karir-specialist .bullet-dot{
  width: 6px;
  height: 6px;
  background-color: #2563eb;
  border-radius: 3px;
}
.page-karir-specialist .bullet-text{
  color: #334155;
  font-size: 13px;
  line-height: 20px;
}

/* CSS for section section:Qualifications */
.page-karir-specialist #section-qualifications{
  width: 100%;
  padding-top: 28px;
}
.page-karir-specialist .check-icon-wrapper{
  width: 20px;
  height: 20px;
  background-color: rgba(37, 99, 235, 0.12);
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
.page-karir-specialist .check-icon-wrapper img{
  width: 14px;
  height: 14px;
}

/* CSS for section section:NiceToHave */
.page-karir-specialist #section-nice-to-have{
  width: 100%;
  padding-top: 28px;
}

/* CSS for section section:Benefits */
.page-karir-specialist #section-benefits{
  width: 100%;
  padding-top: 28px;
}
.page-karir-specialist .benefits-list{
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.page-karir-specialist .benefit-tag{
  background-color: #ffffff;
  border-radius: 99px;
  height: 34px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 16.34px;
  color: #1e293b;
  font-weight: 600;
}
.page-karir-specialist .benefit-tag img{
  width: 14px;
  height: 14px;
}

/* CSS for section section:RecruitmentProcess */
.page-karir-specialist #section-recruitment-process{
  width: 100%;
  padding-top: 28px;
  padding-bottom: 28px;
}
.page-karir-specialist .process-container{
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-karir-specialist .process-list{
  display: flex;
  flex-direction: column;
}
.page-karir-specialist .process-step{
  display: flex;
  flex-direction: row;
  gap: 14px;
}
.page-karir-specialist .step-indicator{
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30px;
}
.page-karir-specialist .step-number{
  width: 30px;
  height: 30px;
  background-color: #e8edf3;
  border-radius: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}
.page-karir-specialist .step-line{
  width: 2px;
  background-color: #e5e9f0;
  flex-grow: 1;
  margin: 4px 0;
  min-height: 20px;
}
.page-karir-specialist .step-content{
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 4px;
  padding-bottom: 18px;
}
.page-karir-specialist .process-step:last-child .step-content{
  padding-bottom: 0;
}
.page-karir-specialist .step-title{
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
}
.page-karir-specialist .step-desc{
  color: #64748b;
  font-size: 12px;
  line-height: 18px;
}

/* CSS for section section:ApplyAction */
.page-karir-specialist #section-apply-action{
  width: 100%;
  padding-bottom: 32px;
}
.page-karir-specialist .apply-card{
  background-color: #ffffff;
  border-radius: 18px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-specialist .apply-buttons{
  display: flex;
  gap: 10px;
}
.page-karir-specialist .btn-primary{
  flex-grow: 1;
  height: 48px;
  background: linear-gradient(90deg, #445066 0%, #232d41 100%);
  border: none;
  border-radius: 12px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
.page-karir-specialist .btn-icon{
  width: 48px;
  height: 48px;
  background-color: #eef2f7;
  border: none;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  flex-shrink: 0;
}
.page-karir-specialist .btn-icon img{
  width: 18px;
  height: 18px;
}
.page-karir-specialist .apply-note{
  color: #94a3b8;
  font-size: 11px;
  line-height: 21px;
  text-align: center;
}

/* CSS for section section:OtherJobs */
.page-karir-specialist #section-other-jobs{
  width: 100%;
  padding-bottom: 44px;
}
.page-karir-specialist .other-jobs-container{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-specialist .job-card{
  background-color: #ffffff;
  border-radius: 14px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-decoration: none;
}
.page-karir-specialist .job-card-content{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-karir-specialist .job-card-title{
  color: #0f172a;
  font-size: 14px;
  font-weight: 700;
}
.page-karir-specialist .job-card-meta{
  color: #64748b;
  font-size: 11px;
}
.page-karir-specialist .job-card-arrow{
  width: 16px;
  height: 16px;
}
.page-karir-specialist .link-group-title{
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 4px;
}
/* ---- Footer ---- */
.page-karir-specialist .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-karir-specialist .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-karir-specialist .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-karir-specialist .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-karir-specialist .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-karir-specialist .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-karir-specialist .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-karir-specialist .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-karir-specialist .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-karir-specialist .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-karir-specialist .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-specialist .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-karir-specialist .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-karir-specialist .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-karir-specialist .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-karir-specialist .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-karir-specialist .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-karir-specialist .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-karir-specialist .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-karir-specialist .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-karir-specialist .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-karir-specialist .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-breadcrumb">
        <div className="container breadcrumb-container">
          <a href="#" className="breadcrumb-item">Beranda</a>
          <img src="/images/11_22405.svg" alt=">" className="breadcrumb-icon" />
          <a href="#" className="breadcrumb-item">Karier</a>
          <img src="/images/11_22408.svg" alt=">" className="breadcrumb-icon" />
          <span className="breadcrumb-item active">Community Specialist</span>
        </div>
      </section>
      <section id="section-job-header">
        <div className="container job-header-container">
          <h1 className="job-title">Community Specialist</h1>
          <div className="job-tags">
            <div className="job-tag">
              <img src="/images/11_22422.svg" alt="icon" />
              <span>Komunitas</span>
            </div>
            <div className="job-tag">
              <img src="/images/11_22427.svg" alt="icon" />
              <span>Jakarta</span>
            </div>
            <div className="job-tag">
              <img src="/images/11_22432.svg" alt="icon" />
              <span>Penuh waktu</span>
            </div>
          </div>
          <p className="job-meta">Diposting {dailyPostedAgo(14)} · {dailyApplicants(22)} pelamar</p>
        </div>
      </section>
      <section id="section-job-summary">
        <div className="container">
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Pengalaman</span>
              <span className="summary-value">Min. 1 tahun</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Gaji</span>
              <span className="summary-value">Kompetitif</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Pendidikan</span>
              <span className="summary-value">Min. D3/S1</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Batas lamaran</span>
              <span className="summary-value">26 Jan 2027</span>
            </div>
          </div>
        </div>
      </section>
      <section id="section-about-role">
        <div className="container about-container">
          <h2 className="section-title">Tentang peran ini</h2>
          <p className="section-desc">Sebagai Community Specialist, kamu akan menjaga komunitas belajar tetap aktif, ramah, dan saling membantu.</p>
        </div>
      </section>
      <section id="section-responsibilities">
        <div className="container list-section-container">
          <h2 className="section-title">Tanggung jawab</h2>
          <div className="bullet-list">
            <div className="bullet-item">
              <div className="bullet-icon-wrapper"><div className="bullet-dot"></div></div>
              <p className="bullet-text">Mengelola grup komunitas dan menjawab pertanyaan anggota.</p>
            </div>
            <div className="bullet-item">
              <div className="bullet-icon-wrapper"><div className="bullet-dot"></div></div>
              <p className="bullet-text">Menyiapkan dan memandu acara seperti webinar dan sesi tanya jawab.</p>
            </div>
            <div className="bullet-item">
              <div className="bullet-icon-wrapper"><div className="bullet-dot"></div></div>
              <p className="bullet-text">Mengumpulkan masukan pengguna dan menyampaikannya ke tim produk.</p>
            </div>
            <div className="bullet-item">
              <div className="bullet-icon-wrapper"><div className="bullet-dot"></div></div>
              <p className="bullet-text">Membuat konten ringan untuk menjaga komunitas tetap aktif.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-qualifications">
        <div className="container list-section-container">
          <h2 className="section-title">Kualifikasi</h2>
          <div className="bullet-list">
            <div className="bullet-item">
              <div className="check-icon-wrapper">
                <img src="/images/11_22490.svg" alt="check" />
              </div>
              <p className="bullet-text">Pengalaman minimal 1 tahun mengelola komunitas online.</p>
            </div>
            <div className="bullet-item">
              <div className="check-icon-wrapper">
                <img src="/images/11_22495.svg" alt="check" />
              </div>
              <p className="bullet-text">Komunikatif, sabar, dan senang membantu orang lain.</p>
            </div>
            <div className="bullet-item">
              <div className="check-icon-wrapper">
                <img src="/images/11_22500.svg" alt="check" />
              </div>
              <p className="bullet-text">Terbiasa memakai media sosial dan aplikasi chat komunitas.</p>
            </div>
            <div className="bullet-item">
              <div className="check-icon-wrapper">
                <img src="/images/11_22505.svg" alt="check" />
              </div>
              <p className="bullet-text">Tertarik dengan dunia edukasi keuangan.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-nice-to-have">
        <div className="container list-section-container">
          <h2 className="section-title">Nilai tambah</h2>
          <div className="bullet-list">
            <div className="bullet-item">
              <div className="bullet-icon-wrapper"><div className="bullet-dot"></div></div>
              <p className="bullet-text">Pernah memandu acara online atau webinar.</p>
            </div>
            <div className="bullet-item">
              <div className="bullet-icon-wrapper"><div className="bullet-dot"></div></div>
              <p className="bullet-text">Punya pengalaman membuat konten media sosial.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-benefits">
        <div className="container list-section-container">
          <h2 className="section-title">Yang kamu dapatkan</h2>
          <div className="benefits-list">
            <div className="benefit-tag">
              <img src="/images/11_22525.svg" alt="icon" />
              <span>Asuransi kesehatan</span>
            </div>
            <div className="benefit-tag">
              <img src="/images/11_22529.svg" alt="icon" />
              <span>Anggaran belajar</span>
            </div>
            <div className="benefit-tag">
              <img src="/images/11_22533.svg" alt="icon" />
              <span>Laptop kerja</span>
            </div>
            <div className="benefit-tag">
              <img src="/images/11_22537.svg" alt="icon" />
              <span>Cuti 14 hari</span>
            </div>
          </div>
        </div>
      </section>
      <section id="section-recruitment-process">
        <div className="container process-container">
          <h2 className="section-title">Proses rekrutmen</h2>
          <div className="process-list">
      
            <div className="process-step">
              <div className="step-indicator">
                <div className="step-number">1</div>
                <div className="step-line"></div>
              </div>
              <div className="step-content">
                <h3 className="step-title">Kirim lamaran</h3>
                <p className="step-desc">CV akan kami tinjau dalam 7 hari kerja.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-indicator">
                <div className="step-number">2</div>
                <div className="step-line"></div>
              </div>
              <div className="step-content">
                <h3 className="step-title">Wawancara awal</h3>
                <p className="step-desc">Ngobrol santai dengan tim HR selama 30 menit.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-indicator">
                <div className="step-number">3</div>
                <div className="step-line"></div>
              </div>
              <div className="step-content">
                <h3 className="step-title">Simulasi</h3>
                <p className="step-desc">Menjawab beberapa contoh pertanyaan anggota komunitas.</p>
              </div>
            </div>

            <div className="process-step">
              <div className="step-indicator">
                <div className="step-number">4</div>
              </div>
              <div className="step-content">
                <h3 className="step-title">Wawancara akhir</h3>
                <p className="step-desc">Bertemu tim komunitas dan produk.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section id="section-apply-action">
        <div className="container">
          <div className="apply-card">
            <div className="apply-buttons">
              <button className="btn-primary">Lamar Sekarang</button>
              <button className="btn-icon"><img src="/images/11_22591.svg" alt="save" /></button>
              <button className="btn-icon"><img src="/images/11_22594.svg" alt="share" /></button>
            </div>
            <p className="apply-note">Lamaran dikirim lewat email ke cs@sentrakomoditas.com</p>
          </div>
        </div>
      </section>
      <section id="section-other-jobs">
        <div className="container other-jobs-container">
          <h2 className="section-title">Lowongan lainnya</h2>
    
          <a href="#" className="job-card">
            <div className="job-card-content">
              <h3 className="job-card-title">UI/UX Designer</h3>
              <p className="job-card-meta">Desain · Jakarta · Hybrid · Penuh waktu</p>
            </div>
            <img src="/images/11_22607.svg" alt="arrow right" className="job-card-arrow" />
          </a>

          <a href="#" className="job-card">
            <div className="job-card-content">
              <h3 className="job-card-title">Frontend Engineer</h3>
              <p className="job-card-meta">Teknologi · Jakarta · Hybrid · Penuh waktu</p>
            </div>
            <img src="/images/11_22615.svg" alt="arrow right" className="job-card-arrow" />
          </a>

        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_3189.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3196.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3201.svg" alt="Email" />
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
