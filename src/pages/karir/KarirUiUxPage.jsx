import { dailyApplicants, dailyPostedAgo } from '../../lib/jobStats.js';

export default function KarirUiUxPage() {
  return (
    <div className="page page-karir-ui-ux">
      <style>{`
/* ---- global (scoped under .page-karir-ui-ux) ---- */
.page-karir-ui-ux{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #334155;
  -webkit-font-smoothing: antialiased;
}

.page-karir-ui-ux *{
  box-sizing: border-box;
  font-size: 12px;
}

.page-karir-ui-ux section{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
}

.page-karir-ui-ux h1, .page-karir-ui-ux h2, .page-karir-ui-ux h3, .page-karir-ui-ux h4, .page-karir-ui-ux p, .page-karir-ui-ux ul, .page-karir-ui-ux li{
  margin: 0;
  padding: 0;
}

.page-karir-ui-ux ul{
  list-style: none;
}

.page-karir-ui-ux a{
  text-decoration: none;
  color: inherit;
}
/* ---- sections (scoped under .page-karir-ui-ux) ---- */

/* CSS for section section:Breadcrumb */
.page-karir-ui-ux #section-breadcrumb{
  padding: 16px 20px 0;
}
.page-karir-ui-ux .breadcrumb-container{
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #94a3b8;
}
.page-karir-ui-ux .breadcrumb-container span{
  color: #94a3b8;
  font-weight: 600;
}

/* CSS for section section:JobHeader */
.page-karir-ui-ux #section-job-header{
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-ui-ux #section-job-header h1{
  font-size: 24px;
  color: #0f172a;
  font-weight: 700;
  line-height: 32px;
}
.page-karir-ui-ux #section-job-header .tags{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.page-karir-ui-ux #section-job-header .tag{
  background-color: #ffffff;
  border-radius: 9px;
  padding: 0 12px;
  height: 30px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 16.34px;
  color: #1e293b;
  font-weight: 400;
}
.page-karir-ui-ux #section-job-header .posted-info{
  font-size: 12px;
  color: #94a3b8;
}

/* CSS for section section:SummaryGrid */
.page-karir-ui-ux #section-summary-grid{
  padding: 0 20px;
}
.page-karir-ui-ux .grid-container{
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: grid;
  grid-template-columns: 1fr 1fr;
  overflow: hidden;
}
.page-karir-ui-ux .grid-item{
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-karir-ui-ux .grid-item.border-right{
  border-right: 1px solid #e5e9f0;
}
.page-karir-ui-ux .grid-item.border-bottom{
  border-bottom: 1px solid #e5e9f0;
}
.page-karir-ui-ux .grid-item .label{
  font-size: 11px;
  color: #94a3b8;
}
.page-karir-ui-ux .grid-item .value{
  font-size: 13px;
  color: #0f172a;
  font-weight: 700;
}

/* CSS for section section:AboutRole */
.page-karir-ui-ux #section-about-role{
  padding: 28px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-karir-ui-ux #section-about-role h2{
  font-size: 17px;
  color: #0f172a;
  font-weight: 700;
}
.page-karir-ui-ux #section-about-role p{
  font-size: 13px;
  color: #64748b;
  line-height: 21px;
}

/* CSS for section section:Responsibilities */
.page-karir-ui-ux #section-responsibilities{
  padding: 28px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-ui-ux #section-responsibilities h2{
  font-size: 17px;
  color: #0f172a;
  font-weight: 700;
}
.page-karir-ui-ux .bullet-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-ui-ux .bullet-list li{
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.page-karir-ui-ux .bullet-icon{
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.page-karir-ui-ux .bullet-icon .square{
  width: 6px;
  height: 6px;
  background-color: #2563eb;
  border-radius: 2px;
}
.page-karir-ui-ux .bullet-list p{
  font-size: 13px;
  color: #334155;
  line-height: 20px;
}

/* CSS for section section:Qualifications */
.page-karir-ui-ux #section-qualifications{
  padding: 28px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-ui-ux #section-qualifications h2{
  font-size: 17px;
  color: #0f172a;
  font-weight: 700;
}
.page-karir-ui-ux .check-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-ui-ux .check-list li{
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.page-karir-ui-ux .check-icon{
  width: 20px;
  height: 20px;
  background-color: rgba(37, 99, 235, 0.12);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.page-karir-ui-ux .check-list p{
  font-size: 13px;
  color: #334155;
  line-height: 20px;
}

/* CSS for section section:BonusPoints */
.page-karir-ui-ux #section-bonus-points{
  padding: 28px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-ui-ux #section-bonus-points h2{
  font-size: 17px;
  color: #0f172a;
  font-weight: 700;
}
/* Reusing .bullet-list styles from Responsibilities */

/* CSS for section section:Benefits */
.page-karir-ui-ux #section-benefits{
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-karir-ui-ux #section-benefits h2{
  font-size: 17px;
  color: #0f172a;
  font-weight: 700;
}
.page-karir-ui-ux .benefit-tags{
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.page-karir-ui-ux .b-tag{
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

/* CSS for section section:RecruitmentProcess */
.page-karir-ui-ux #section-recruitment-process{
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-karir-ui-ux #section-recruitment-process h2{
  font-size: 17px;
  color: #0f172a;
  font-weight: 700;
}
.page-karir-ui-ux .timeline{
  display: flex;
  flex-direction: column;
}
.page-karir-ui-ux .timeline-item{
  display: flex;
  gap: 14px;
}
.page-karir-ui-ux .timeline-indicator{
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30px;
}
.page-karir-ui-ux .timeline-indicator .circle{
  width: 30px;
  height: 30px;
  background-color: #e8edf3;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}
.page-karir-ui-ux .timeline-indicator .line{
  width: 2px;
  background-color: #e5e9f0;
  flex-grow: 1;
  margin: 4px 0;
}
.page-karir-ui-ux .timeline-content{
  padding-top: 4px;
  padding-bottom: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-karir-ui-ux .timeline-item:last-child .timeline-content{
  padding-bottom: 0;
}
.page-karir-ui-ux .timeline-content h3{
  font-size: 13px;
  color: #0f172a;
  font-weight: 700;
}
.page-karir-ui-ux .timeline-content p{
  font-size: 12px;
  color: #64748b;
  line-height: 18px;
}

/* CSS for section section:ApplyAction */
.page-karir-ui-ux #section-apply-action{
  padding: 16px 20px;
}
.page-karir-ui-ux .apply-card{
  background-color: #ffffff;
  border-radius: 18px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-ui-ux .actions{
  display: flex;
  gap: 10px;
}
.page-karir-ui-ux .btn-primary{
  flex-grow: 1;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(90deg, #445066 0%, #232d41 100%);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  border: none;
  cursor: pointer;
}
.page-karir-ui-ux .btn-icon{
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: #eef2f7;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}
.page-karir-ui-ux .email-info{
  text-align: center;
  font-size: 11px;
  line-height: 21px;
  color: #94a3b8;
  margin-top: 6px;
}

/* CSS for section section:OtherJobs */
.page-karir-ui-ux #section-other-jobs{
  padding: 32px 20px 44px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-ui-ux #section-other-jobs h2{
  font-size: 17px;
  color: #0f172a;
  font-weight: 700;
  margin-bottom: 2px;
}
.page-karir-ui-ux .job-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-ui-ux .job-card{
  background-color: #ffffff;
  border-radius: 14px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-karir-ui-ux .job-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-karir-ui-ux .job-info h3{
  font-size: 14px;
  color: #0f172a;
  font-weight: 700;
}
.page-karir-ui-ux .job-info p{
  font-size: 11px;
  color: #64748b;
}
.page-karir-ui-ux .brand-info{
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-karir-ui-ux .brand-info p{
  font-size: 12px;
  color: #64748b;
  line-height: 19px;
}
.page-karir-ui-ux .icon-wrapper{
  width: 14px;
  padding-top: 2px;
  display: flex;
  justify-content: center;
}
.page-karir-ui-ux .disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px;
}
.page-karir-ui-ux .disclaimer p{
  font-size: 11px;
  color: #1e293b;
  line-height: 17px;
  font-weight: 600;
}
/* ---- Footer ---- */
.page-karir-ui-ux .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-karir-ui-ux .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-karir-ui-ux .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-karir-ui-ux .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-karir-ui-ux .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-karir-ui-ux .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-karir-ui-ux .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-karir-ui-ux .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-karir-ui-ux .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-karir-ui-ux .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-karir-ui-ux .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-ui-ux .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-karir-ui-ux .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-karir-ui-ux .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-karir-ui-ux .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-karir-ui-ux .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-karir-ui-ux .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-karir-ui-ux .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-karir-ui-ux .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-karir-ui-ux .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-karir-ui-ux .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-karir-ui-ux .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-breadcrumb">
        <div className="breadcrumb-container">
          <a href="#">Beranda</a>
          <img src="/images/11_19794.svg" alt=">" />
          <a href="#">Karier</a>
          <img src="/images/11_19797.svg" alt=">" />
          <span>UI/UX Designer</span>
        </div>
      </section>
      <section id="section-job-header">
        <h1>UI/UX Designer</h1>
        <div className="tags">
          <div className="tag">
            <img src="/images/11_19813.svg" alt="icon" />
            <span>Desain</span>
          </div>
          <div className="tag">
            <img src="/images/11_19818.svg" alt="icon" />
            <span>Jakarta · Hybrid</span>
          </div>
          <div className="tag">
            <img src="/images/11_19823.svg" alt="icon" />
            <span>Penuh waktu</span>
          </div>
        </div>
        <p className="posted-info">Diposting {dailyPostedAgo(2)} · {dailyApplicants(18)} pelamar</p>
      </section>
      <section id="section-summary-grid">
        <div className="grid-container">
          <div className="grid-item border-right border-bottom">
            <span className="label">Pengalaman</span>
            <span className="value">Min. 2 tahun</span>
          </div>
          <div className="grid-item border-bottom">
            <span className="label">Gaji</span>
            <span className="value">Kompetitif</span>
          </div>
          <div className="grid-item border-right">
            <span className="label">Pendidikan</span>
            <span className="value">Min. D3/S1</span>
          </div>
          <div className="grid-item">
            <span className="label">Batas lamaran</span>
            <span className="value">31 Jan 2027</span>
          </div>
        </div>
      </section>
      <section id="section-about-role">
        <h2>Tentang peran ini</h2>
        <p>Sebagai UI/UX Designer, kamu akan membantu membuat pengalaman belajar trading terasa mudah, jelas, dan menyenangkan untuk pemula.</p>
      </section>
      <section id="section-responsibilities">
        <h2>Tanggung jawab</h2>
        <ul className="bullet-list">
          <li>
            <div className="bullet-icon"><div className="square"></div></div>
            <p>Merancang alur dan tampilan aplikasi untuk web dan mobile.</p>
          </li>
          <li>
            <div className="bullet-icon"><div className="square"></div></div>
            <p>Membuat wireframe, prototipe, dan desain akhir yang siap dikembangkan.</p>
          </li>
          <li>
            <div className="bullet-icon"><div className="square"></div></div>
            <p>Melakukan riset dan uji coba bersama pengguna untuk memperbaiki pengalaman belajar.</p>
          </li>
          <li>
            <div className="bullet-icon"><div className="square"></div></div>
            <p>Menjaga konsistensi design system bersama tim produk dan engineer.</p>
          </li>
        </ul>
      </section>
      <section id="section-qualifications">
        <h2>Kualifikasi</h2>
        <ul className="check-list">
          <li>
            <div className="check-icon">
              <img src="/images/11_19881.svg" alt="check" />
            </div>
            <p>Pengalaman minimal 2 tahun sebagai UI/UX Designer.</p>
          </li>
          <li>
            <div className="check-icon">
              <img src="/images/11_19886.svg" alt="check" />
            </div>
            <p>Mahir menggunakan Figma dan terbiasa membuat prototipe.</p>
          </li>
          <li>
            <div className="check-icon">
              <img src="/images/11_19891.svg" alt="check" />
            </div>
            <p>Punya portofolio aplikasi mobile atau web.</p>
          </li>
          <li>
            <div className="check-icon">
              <img src="/images/11_19896.svg" alt="check" />
            </div>
            <p>Mampu menjelaskan alasan di balik keputusan desain.</p>
          </li>
        </ul>
      </section>
      <section id="section-bonus-points">
        <h2>Nilai tambah</h2>
        <ul className="bullet-list">
          <li>
            <div className="bullet-icon"><div className="square"></div></div>
            <p>Pernah mendesain produk fintech atau edukasi.</p>
          </li>
          <li>
            <div className="bullet-icon"><div className="square"></div></div>
            <p>Memahami dasar animasi dan micro-interaction.</p>
          </li>
        </ul>
      </section>
      <section id="section-benefits">
        <h2>Yang kamu dapatkan</h2>
        <div className="benefit-tags">
          <div className="b-tag">
            <img src="/images/11_19916.svg" alt="check" />
            <span>Kerja hybrid</span>
          </div>
          <div className="b-tag">
            <img src="/images/11_19920.svg" alt="check" />
            <span>Asuransi kesehatan</span>
          </div>
          <div className="b-tag">
            <img src="/images/11_19924.svg" alt="check" />
            <span>Anggaran belajar</span>
          </div>
          <div className="b-tag">
            <img src="/images/11_19928.svg" alt="check" />
            <span>Laptop kerja</span>
          </div>
          <div className="b-tag">
            <img src="/images/11_19932.svg" alt="check" />
            <span>Cuti 14 hari</span>
          </div>
        </div>
      </section>
      <section id="section-recruitment-process">
        <h2>Proses rekrutmen</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-indicator">
              <div className="circle">1</div>
              <div className="line"></div>
            </div>
            <div className="timeline-content">
              <h3>Kirim lamaran</h3>
              <p>CV dan portofolio akan kami tinjau dalam 7 hari kerja.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-indicator">
              <div className="circle">2</div>
              <div className="line"></div>
            </div>
            <div className="timeline-content">
              <h3>Wawancara awal</h3>
              <p>Ngobrol santai dengan tim HR selama 30 menit.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-indicator">
              <div className="circle">3</div>
              <div className="line"></div>
            </div>
            <div className="timeline-content">
              <h3>Studi kasus</h3>
              <p>Mengerjakan tugas desain singkat sesuai peran.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-indicator">
              <div className="circle">4</div>
            </div>
            <div className="timeline-content">
              <h3>Wawancara akhir</h3>
              <p>Presentasi studi kasus bersama tim produk.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-apply-action">
        <div className="apply-card">
          <div className="actions">
            <button className="btn-primary">Lamar Sekarang</button>
            <button className="btn-icon">
              <img src="/images/11_19986.svg" alt="save" />
            </button>
            <button className="btn-icon">
              <img src="/images/11_19989.svg" alt="share" />
            </button>
          </div>
          <p className="email-info">Lamaran dikirim lewat email ke cs@sentrakomoditas.com</p>
        </div>
      </section>
      <section id="section-other-jobs">
        <h2>Lowongan lainnya</h2>
        <div className="job-list">
          <a href="#" className="job-card">
            <div className="job-info">
              <h3>Frontend Engineer</h3>
              <p>Teknologi · Jakarta · Hybrid · Penuh waktu</p>
            </div>
            <img src="/images/11_20002.svg" alt=">" />
          </a>
          <a href="#" className="job-card">
            <div className="job-info">
              <h3>Penulis Materi Edukasi</h3>
              <p>Konten · Remote · Kontrak</p>
            </div>
            <img src="/images/11_20010.svg" alt=">" />
          </a>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_3278.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3285.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3290.svg" alt="Email" />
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
