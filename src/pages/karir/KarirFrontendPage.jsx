import { dailyApplicants, dailyPostedAgo } from '../../lib/jobStats.js';

export default function KarirFrontendPage() {
  return (
    <div className="page page-karir-frontend">
      <style>{`
/* ---- global (scoped under .page-karir-frontend) ---- */
.page-karir-frontend{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  background-color: #f5f7fa;
  color: #334155;
  -webkit-font-smoothing: antialiased;
  max-width: 414px;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
  min-height: 100vh;
}

.page-karir-frontend h1, .page-karir-frontend h2, .page-karir-frontend h3, .page-karir-frontend h4, .page-karir-frontend p, .page-karir-frontend ul, .page-karir-frontend li{
  margin: 0;
  padding: 0;
}

.page-karir-frontend ul{
  list-style: none;
}

.page-karir-frontend a{
  text-decoration: none;
  color: inherit;
}

.page-karir-frontend button{
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
}

.page-karir-frontend .text-sm{ font-size: 12px; }
.page-karir-frontend .text-base{ font-size: 14px; }
.page-karir-frontend .text-lg{ font-size: 16px; }
.page-karir-frontend .text-xl{ font-size: 20px; }
.page-karir-frontend .font-bold{ font-weight: 700; }
.page-karir-frontend .font-normal{ font-weight: 400; }

.page-karir-frontend .text-slate-400{ color: #94a3b8;
  font-weight: 400;
  font-size: 12px;
}
.page-karir-frontend .text-slate-500{ color: #64748b;
  font-size: 12px;
  line-height: 18px;
  font-weight: 400;
}
.page-karir-frontend .text-slate-700{ color: #334155;
  font-size: 13px;
  line-height: 20px;
}
.page-karir-frontend .text-slate-800{ color: #1e293b;
  font-weight: 400;
}
.page-karir-frontend .text-slate-900{ color: #0f172a;
  font-size: 14px;
}
.page-karir-frontend .text-blue-600{ color: #2563eb; }
.page-karir-frontend .text-white{ color: #ffffff; }

.page-karir-frontend .section-padding{
  padding: 24px 20px;
}
.page-karir-frontend .section-title{
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12px;
}
.page-karir-frontend .line-height-relaxed{
  line-height: 21px;
  font-weight: 400;
  font-size: 13px;
  color: #64748b;
}
/* ---- sections (scoped under .page-karir-frontend) ---- */

/* CSS for section section:Breadcrumb */
.page-karir-frontend .breadcrumb-section{
  padding: 16px 20px 0;
}
.page-karir-frontend .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
}

/* CSS for section section:Hero */
.page-karir-frontend .hero-section{
  padding: 16px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-frontend .hero-title{
  font-size: 24px;
  line-height: 32px;
}
.page-karir-frontend .hero-tags{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.page-karir-frontend .hero-tag{
  background-color: #ffffff;
  border-radius: 9px;
  padding: 0 12px;
  height: 30px;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* CSS for section section:Summary */
.page-karir-frontend .summary-section{
  padding: 0 20px;
}
.page-karir-frontend .summary-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background-color: #e5e9f0;
  border: 1px solid #e5e9f0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
}
.page-karir-frontend .summary-item{
  background-color: #ffffff;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* CSS for section section:About */
.page-karir-frontend .about-section{
  padding-top: 28px;
}

/* CSS for section section:Responsibilities */
.page-karir-frontend .list-section{
  padding-top: 16px;
}
.page-karir-frontend .bullet-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-frontend .bullet-list li{
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.page-karir-frontend .bullet-icon-container{
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.page-karir-frontend .bullet-icon{
  width: 6px;
  height: 6px;
  background-color: #2563eb;
  border-radius: 3px;
}

/* CSS for section section:Qualifications */
.page-karir-frontend .check-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-frontend .check-list li{
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.page-karir-frontend .check-icon-container{
  width: 20px;
  height: 20px;
  background-color: rgba(37, 99, 235, 0.12);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* CSS for section section:Benefits */
.page-karir-frontend .benefits-section{
  padding-top: 16px;
}
.page-karir-frontend .benefits-tags{
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.page-karir-frontend .benefit-tag{
  background-color: #ffffff;
  border-radius: 99px;
  height: 34px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* CSS for section section:Process */
.page-karir-frontend .process-section{
  padding-top: 16px;
  padding-bottom: 32px;
}
.page-karir-frontend .timeline{
  display: flex;
  flex-direction: column;
}
.page-karir-frontend .timeline-item{
  display: flex;
  gap: 14px;
}
.page-karir-frontend .timeline-left{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-karir-frontend .timeline-circle{
  width: 30px;
  height: 30px;
  background-color: #e8edf3;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2563eb;
  font-weight: 700;
  font-size: 12px;
  flex-shrink: 0;
}
.page-karir-frontend .timeline-line{
  width: 2px;
  background-color: #e5e9f0;
  flex-grow: 1;
  margin: 4px 0;
  min-height: 20px;
}
.page-karir-frontend .timeline-content{
  padding-top: 4px;
  padding-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-karir-frontend .timeline-content.last-content{
  padding-bottom: 0;
}

/* CSS for section section:Apply */
.page-karir-frontend .apply-section{
  padding: 0 20px 32px;
}
.page-karir-frontend .apply-card{
  background-color: #ffffff;
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-frontend .apply-actions{
  display: flex;
  gap: 10px;
}
.page-karir-frontend .btn-primary{
  flex-grow: 1;
  height: 48px;
  background: linear-gradient(90deg, #445066 0%, #232d41 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 14px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-karir-frontend .btn-icon{
  width: 48px;
  height: 48px;
  background-color: #eef2f7;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.page-karir-frontend .apply-note{
  text-align: center;
  font-size: 11px;
  font-weight: 400;
  line-height: 21px;
}

/* CSS for section section:OtherJobs */
.page-karir-frontend .other-jobs-section{
  padding-top: 0;
  padding-bottom: 44px;
}
.page-karir-frontend .job-cards{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir-frontend .job-card{
  background-color: #ffffff;
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
}
.page-karir-frontend .job-card-content{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-karir-frontend .text-center{
  text-align: center;
  font-size: 11px;
}
/* ---- Footer ---- */
.page-karir-frontend .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-karir-frontend .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-karir-frontend .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-karir-frontend .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-karir-frontend .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-karir-frontend .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-karir-frontend .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-karir-frontend .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-karir-frontend .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-karir-frontend .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-karir-frontend .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir-frontend .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-karir-frontend .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-karir-frontend .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-karir-frontend .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-karir-frontend .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-karir-frontend .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-karir-frontend .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-karir-frontend .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-karir-frontend .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-karir-frontend .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-karir-frontend .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
/* ---- Figma-exact typography overrides ---- */
.page-karir-frontend .breadcrumb a.text-slate-400{
  font-size: 12px;
  font-weight: 400;
  line-height: 16.34px;
  color: #94a3b8;
}
.page-karir-frontend .breadcrumb span.text-slate-400{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
  color: #94a3b8;
}
.page-karir-frontend .summary-label{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  color: #94a3b8;
}
.page-karir-frontend .summary-value{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.71px;
  color: #0f172a;
}
.page-karir-frontend .benefit-tag .text-slate-800{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.34px;
  color: #1e293b;
}
.page-karir-frontend .timeline-content h3{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.71px;
  color: #0f172a;
}
.page-karir-frontend .job-card p{
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  color: #64748b;
}
      `}</style>
      <section id="breadcrumb" className="breadcrumb-section">
        <div className="breadcrumb">
          <a href="#" className="text-slate-400 text-sm">Beranda</a>
          <img src="/images/11_19458.svg" alt=">" />
          <a href="#" className="text-slate-400 text-sm">Karier</a>
          <img src="/images/11_19461.svg" alt=">" />
          <span className="text-slate-400 text-sm">Frontend Engineer</span>
        </div>
      </section>
      <section id="hero" className="hero-section">
        <h1 className="hero-title text-slate-900 font-bold">Frontend Engineer</h1>
        <div className="hero-tags">
          <div className="hero-tag">
            <img src="/images/11_19475.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Teknologi</span>
          </div>
          <div className="hero-tag">
            <img src="/images/11_19480.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Jakarta · Hybrid</span>
          </div>
          <div className="hero-tag">
            <img src="/images/11_19485.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Penuh waktu</span>
          </div>
        </div>
        <p className="hero-meta text-slate-400 text-sm">Diposting {dailyPostedAgo(5)} · {dailyApplicants(27)} pelamar</p>
      </section>
      <section id="summary" className="summary-section">
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label text-slate-400 text-sm">Pengalaman</span>
            <span className="summary-value text-slate-900 font-bold text-base">Min. 3 tahun</span>
          </div>
          <div className="summary-item">
            <span className="summary-label text-slate-400 text-sm">Gaji</span>
            <span className="summary-value text-slate-900 font-bold text-base">Kompetitif</span>
          </div>
          <div className="summary-item">
            <span className="summary-label text-slate-400 text-sm">Pendidikan</span>
            <span className="summary-value text-slate-900 font-bold text-base">Min. S1</span>
          </div>
          <div className="summary-item">
            <span className="summary-label text-slate-400 text-sm">Batas lamaran</span>
            <span className="summary-value text-slate-900 font-bold text-base">29 Jan 2027</span>
          </div>
        </div>
      </section>
      <section id="about" className="about-section section-padding">
        <h2 className="section-title">Tentang peran ini</h2>
        <p className="text-slate-500 text-base line-height-relaxed">
          Sebagai Frontend Engineer, kamu akan membangun tampilan aplikasi yang cepat dan stabil, termasuk grafik harga dan akun demo yang dipakai ribuan pengguna.
        </p>
      </section>
      <section id="responsibilities" className="list-section section-padding">
        <h2 className="section-title">Tanggung jawab</h2>
        <ul className="bullet-list">
          <li>
            <div className="bullet-icon-container"><div className="bullet-icon"></div></div>
            <span className="text-slate-700 text-base">Membangun fitur aplikasi web dan mobile web sesuai desain.</span>
          </li>
          <li>
            <div className="bullet-icon-container"><div className="bullet-icon"></div></div>
            <span className="text-slate-700 text-base">Mengembangkan komponen grafik harga dan tampilan akun demo.</span>
          </li>
          <li>
            <div className="bullet-icon-container"><div className="bullet-icon"></div></div>
            <span className="text-slate-700 text-base">Menjaga performa dan kualitas kode lewat review dan pengujian.</span>
          </li>
          <li>
            <div className="bullet-icon-container"><div className="bullet-icon"></div></div>
            <span className="text-slate-700 text-base">Bekerja sama dengan desainer dan backend engineer dalam satu tim produk.</span>
          </li>
        </ul>
      </section>
      <section id="qualifications" className="list-section section-padding">
        <h2 className="section-title">Kualifikasi</h2>
        <ul className="check-list">
          <li>
            <div className="check-icon-container">
              <img src="/images/11_19543.svg" alt="check" />
            </div>
            <span className="text-slate-700 text-base">Pengalaman minimal 3 tahun sebagai Frontend Engineer.</span>
          </li>
          <li>
            <div className="check-icon-container">
              <img src="/images/11_19548.svg" alt="check" />
            </div>
            <span className="text-slate-700 text-base">Menguasai React atau framework sejenis, serta TypeScript.</span>
          </li>
          <li>
            <div className="check-icon-container">
              <img src="/images/11_19553.svg" alt="check" />
            </div>
            <span className="text-slate-700 text-base">Terbiasa menulis kode yang rapi dan mudah dirawat.</span>
          </li>
          <li>
            <div className="check-icon-container">
              <img src="/images/11_19558.svg" alt="check" />
            </div>
            <span className="text-slate-700 text-base">Memahami dasar aksesibilitas dan performa web.</span>
          </li>
        </ul>
      </section>
      <section id="nice-to-have" className="list-section section-padding">
        <h2 className="section-title">Nilai tambah</h2>
        <ul className="bullet-list">
          <li>
            <div className="bullet-icon-container"><div className="bullet-icon"></div></div>
            <span className="text-slate-700 text-base">Pernah membuat grafik atau visualisasi data interaktif.</span>
          </li>
          <li>
            <div className="bullet-icon-container"><div className="bullet-icon"></div></div>
            <span className="text-slate-700 text-base">Pernah bekerja di produk fintech atau edukasi.</span>
          </li>
        </ul>
      </section>
      <section id="benefits" className="benefits-section section-padding">
        <h2 className="section-title">Yang kamu dapatkan</h2>
        <div className="benefits-tags">
          <div className="benefit-tag">
            <img src="/images/11_19578.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Kerja hybrid</span>
          </div>
          <div className="benefit-tag">
            <img src="/images/11_19582.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Asuransi kesehatan</span>
          </div>
          <div className="benefit-tag">
            <img src="/images/11_19586.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Anggaran belajar</span>
          </div>
          <div className="benefit-tag">
            <img src="/images/11_19590.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Laptop kerja</span>
          </div>
          <div className="benefit-tag">
            <img src="/images/11_19594.svg" alt="icon" />
            <span className="text-slate-800 text-sm">Cuti 14 hari</span>
          </div>
        </div>
      </section>
      <section id="process" className="process-section section-padding">
        <h2 className="section-title">Proses rekrutmen</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-left">
              <div className="timeline-circle">1</div>
              <div className="timeline-line"></div>
            </div>
            <div className="timeline-content">
              <h3 className="text-slate-900 font-bold text-base">Kirim lamaran</h3>
              <p className="text-slate-500 text-sm">CV dan profil GitHub akan kami tinjau dalam 7 hari kerja.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-left">
              <div className="timeline-circle">2</div>
              <div className="timeline-line"></div>
            </div>
            <div className="timeline-content">
              <h3 className="text-slate-900 font-bold text-base">Wawancara awal</h3>
              <p className="text-slate-500 text-sm">Ngobrol santai dengan tim HR selama 30 menit.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-left">
              <div className="timeline-circle">3</div>
              <div className="timeline-line"></div>
            </div>
            <div className="timeline-content">
              <h3 className="text-slate-900 font-bold text-base">Tes teknis</h3>
              <p className="text-slate-500 text-sm">Mengerjakan tugas coding singkat di rumah.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-left">
              <div className="timeline-circle">4</div>
            </div>
            <div className="timeline-content last-content">
              <h3 className="text-slate-900 font-bold text-base">Wawancara akhir</h3>
              <p className="text-slate-500 text-sm">Diskusi teknis bersama tim engineering.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="apply" className="apply-section">
        <div className="apply-card">
          <div className="apply-actions">
            <button className="btn-primary">Lamar Sekarang</button>
            <button className="btn-icon"><img src="/images/11_19648.svg" alt="save" /></button>
            <button className="btn-icon"><img src="/images/11_19651.svg" alt="share" /></button>
          </div>
          <p className="apply-note text-slate-400 text-sm">Lamaran dikirim lewat email ke cs@sentrakomoditas.com</p>
        </div>
      </section>
      <section id="other-jobs" className="other-jobs-section section-padding">
        <h2 className="section-title">Lowongan lainnya</h2>
        <div className="job-cards">
          <a href="#" className="job-card">
            <div className="job-card-content">
              <h3 className="text-slate-900 font-bold text-base">Penulis Materi Edukasi</h3>
              <p className="text-slate-500 text-sm">Konten · Remote · Kontrak</p>
            </div>
            <img src="/images/11_19664.svg" alt="arrow right" />
          </a>
          <a href="#" className="job-card">
            <div className="job-card-content">
              <h3 className="text-slate-900 font-bold text-base">Community Specialist</h3>
              <p className="text-slate-500 text-sm">Komunitas · Jakarta · Penuh waktu</p>
            </div>
            <img src="/images/11_19672.svg" alt="arrow right" />
          </a>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_3100.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3107.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_3112.svg" alt="Email" />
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
