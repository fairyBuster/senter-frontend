import { useState } from 'react';
import { dailyPostedAgo } from '../../lib/jobStats.js';

const JOB_FILTERS = ['Semua', 'Desain', 'Teknologi', 'Konten'];
const JOB_CATEGORIES = ['Desain', 'Teknologi', 'Konten', 'Komunitas'];

export default function KarirPage() {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const matchesFilter = (category) => activeFilter === 'Semua' || activeFilter === category;
  const visibleJobs = JOB_CATEGORIES.filter(matchesFilter).length;

  return (
    <div className="page page-karir">
      <style>{`
/* ---- global (scoped under .page-karir) ---- */
.page-karir *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}
.page-karir{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.page-karir section{
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
  font-family: 'Noto Sans', sans-serif;
}
.page-karir a{
  text-decoration: none;
  color: inherit;
}

/* ---- Hero ---- */
.page-karir .hero-section{
  display: flex;
  flex-direction: column;
}
.page-karir .breadcrumb{
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 16px 20px 0;
}
.page-karir .breadcrumb a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 16.3px;
  color: #94a3b8;
}
.page-karir .breadcrumb img{
  display: block;
  width: 12px;
  height: 12px;
}
.page-karir .breadcrumb span{
  display: block;
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #94a3b8;
}
.page-karir .hero-content{
  padding: 12px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-karir .hero-title-group{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-karir .hero-kicker{
  color: #94a3b8;
  font-size: 12px;
  font-weight: 700;
  line-height: 16.3px;
  letter-spacing: 0.6px;
}
.page-karir .hero-title{
  font-size: 26px;
  font-weight: 700;
  line-height: 34px;
  color: #0f172a;
}
.page-karir .hero-subtitle{
  color: #64748b;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  margin-top: 2px;
}
.page-karir .hero-banner{
  display: block;
  width: 100%;
  height: auto;
}

/* ---- Features ---- */
.page-karir .features-section{
  padding: 36px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-karir .section-title{
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
  color: #0f172a;
}
.page-karir .features-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.page-karir .feature-card{
  background-color: #ffffff;
  border-radius: 16px;
  padding: 14px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-karir .feature-icon-wrapper{
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background-color: rgba(37, 99, 235, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-karir .feature-icon-wrapper img{
  display: block;
  width: 18px;
  height: 18px;
}
.page-karir .feature-title{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-top: 8px;
}
.page-karir .feature-desc{
  font-size: 11px;
  font-weight: 400;
  line-height: 16px;
  color: #64748b;
}

/* ---- Jobs ---- */
.page-karir .jobs-section{
  padding: 36px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-karir .jobs-header{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-karir .jobs-subtitle{
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: #64748b;
}
.page-karir .jobs-filters{
  display: flex;
  flex-direction: row;
  gap: 8px;
  overflow-x: auto;
  padding: 10px 0 0;
  scrollbar-width: none;
}
.page-karir .jobs-filters::-webkit-scrollbar{
  display: none;
}
.page-karir .filter-pill{
  display: flex;
  align-items: center;
  height: 34px;
  padding: 0 14px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  white-space: nowrap;
  cursor: pointer;
  background-color: #ffffff;
  color: #64748b;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
}
.page-karir .filter-pill.active{
  background: linear-gradient(180deg, #47546a 0%, #232d41 100%);
  color: #ffffff;
}
.page-karir .filter-pill:focus,
.page-karir .filter-pill:active{
  outline: none;
}
.page-karir .jobs-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 8px;
}
.page-karir .job-card{
  background-color: #ffffff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.page-karir .job-card-header{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-karir .job-title{
  font-size: 15px;
  font-weight: 700;
  line-height: 22px;
  color: #0f172a;
}
.page-karir .job-card-header .job-title:only-child{
  flex: 1;
}
.page-karir .job-badge{
  display: flex;
  align-items: center;
  height: 22px;
  background-color: rgba(37, 99, 235, 0.12);
  color: #2563eb;
  font-size: 10px;
  font-weight: 700;
  line-height: 13.6px;
  letter-spacing: 0;
  padding: 0 8px;
  border-radius: 6px;
}
.page-karir .job-meta-list{
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 14px;
  padding-bottom: 4px;
}
.page-karir .job-meta-item{
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #64748b;
}
.page-karir .job-meta-item img{
  display: block;
  width: 12px;
  height: 12px;
}
.page-karir .job-card-footer{
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #e5e9f0;
  padding-top: 12px;
}
.page-karir .job-posted{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
}
.page-karir .job-link{
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #2563eb;
}
.page-karir .job-link img{
  display: block;
  width: 16px;
  height: 16px;
}

/* ---- CTA ---- */
.page-karir .cta-section{
  padding: 0 20px;
}
.page-karir .cta-card{
  background-color: #ffffff;
  border-radius: 16px;
  padding: 20px 18px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 7px;
}
.page-karir .cta-title{
  font-size: 14px;
  font-weight: 700;
  line-height: 19.1px;
  color: #0f172a;
}
.page-karir .cta-desc{
  width: 336px;
  padding-bottom: 7px;
  display: flex;
  justify-content: center;
}
.page-karir .cta-desc p{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
  text-align: center;
}
.page-karir .cta-button{
  background: linear-gradient(90deg, #49566c 0%, #222c40 100%);
  color: #f8faff;
  font-size: 14px;
  font-weight: 700;
  line-height: 19.1px;
  width: 100%;
  height: 48px;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* ---- Footer ---- */
.page-karir .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1091px;
}
.page-karir .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-karir .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-karir .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-karir .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-karir .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-karir .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-karir .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-karir .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-karir .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
}
.page-karir .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-karir .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-karir .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-karir .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-karir .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-karir .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-karir .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-karir .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-karir .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-karir .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-karir .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-karir .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-hero" className="hero-section">
        <div className="breadcrumb">
          <a href="#">Beranda</a>
          <img src="/images/11_20132.svg" alt=">" />
          <span>Karier</span>
        </div>
        <div className="hero-content">
          <div className="hero-title-group">
            <span className="hero-kicker">Karier</span>
            <h1 className="hero-title">Tumbuh bersama Sentra</h1>
          </div>
          <p className="hero-subtitle">Bantu lebih banyak orang memahami pasar<br />komoditi dengan cara yang aman dan<br />menyenangkan.</p>
        </div>
        <img src="/images/8a5008e21c874caabe0cc481be26b96d4fe6c98e.png" alt="Hero Banner" className="hero-banner" />
      </section>
      <section id="section-features" className="features-section">
        <h2 className="section-title">Kenapa bekerja di Sentra</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <img src="/images/11_20158.svg" alt="Kerja hybrid" />
            </div>
            <h3 className="feature-title">Kerja hybrid</h3>
            <p className="feature-desc">Atur jadwal kerja dari<br />kantor atau rumah.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <img src="/images/11_20166.svg" alt="Asuransi kesehatan" />
            </div>
            <h3 className="feature-title"><span>Asuransi</span><br /><span>kesehatan</span></h3>
            <p className="feature-desc">Perlindungan untuk<br />kamu dan keluarga.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <img src="/images/11_20175.svg" alt="Anggaran belajar" />
            </div>
            <h3 className="feature-title">Anggaran belajar</h3>
            <p className="feature-desc">Dana pelatihan dan<br />sertifikasi tiap tahun.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <img src="/images/11_20183.svg" alt="Tim yang suportif" />
            </div>
            <h3 className="feature-title">Tim yang suportif</h3>
            <p className="feature-desc">Budaya kerja terbuka<br />dan saling membantu.</p>
          </div>
        </div>
      </section>
      <section id="section-jobs" className="jobs-section">
        <div className="jobs-header">
          <h2 className="section-title">Lowongan tersedia</h2>
          <p className="jobs-subtitle">{visibleJobs} posisi sedang dibuka</p>
        </div>
        <div className="jobs-filters">
          {JOB_FILTERS.map((filter) => (
            <div
              key={filter}
              className={`filter-pill${activeFilter === filter ? ' active' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveFilter(filter);
                }
              }}
            >
              <span>{filter}</span>
            </div>
          ))}
        </div>

        <div className="jobs-list">
          {matchesFilter('Desain') && (
          <div className="job-card">
            <div className="job-card-header">
              <h3 className="job-title">UI/UX Designer</h3>
              <span className="job-badge"><span>BARU</span></span>
            </div>
            <div className="job-meta-list">
              <div className="job-meta-item">
                <img src="/images/11_20212.svg" alt="Kategori" />
                <span>Desain</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20217.svg" alt="Lokasi" />
                <span>Jakarta · Hybrid</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20222.svg" alt="Tipe" />
                <span>Penuh waktu</span>
              </div>
            </div>
            <div className="job-card-footer">
              <span className="job-posted">Diposting {dailyPostedAgo(2)}</span>
              <a href="#" className="job-link">
                <span>Lihat detail</span>
                <img src="/images/11_20231.svg" alt=">" />
              </a>
            </div>
          </div>
          )}

          {matchesFilter('Teknologi') && (
          <div className="job-card">
            <div className="job-card-header">
              <h3 className="job-title">Frontend Engineer</h3>
            </div>
            <div className="job-meta-list">
              <div className="job-meta-item">
                <img src="/images/11_20238.svg" alt="Kategori" />
                <span>Teknologi</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20243.svg" alt="Lokasi" />
                <span>Jakarta · Hybrid</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20248.svg" alt="Tipe" />
                <span>Penuh waktu</span>
              </div>
            </div>
            <div className="job-card-footer">
              <span className="job-posted">Diposting {dailyPostedAgo(5)}</span>
              <a href="#" className="job-link">
                <span>Lihat detail</span>
                <img src="/images/11_20257.svg" alt=">" />
              </a>
            </div>
          </div>
          )}

          {matchesFilter('Konten') && (
          <div className="job-card">
            <div className="job-card-header">
              <h3 className="job-title">Penulis Materi Edukasi</h3>
            </div>
            <div className="job-meta-list">
              <div className="job-meta-item">
                <img src="/images/11_20264.svg" alt="Kategori" />
                <span>Konten</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20269.svg" alt="Lokasi" />
                <span>Remote</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20274.svg" alt="Tipe" />
                <span>Kontrak</span>
              </div>
            </div>
            <div className="job-card-footer">
              <span className="job-posted">Diposting {dailyPostedAgo(7)}</span>
              <a href="#" className="job-link">
                <span>Lihat detail</span>
                <img src="/images/11_20283.svg" alt=">" />
              </a>
            </div>
          </div>
          )}

          {matchesFilter('Komunitas') && (
          <div className="job-card">
            <div className="job-card-header">
              <h3 className="job-title">Community Specialist</h3>
            </div>
            <div className="job-meta-list">
              <div className="job-meta-item">
                <img src="/images/11_20290.svg" alt="Kategori" />
                <span>Komunitas</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20295.svg" alt="Lokasi" />
                <span>Jakarta</span>
              </div>
              <div className="job-meta-item">
                <img src="/images/11_20300.svg" alt="Tipe" />
                <span>Penuh waktu</span>
              </div>
            </div>
            <div className="job-card-footer">
              <span className="job-posted">Diposting {dailyPostedAgo(14)}</span>
              <a href="#" className="job-link">
                <span>Lihat detail</span>
                <img src="/images/11_20309.svg" alt=">" />
              </a>
            </div>
          </div>
          )}
        </div>
      </section>
      <section id="section-cta" className="cta-section">
        <div className="cta-card">
          <h2 className="cta-title">Belum ada posisi yang cocok?</h2>
          <div className="cta-desc">
            <p>Kirim CV kamu, kami akan menghubungi saat ada<br />posisi yang sesuai.</p>
          </div>
          <a href="#" className="cta-button"><span>Kirim CV</span></a>
        </div>
      </section>
      <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/115_2922.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_2929.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/115_2934.svg" alt="Email" />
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
