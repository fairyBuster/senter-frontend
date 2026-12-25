import { useEffect, useRef, useState } from 'react';
import HeroAnimasi from '../../components/paket/HeroAnimasi.jsx';
import BannerKoin from '../../components/paket/BannerKoin.jsx';

// Reveal a section when it scrolls into view and drive its scroll-linked parallax.
function useScrollReveal() {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll-linked depth: children drift at staggered speeds while scrolling.
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce.matches) {
        section.style.removeProperty('--lp-scroll');
        return;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const delta = (vh / 2 - (rect.top + rect.height / 2)) / (vh * 0.55);
      const p = Math.max(-1, Math.min(1, delta));
      section.style.setProperty('--lp-scroll', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onReduceChange = () => {
      if (reduce.matches) update();
      else onScroll();
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reduce.addEventListener?.('change', onReduceChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reduce.removeEventListener?.('change', onReduceChange);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return [ref, revealed];
}

export default function TentangKamiProfilPage() {
  const [heroRef, heroRevealed] = useScrollReveal();
  const [featuresRef, featuresRevealed] = useScrollReveal();
  const [vmRef, vmRevealed] = useScrollReveal();
  const [companyRef, companyRevealed] = useScrollReveal();
  const [regRef, regRevealed] = useScrollReveal();

  return (
    <div className="page page-tentang-kami-profil">
      <style>{`
/* ---- global (scoped under .page-tentang-kami-profil) ---- */
.page-tentang-kami-profil{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-tentang-kami-profil .app-container{
  max-width: 412px;
  width: 100%;
  background-color: #ffffff;
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

.page-tentang-kami-profil h1, .page-tentang-kami-profil h2, .page-tentang-kami-profil h3, .page-tentang-kami-profil p{
  margin: 0;
}

.page-tentang-kami-profil *{
  box-sizing: border-box;
}

/* Utility classes for text colors */
.page-tentang-kami-profil .text-dark{ color: #0f172a; }
.page-tentang-kami-profil .text-gray{ color: #64748b; }
.page-tentang-kami-profil .text-blue{ color: #2563eb; }
.page-tentang-kami-profil .text-darker{ color: #1e293b; }
/* ---- sections (scoped under .page-tentang-kami-profil) ---- */

/* CSS for section section:Hero */
.page-tentang-kami-profil .hero-section{
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.page-tentang-kami-profil .back-button{
  position: absolute;
  top: 12px;
  left: 16px;
  width: 36px;
  height: 36px;
  background-color: #ffffff;
  border: none;
  border-radius: 50%;
  padding: 0;
  box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
}

.page-tentang-kami-profil .back-button img{
  width: 18px;
  height: 18px;
  display: block;
}

.page-tentang-kami-profil .hero-content{
  padding: 26px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-tentang-kami-profil .hero-title{
  font-size: 28px;
  font-weight: 700;
  line-height: 36px;
  letter-spacing: 0px;
}

.page-tentang-kami-profil .hero-quote-box{
  border-left: 2px solid #2563eb;
  padding-left: 16px;
  margin-top: 8px;
}

.page-tentang-kami-profil .hero-quote-text{
  font-size: 17px;
  line-height: 27px;
  font-weight: 600;
}

/* CSS for section section:Features */
.page-tentang-kami-profil .features-section{
  display: flex;
  flex-direction: column;
  padding: 36px 20px 20px;
  gap: 40px;
}

.page-tentang-kami-profil .feature-item{
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-tentang-kami-profil .feature-image{
  width: 100%;
  height: auto;
  border-radius: 8px;
  display: block;
}

.page-tentang-kami-profil .coins-image{
  width: 100%;
  height: auto;
}

.page-tentang-kami-profil .feature-text-content{
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-tentang-kami-profil .feature-title{
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}

.page-tentang-kami-profil .feature-desc{
  font-size: 13px;
  line-height: 21px;
}

/* CSS for section section:VisionMission */
.page-tentang-kami-profil .vm-section{
  padding: 20px;
}

.page-tentang-kami-profil .vm-container{
  background-color: rgba(255, 255, 255, 0);
  border: 1px solid #e5e9f0;
  border-radius: 12px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
}

.page-tentang-kami-profil .vm-block{
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-tentang-kami-profil .vm-divider{
  height: 1px;
  background-color: #e5e9f0;
  width: 100%;
}

.page-tentang-kami-profil .vm-label{
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.6px;
}

.page-tentang-kami-profil .vm-text{
  font-size: 15px;
  line-height: 23px;
  font-weight: 600;
}

/* CSS for section section:CompanyInfo */
.page-tentang-kami-profil .company-info-section{
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  padding-bottom: 40px;
}

.page-tentang-kami-profil .section-header{
  padding: 0 20px 16px;
}

.page-tentang-kami-profil .section-title{
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}

.page-tentang-kami-profil .glass-area{
  position: relative;
  padding: 0 20px 12px;
  z-index: 1;
}

/* Blurs */
.page-tentang-kami-profil .blur-circle{
  position: absolute;
  border-radius: 50%;
  z-index: -1;
}

.page-tentang-kami-profil .blur-blue-1{
  width: 220px;
  height: 220px;
  background-color: #3b82f6;
  filter: blur(68px);
  opacity: 0.55;
  top: -10px;
  left: -60px;
}

.page-tentang-kami-profil .blur-gray{
  width: 200px;
  height: 200px;
  background-color: #94a3b8;
  filter: blur(68px);
  opacity: 0.6;
  top: 200px;
  right: -60px;
}

.page-tentang-kami-profil .blur-blue-2{
  width: 220px;
  height: 220px;
  background-color: #60a5fa;
  filter: blur(68px);
  opacity: 0.5;
  top: 294px;
  left: 30px;
}

.page-tentang-kami-profil .glass-content{
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.page-tentang-kami-profil .glass-card{
  background-color: rgba(255, 255, 255, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0px 8px 24px 0px rgba(15, 23, 42, 0.06), inset 0px 1px 0px 1px rgba(255, 255, 255, 0.9);
}

.page-tentang-kami-profil .main-card{
  border-radius: 18px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
}

.page-tentang-kami-profil .company-logo{
  height: 40px;
  width: auto;
}

.page-tentang-kami-profil .company-titles{
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page-tentang-kami-profil .company-name{
  font-size: 17px;
  font-weight: 700;
}

.page-tentang-kami-profil .company-subtitle{
  font-size: 12px;
}

.page-tentang-kami-profil .info-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.page-tentang-kami-profil .small-card{
  border-radius: 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page-tentang-kami-profil .info-label{
  font-size: 11px;
  font-weight: 400;
}

.page-tentang-kami-profil .info-value{
  font-size: 14px;
  font-weight: 700;
}

.page-tentang-kami-profil .address-card{
  border-radius: 14px;
  padding: 12px 14px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  align-items: flex-start;
  background-color: rgba(219, 234, 254, 0.6); /* Slightly different bg for address */
}

.page-tentang-kami-profil .address-icon{
  flex-shrink: 0;
  padding-top: 2px;
}

.page-tentang-kami-profil .address-body{
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.page-tentang-kami-profil .address-text{
  font-size: 12.5px;
  line-height: 19px;
  font-weight: 600;
}

.page-tentang-kami-profil .address-hours{
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 10px;
  border-top: 1px solid rgba(37, 99, 235, 0.16);
}

.page-tentang-kami-profil .address-hours-label{
  font-size: 11px;
  font-weight: 400;
  color: #64748b;
}

.page-tentang-kami-profil .address-hours-time{
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 700;
  color: #0f172a;
}

.page-tentang-kami-profil .partner-logos{
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}

/* Both PNGs carry large transparent padding around the mark; object-fit:cover
   crops it so the visible logos match the Figma sizes (OJK 94px wide,
   BAPPEBTI 138.5px wide). */
.page-tentang-kami-profil .partner-logo{
  display: block;
  object-fit: cover;
  object-position: center;
}

.page-tentang-kami-profil .partner-logo.ojk{
  width: 94px;
  height: 34px;
}

.page-tentang-kami-profil .partner-logo.bappebti{
  width: 138.5px;
  height: 32px;
}

/* CSS for section section:Registration */
.page-tentang-kami-profil .registration-section{
  display: flex;
  flex-direction: column;
  padding-bottom: 40px;
}

.page-tentang-kami-profil .section-header-reg{
  padding: 0 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.page-tentang-kami-profil .section-desc{
  font-size: 13px;
  line-height: 21px;
}

.page-tentang-kami-profil .glass-area-reg{
  position: relative;
  padding: 0 20px;
  z-index: 1;
}

/* Blurs for Registration Section */
.page-tentang-kami-profil .blur-blue-3{
  width: 220px;
  height: 220px;
  background-color: #3b82f6;
  filter: blur(68px);
  opacity: 0.55;
  top: -10px;
  left: -60px;
}

.page-tentang-kami-profil .blur-gray-2{
  width: 200px;
  height: 200px;
  background-color: #94a3b8;
  filter: blur(68px);
  opacity: 0.6;
  top: 200px;
  right: -60px;
}

.page-tentang-kami-profil .blur-blue-4{
  width: 220px;
  height: 220px;
  background-color: #60a5fa;
  filter: blur(68px);
  opacity: 0.5;
  top: 281px;
  left: 30px;
}

.page-tentang-kami-profil .reg-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.page-tentang-kami-profil .reg-card{
  border-radius: 16px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.page-tentang-kami-profil .reg-info{
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
}

.page-tentang-kami-profil .reg-label{
  font-size: 11.5px;
  font-weight: 400;
}

.page-tentang-kami-profil .reg-value{
  font-size: 13px;
  font-weight: 700;
}

.page-tentang-kami-profil .badge-verified{
  background-color: #f0fdf4;
  color: #16a34a;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 6px;
  display: inline-block;
}
  
/* Scroll reveal: sections rise in with a stagger, then drift on scroll */
.page-tentang-kami-profil .scroll-reveal .section-title,
.page-tentang-kami-profil .scroll-reveal .section-desc,
.page-tentang-kami-profil .scroll-reveal .hero-anim,
.page-tentang-kami-profil .scroll-reveal .hero-content,
.page-tentang-kami-profil .scroll-reveal .feature-item,
.page-tentang-kami-profil .scroll-reveal .vm-container,
.page-tentang-kami-profil .scroll-reveal .glass-card,
.page-tentang-kami-profil .scroll-reveal .partner-logos{
  --lp-amp: 0px;
  opacity: 0;
  transform: translateY(26px);
  translate: 0 calc(var(--lp-scroll, 0) * var(--lp-amp));
  transition:
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform, translate;
}
.page-tentang-kami-profil .scroll-reveal .section-title{ --lp-amp: 4px; }
.page-tentang-kami-profil .scroll-reveal .section-desc{ --lp-amp: 6px; transition-delay: 0.1s; }
.page-tentang-kami-profil .scroll-reveal .hero-anim{ --lp-amp: 8px; }
.page-tentang-kami-profil .scroll-reveal .hero-content{ --lp-amp: 12px; transition-delay: 0.1s; }
.page-tentang-kami-profil .scroll-reveal .feature-item:nth-child(1){ --lp-amp: 8px; transition-delay: 0.1s; }
.page-tentang-kami-profil .scroll-reveal .feature-item:nth-child(2){ --lp-amp: 14px; transition-delay: 0.2s; }
.page-tentang-kami-profil .scroll-reveal .vm-container{ --lp-amp: 12px; transition-delay: 0.1s; }
.page-tentang-kami-profil .scroll-reveal .main-card{ --lp-amp: 8px; transition-delay: 0.1s; }
.page-tentang-kami-profil .scroll-reveal .small-card:nth-child(1){ --lp-amp: 8px; transition-delay: 0.15s; }
.page-tentang-kami-profil .scroll-reveal .small-card:nth-child(2){ --lp-amp: 10px; transition-delay: 0.18s; }
.page-tentang-kami-profil .scroll-reveal .small-card:nth-child(3){ --lp-amp: 12px; transition-delay: 0.21s; }
.page-tentang-kami-profil .scroll-reveal .small-card:nth-child(4){ --lp-amp: 14px; transition-delay: 0.24s; }
.page-tentang-kami-profil .scroll-reveal .address-card{ --lp-amp: 14px; transition-delay: 0.2s; }
.page-tentang-kami-profil .scroll-reveal .partner-logos{ --lp-amp: 20px; transition-delay: 0.3s; }
.page-tentang-kami-profil .scroll-reveal .reg-card:nth-child(1){ --lp-amp: 8px; transition-delay: 0.1s; }
.page-tentang-kami-profil .scroll-reveal .reg-card:nth-child(2){ --lp-amp: 10px; transition-delay: 0.15s; }
.page-tentang-kami-profil .scroll-reveal .reg-card:nth-child(3){ --lp-amp: 12px; transition-delay: 0.2s; }
.page-tentang-kami-profil .scroll-reveal .reg-card:nth-child(4){ --lp-amp: 14px; transition-delay: 0.25s; }
.page-tentang-kami-profil .scroll-reveal .reg-card:nth-child(5){ --lp-amp: 16px; transition-delay: 0.3s; }
.page-tentang-kami-profil .scroll-reveal.is-revealed .section-title,
.page-tentang-kami-profil .scroll-reveal.is-revealed .section-desc,
.page-tentang-kami-profil .scroll-reveal.is-revealed .hero-anim,
.page-tentang-kami-profil .scroll-reveal.is-revealed .hero-content,
.page-tentang-kami-profil .scroll-reveal.is-revealed .feature-item,
.page-tentang-kami-profil .scroll-reveal.is-revealed .vm-container,
.page-tentang-kami-profil .scroll-reveal.is-revealed .glass-card,
.page-tentang-kami-profil .scroll-reveal.is-revealed .partner-logos{
  opacity: 1;
  transform: translateY(0);
}
@media (prefers-reduced-motion: reduce){
  .page-tentang-kami-profil .scroll-reveal .section-title,
  .page-tentang-kami-profil .scroll-reveal .section-desc,
  .page-tentang-kami-profil .scroll-reveal .hero-anim,
  .page-tentang-kami-profil .scroll-reveal .hero-content,
  .page-tentang-kami-profil .scroll-reveal .feature-item,
  .page-tentang-kami-profil .scroll-reveal .vm-container,
  .page-tentang-kami-profil .scroll-reveal .glass-card,
  .page-tentang-kami-profil .scroll-reveal .partner-logos{
    opacity: 1;
    transform: none;
    translate: none;
    transition: none;
  }
}

/* ---- stack fix (multi-section flex-row body) ---- */
.page-tentang-kami-profil{ flex-direction: column; align-items: center; justify-content: flex-start; }
.page-tentang-kami-profil > section:not(#section-bottom-nav){ width: 100%; max-width: 412px; }
/* ---- multi-section fix (.app-container per section) ---- */
.page-tentang-kami-profil > section .app-container{ min-height: 0; }
      `}</style>
      <section id="section-hero" ref={heroRef} className={`hero-section scroll-reveal${heroRevealed ? ' is-revealed' : ''}`}>
        <button className="back-button" aria-label="Go back">
          <img src="/images/90_6425.svg" alt="" />
        </button>
        <HeroAnimasi />
  
        <div className="hero-content">
          <h1 className="hero-title text-dark">Kami ada supaya<br />belajar trading tidak<br />lagi menakutkan</h1>
    
          <div className="hero-quote-box">
            <p className="hero-quote-text text-darker">“Setiap orang berhak memahami pasar sebelum mengambil keputusan, tanpa harus mempertaruhkan uangnya.”</p>
          </div>
        </div>
      </section>
      <section id="section-features" ref={featuresRef} className={`features-section scroll-reveal${featuresRevealed ? ' is-revealed' : ''}`}>
        <div className="feature-item">
          <BannerKoin className="coins-image" />
          <div className="feature-text-content">
            <h2 className="feature-title text-dark">Platform edukasi perdagangan multi-aset</h2>
            <p className="feature-desc text-gray">Sentra membantu kamu memahami pasar saham, komoditas, dan aset digital melalui materi edukasi yang terstruktur dan mudah dipahami.</p>
          </div>
        </div>

        <div className="feature-item">
          <img src="/images/b9830381e85e9a63424a957bf5ed2ed9049bbea5.png" className="feature-image" alt="Belajar teori" />
          <div className="feature-text-content">
            <h2 className="feature-title text-dark">Belajar teori, lalu langsung praktik</h2>
            <p className="feature-desc text-gray">Terapkan pengetahuan dan uji strategi trading melalui akun demo yang Anda daftarkan nanti.</p>
          </div>
        </div>
      </section>
      <section id="section-vision-mission" ref={vmRef} className={`vm-section scroll-reveal${vmRevealed ? ' is-revealed' : ''}`}>
        <div className="vm-container">
          <div className="vm-block">
            <h3 className="vm-label text-blue">VISI</h3>
            <p className="vm-text text-dark">Menjadi platform edukasi trading multi-aset yang terpercaya, inovatif, dan mudah diakses oleh masyarakat Indonesia.</p>
          </div>
          <div className="vm-divider"></div>
          <div className="vm-block">
            <h3 className="vm-label text-blue">MISI</h3>
            <p className="vm-text text-dark">Menyediakan edukasi pasar finansial yang berkualitas, fasilitas simulasi trading, dan mendukung pengambilan keputusan perdagangan yang cerdas dan bertanggung jawab.</p>
          </div>
        </div>
      </section>
      <section id="section-company-info" ref={companyRef} className={`company-info-section scroll-reveal${companyRevealed ? ' is-revealed' : ''}`}>
        <div className="section-header">
          <h2 className="section-title text-dark">Informasi perusahaan</h2>
        </div>

        <div className="glass-area">
          {/* Background Blurs */}
          <div className="blur-circle blur-blue-1"></div>
          <div className="blur-circle blur-gray"></div>
          <div className="blur-circle blur-blue-2"></div>

          <div className="glass-content">
            {/* Main Card */}
            <div className="glass-card main-card">
              <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" className="company-logo" alt="Company Logo" />
              <div className="company-titles">
                <h3 className="company-name text-dark">PT Sentra Komoditas Indonesia</h3>
                <p className="company-subtitle text-gray">Edukasi dan pelatihan perdagangan komoditi</p>
              </div>
            </div>

            {/* Grid Cards */}
            <div className="info-grid">
              <div className="glass-card small-card">
                <span className="info-label text-gray">Berdiri</span>
                <span className="info-value text-dark">2007</span>
              </div>
              <div className="glass-card small-card">
                <span className="info-label text-gray">Direksi Utama</span>
                <span className="info-value text-dark">Bryan Sudiatmaja A.P</span>
              </div>
              <div className="glass-card small-card">
                <span className="info-label text-gray">Komisaris</span>
                <span className="info-value text-dark">Arya Dwiwasa J</span>
              </div>
              <div className="glass-card small-card">
                <span className="info-label text-gray">Kantor pusat</span>
                <span className="info-value text-dark">Jakarta Selatan</span>
              </div>
            </div>

            {/* Address Card */}
            <div className="glass-card address-card">
              <div className="address-icon">
                <img src="/images/96_312.svg" alt="Location" />
              </div>
              <div className="address-body">
                <p className="address-text text-dark">
                  Menara Sun Life Unit G<br />
                  Jl. DR. Ide Anak Agung Gde Agung Blok 6.3,<br />
                  Kawasan Mega Kuningan, Kel. Kuningan Timur,<br />
                  Kec. Setiabudi, Kota Jakarta Selatan,<br />
                  DKI Jakarta 12950
                </p>
                <div className="address-hours">
                  <span className="address-hours-label">Jam operasional</span>
                  <span className="address-hours-time">Senin–Minggu, 08.00–22.00 WIB</span>
                </div>
              </div>
            </div>

            {/* Logos */}
            <div className="partner-logos">
              <img src="/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png" alt="OJK" className="partner-logo ojk" />
              <img src="/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png" alt="BAPPEBTI" className="partner-logo bappebti" />
            </div>
          </div>
        </div>
      </section>
      <section id="section-registration" ref={regRef} className={`registration-section scroll-reveal${regRevealed ? ' is-revealed' : ''}`}>
        <div className="section-header-reg">
          <h2 className="section-title text-dark">Terdaftar dan berizin resmi</h2>
          <p className="section-desc text-gray">Sentra Komoditas beroperasi di bawah badan usaha yang terdaftar di Indonesia.</p>
        </div>

        <div className="glass-area-reg">
          {/* Background Blurs */}
          <div className="blur-circle blur-blue-3"></div>
          <div className="blur-circle blur-gray-2"></div>
          <div className="blur-circle blur-blue-4"></div>

          <div className="reg-list">
            {/* Reg Card 1 */}
            <div className="glass-card reg-card">
              <div className="reg-info">
                <span className="reg-label text-gray">Bappebti</span>
                <span className="reg-value text-dark">1051/BAPPEBTI/SI/1/2007</span>
              </div>
              <div className="badge-verified">Terverifikasi</div>
            </div>

            {/* Reg Card 2 */}
            <div className="glass-card reg-card">
              <div className="reg-info">
                <span className="reg-label text-gray">OJK</span>
                <span className="reg-value text-dark">S200000111142</span>
              </div>
              <div className="badge-verified">Terverifikasi</div>
            </div>

            {/* Reg Card 3 */}
            <div className="glass-card reg-card">
              <div className="reg-info">
                <span className="reg-label text-gray">BI</span>
                <span className="reg-value text-dark">27/478/DPPK/Srt/B</span>
              </div>
              <div className="badge-verified">Terverifikasi</div>
            </div>

            {/* Reg Card 4 */}
            <div className="glass-card reg-card">
              <div className="reg-info">
                <span className="reg-label text-gray">NPWP</span>
                <span className="reg-value text-dark">02.433.697.6-071.000</span>
              </div>
              <div className="badge-verified">Terverifikasi</div>
            </div>

            {/* Reg Card 5 */}
            <div className="glass-card reg-card">
              <div className="reg-info">
                <span className="reg-label text-gray">Kliring Berjangka Indonesia</span>
                <span className="reg-value text-dark">126/AK-KBI/PN/II/2025</span>
              </div>
              <div className="badge-verified">Terverifikasi</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
