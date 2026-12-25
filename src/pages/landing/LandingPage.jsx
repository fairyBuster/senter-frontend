import { useEffect, useRef, useState } from 'react';
import HeroAnimasi from '../../components/paket/HeroAnimasi.jsx';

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

export default function LandingPage() {
  const [featuresRef, featuresRevealed] = useScrollReveal();
  const [stepsRef, stepsRevealed] = useScrollReveal();

  return (
    <div className="page page-landing">
      <style>{`
/* ---- global (scoped under .page-landing) ---- */
.page-landing{
  --bg-main: #f5f7fa;
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --text-muted: #94a3b8;
  --color-positive: #16a34a;
  --color-negative: #dc2626;
  --card-bg: #ffffff;
  --border-light: #e2e8f0;
  --border-divider: #dbeafe;
}

.page-landing{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: var(--bg-main);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-landing .container{
  max-width: 412px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
  position: relative;
}

.page-landing h1, .page-landing h2, .page-landing h3, .page-landing h4, .page-landing p{
  margin: 0;
}

.page-landing a{
  text-decoration: none;
  color: inherit;
}

.page-landing *{
  box-sizing: border-box;
  font-size: 12px;
  -webkit-tap-highlight-color: transparent;
}
/* ---- sections (scoped under .page-landing) ---- */

/* CSS for section section:Hero */
.page-landing #section-hero .hero-wrapper{
    display: flex;
    flex-direction: column;
    width: 100%;
  }
  .page-landing #section-hero .hero-image{
    width: 100%;
    height: auto;
    display: block;
  }
  .page-landing #section-hero .hero-content{
    padding: 26px 20px 12px 20px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .page-landing #section-hero .hero-title{
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
    color: var(--text-primary);
  }
  .page-landing #section-hero .hero-highlight{
    font-size: 20px;
    background: linear-gradient(90deg, #1d4ed8 0%, #3b82f6 50%, #38bdf8 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
  }
  .page-landing #section-hero .hero-subtitle{
    font-size: 14px;
    line-height: 22px;
    color: var(--text-secondary);
  }
  .page-landing #section-hero .hero-cta{
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    background: linear-gradient(to right, #58617e, #161f32);
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    border-radius: 12px;
    width: 100%;
    margin-top: 8px;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }
  .page-landing #section-hero .hero-cta:focus,
  .page-landing #section-hero .hero-cta:active{
    outline: none;
    color: #ffffff;
    background: linear-gradient(to right, #58617e, #161f32);
  }

/* CSS for section section:Features */
.page-landing #section-features .features-wrapper{
    padding: 13px 20px 0;
    display: flex;
    flex-direction: column;
  }
  .page-landing #section-features .section-title{
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
    max-width: 328px;
    color: var(--text-primary);
    margin-bottom: 19px;
  }
  .page-landing #section-features .features-list{
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .page-landing #section-features .feature-card{
    background-color: var(--card-bg);
    border-radius: 16px;
    padding: 18px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  }
  .page-landing #section-features .feature-icon{
    width: 33px;
    height: auto;
    flex-shrink: 0;
  }
  .page-landing #section-features .feature-text{
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .page-landing #section-features .feature-title{
    font-size: 15px;
    font-weight: 700;
    color: var(--text-primary);
  }
  .page-landing #section-features .feature-desc{
    font-size: 12px;
    line-height: 19px;
    color: var(--text-secondary);
  }
  /* Scroll reveal: title + items rise in with a stagger, then drift on scroll */
  .page-landing .scroll-reveal .section-title,
  .page-landing .scroll-reveal .feature-card,
  .page-landing .scroll-reveal .step-item{
    --lp-amp: 0px;
    opacity: 0;
    transform: translateY(26px);
    translate: 0 calc(var(--lp-scroll, 0) * var(--lp-amp));
    transition:
      opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: opacity, transform, translate;
  }
  .page-landing .scroll-reveal .section-title{ --lp-amp: 4px; }
  .page-landing .scroll-reveal .feature-card:nth-child(1),
  .page-landing .scroll-reveal .step-item:nth-child(1){ --lp-amp: 8px; transition-delay: 0.1s; }
  .page-landing .scroll-reveal .feature-card:nth-child(2),
  .page-landing .scroll-reveal .step-item:nth-child(2){ --lp-amp: 14px; transition-delay: 0.2s; }
  .page-landing .scroll-reveal .feature-card:nth-child(3),
  .page-landing .scroll-reveal .step-item:nth-child(3){ --lp-amp: 20px; transition-delay: 0.3s; }
  .page-landing .scroll-reveal.is-revealed .section-title,
  .page-landing .scroll-reveal.is-revealed .feature-card,
  .page-landing .scroll-reveal.is-revealed .step-item{
    opacity: 1;
    transform: translateY(0);
  }
  @media (prefers-reduced-motion: reduce){
    .page-landing .scroll-reveal .section-title,
    .page-landing .scroll-reveal .feature-card,
    .page-landing .scroll-reveal .step-item{
      opacity: 1;
      transform: none;
      translate: none;
      transition: none;
    }
  }

/* CSS for section section:Steps */
.page-landing #section-steps .steps-wrapper{
    padding: 33px 20px 0;
    display: flex;
    flex-direction: column;
  }
  .page-landing #section-steps .section-title{
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
    max-width: 328px;
    background: linear-gradient(90deg, #1d4ed8 0%, #3b82f6 50%, #38bdf8 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
    margin-bottom: 20px;
  }
  .page-landing #section-steps .steps-list{
    display: flex;
    flex-direction: column;
  }
  .page-landing #section-steps .step-item{
    display: flex;
    flex-direction: row;
    align-items: stretch;
    gap: 14px;
  }
  .page-landing #section-steps .step-indicator{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 37px;
    flex-shrink: 0;
  }
  .page-landing #section-steps .step-icon{
    width: 37px;
    height: auto;
  }
  .page-landing #section-steps .step-line{
    width: 2px;
    background-color: var(--border-divider);
    flex-grow: 1;
    margin-top: 4px;
    margin-bottom: 4px;
    min-height: 20px;
  }
  .page-landing #section-steps .step-content{
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-top: 6px;
    padding-bottom: 23.5px;
  }
  .page-landing #section-steps .last-content{
    padding-bottom: 0;
  }
  .page-landing #section-steps .step-title{
    font-size: 15px;
    font-weight: 700;
    color: var(--text-primary);
  }
  .page-landing #section-steps .step-desc{
    font-size: 12px;
    line-height: 19px;
    color: var(--text-secondary);
  }

/* CSS for section section:Commodities */
.page-landing #section-commodities .commodities-wrapper{
    padding: 34px 20px 0;
    display: flex;
    flex-direction: column;
  }
  .page-landing #section-commodities .section-title{
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
    max-width: 328px;
    background: linear-gradient(90deg, #1d4ed8 0%, #3b82f6 50%, #38bdf8 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
    margin-bottom: 8px;
  }
  .page-landing #section-commodities .commodity-grid{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .page-landing #section-commodities .commodity-card{
    background-color: var(--card-bg);
    border-radius: 16px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  }
  .page-landing #section-commodities .comm-header{
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 8px;
  }
  .page-landing #section-commodities .comm-icon{
    width: 22px;
    height: 22px;
    margin-top: 6px;
  }
  .page-landing #section-commodities .comm-title{
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding-top: 4px;
    min-width: 0;
    flex: 1;
  }
  .page-landing #section-commodities .comm-symbol{
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .page-landing #section-commodities .comm-currency{
    font-size: 10px;
    line-height: 13.62px;
    color: var(--text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .page-landing #section-commodities .comm-chart-container{
    padding: 4px 0;
    display: flex;
    align-items: center;
  }
  .page-landing #section-commodities .comm-chart-container svg{
    width: 127px;
    height: 34px;
    display: block;
  }

/* CSS for section section:FAQ */
.page-landing #section-faq .faq-wrapper{
    padding: 15px 20px 34px;
    display: flex;
    flex-direction: column;
  }
  .page-landing #section-faq .section-title{
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
    max-width: 328px;
    color: var(--text-primary);
    margin-bottom: 19px;
  }
  .page-landing #section-faq .faq-list{
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .page-landing #section-faq .faq-card{
    background-color: var(--card-bg);
    border-radius: 14px;
    padding: 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
    gap: 7px;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }
  .page-landing #section-faq .faq-header{
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    cursor: pointer;
  }
  .page-landing #section-faq .faq-question{
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 19.07px;
    max-width: 260px;
  }
  .page-landing #section-faq .faq-icon{
    height: 16px;
    width: auto;
    flex-shrink: 0;
  }
  .page-landing #section-faq .faq-icon-expand{
    display: block;
  }
  .page-landing #section-faq .faq-icon-collapse{
    display: none;
  }
  .page-landing #section-faq .faq-card.expanded .faq-icon-expand{
    display: none;
  }
  .page-landing #section-faq .faq-card.expanded .faq-icon-collapse{
    display: block;
  }
  .page-landing #section-faq .faq-answer{
    font-size: 12px;
    line-height: 19px;
    color: var(--text-secondary);
    max-width: 288px;
  }

/* CSS for section section:CTA */
.page-landing #section-cta .cta-wrapper{
    padding: 0 23px 0;
  }
  .page-landing #section-cta .cta-card{
    background-color: var(--card-bg);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
  }
  .page-landing #section-cta .cta-banner{
    width: 100%;
    height: auto;
    display: block;
  }
  .page-landing #section-cta .cta-content{
    padding: 22px 20px 39px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .page-landing #section-cta .cta-title{
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
    color: var(--text-primary);
    margin-bottom: 1px;
  }
  .page-landing #section-cta .cta-desc{
    font-size: 13px;
    line-height: 20px;
    color: var(--text-secondary);
    margin-bottom: 6px;
  }
  .page-landing #section-cta .btn-primary{
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    background: linear-gradient(to right, #58617e, #161f32);
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    border-radius: 12px;
    width: 100%;
    margin-top: 6px;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }
  .page-landing #section-cta .btn-primary:focus,
  .page-landing #section-cta .btn-primary:active{
    outline: none;
    color: #ffffff;
    background: linear-gradient(to right, #58617e, #161f32);
  }
/* ---- Footer ---- */
.page-landing .footer-section{
  background-color: #eef2f7;
  border-top: 1px solid #e2e8f0;
  padding: 23px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 1046px;
}
.page-landing .footer-logo{
  display: block;
  width: 157px;
  height: auto;
}
.page-landing .footer-desc{
  font-size: 12px;
  font-weight: 400;
  line-height: 19px;
  color: #64748b;
}
.page-landing .footer-contact{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}
.page-landing .contact-item{
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #64748b;
}
.page-landing .contact-item img{
  display: block;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  flex: none;
}
.page-landing .footer-links-grid{
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 16px;
  row-gap: 24px;
  padding: 14px 0;
}
.page-landing .footer-link-col{
  display: flex;
  flex-direction: column;
}
.page-landing .footer-link-col h4{
  font-size: 13px;
  font-weight: 700;
  line-height: 17.7px;
  color: #0f172a;
  margin-bottom: 10px;
}
.page-landing .footer-link-col a{
  display: block;
  font-size: 12px;
  font-weight: 400;
  line-height: 26px;
  color: #64748b;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
}
.page-landing .footer-link-col a:focus,
.page-landing .footer-link-col a:active{
  outline: none;
  background: transparent;
  color: #64748b;
}
.page-landing .footer-supported{
  padding-top: 24px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-landing .footer-supported h4{
  font-size: 12px;
  font-weight: 600;
  line-height: 16.3px;
  color: #1e293b;
}
.page-landing .supported-logos{
  display: flex;
  gap: 12px;
  align-items: center;
}
.page-landing .supported-logo{
  height: 40px;
  border-radius: 5px;
  background-repeat: no-repeat;
  flex: none;
}
.page-landing .supported-logo.ojk{
  width: 94px;
  background-image: url('/images/0df4ee1cbf5b1725acac2d9d08fb45019361fa6e.png');
  background-size: 94px 94px;
  background-position: 50% 50.62%;
}
.page-landing .supported-logo.bappebti{
  width: 121px;
  background-image: url('/images/77d24c42cf84c32b2b4b166aa82a20eab63965b9.png');
  background-size: 138.5px 77.7px;
  background-position: 48.35% 50.51%;
}
.page-landing .footer-disclaimer{
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 14px 24px;
}
.page-landing .footer-disclaimer p{
  font-size: 11px;
  font-weight: 600;
  line-height: 17px;
  color: #1e293b;
}
.page-landing .footer-bottom{
  padding-top: 20px;
  border-top: 1px solid #e5e9f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.page-landing .bottom-links{
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 260px;
  column-gap: 13.3px;
  row-gap: 6px;
}
.page-landing .bottom-links a{
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  color: #5f6372;
}
.page-landing .copyright{
  font-size: 11px;
  font-weight: 400;
  line-height: 15px;
  color: #94a3b8;
  text-align: center;
}
      `}</style>
      <section id="section-hero">
        <div className="container">
          <div className="hero-wrapper">
            <HeroAnimasi />
            <div className="hero-content">
              <h1 className="hero-title">Belajar perdagangan saham, <span className="hero-highlight">komoditas</span> dan aset digital tanpa risiko</h1>
              <p className="hero-subtitle">Pahami cara kerja pasar finansial global dan praktikkan strategi trading melalui akun demo secara virtual.</p>
              <a href="#" className="hero-cta">Mulai belajar</a>
            </div>
          </div>
        </div>
      </section>
      <section id="section-features" ref={featuresRef} className={`scroll-reveal${featuresRevealed ? ' is-revealed' : ''}`}>
        <div className="container">
          <div className="features-wrapper">
            <h2 className="section-title">Semua yang kamu butuhkan untuk mulai belajar</h2>
      
            <div className="features-list">
              {/* Feature 1 */}
              <div className="feature-card">
                <img src="/images/f5e8981d413feea51af51ca7d00d54596b0d5c70.png" alt="Materi edukasi" className="feature-icon" />
                <div className="feature-text">
                  <h3 className="feature-title">Materi edukasi terstruktur</h3>
                  <p className="feature-desc">Mulai dari dasar finansial,<br/>analisis teknikal, hingga manajemen<br/>risiko, disusun dari level pemula.</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="feature-card">
                <img src="/images/27eea55432c88632a68c6417a792da03253710bf.png" alt="Akun demo" className="feature-icon" />
                <div className="feature-text">
                  <h3 className="feature-title">Akun demo dana virtual</h3>
                  <p className="feature-desc">Praktikkan strategi kamu di kondisi<br/>pasar nyata dengan pendampingan ahlinya.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="feature-card">
                <img src="/images/a8df57cf6285620ba889ae89a0113b4fb34a08ca.png" alt="Webinar" className="feature-icon" />
                <div className="feature-text">
                  <h3 className="feature-title">Webinar & analisis pasar</h3>
                  <p className="feature-desc">Ikuti sesi belajar bersama mentor dan<br/>dapatkan ulasan pasar mingguan.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-steps" ref={stepsRef} className={`scroll-reveal${stepsRevealed ? ' is-revealed' : ''}`}>
        <div className="container">
          <div className="steps-wrapper">
            <h2 className="section-title">Mulai dalam 3 langkah mudah</h2>
      
            <div className="steps-list">
              {/* Step 1 */}
              <div className="step-item">
                <div className="step-indicator">
                  <img src="/images/9d9093fd97bba8f88b7bdd7101ca35e02d2f4c5a.png" alt="Step 1" className="step-icon" />
                  <div className="step-line"></div>
                </div>
                <div className="step-content">
                  <h3 className="step-title">Buat akun gratis</h3>
                  <p className="step-desc">Daftar dengan nomor HP dan email dalam<br/>kurang dari 2 menit.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="step-item">
                <div className="step-indicator">
                  <img src="/images/d4540d4459425f416c485541916add60585ca106.png" alt="Step 2" className="step-icon" />
                  <div className="step-line"></div>
                </div>
                <div className="step-content">
                  <h3 className="step-title">Pelajari materinya</h3>
                  <p className="step-desc">Ikuti modul belajar sesuai level kamu, kapan<br/>saja dan di mana saja.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="step-item">
                <div className="step-indicator">
                  <img src="/images/20d493d501c9560681e4b14894410f5c18892843.png" alt="Step 3" className="step-icon" />
                </div>
                <div className="step-content last-content">
                  <h3 className="step-title">Praktik di akun demo</h3>
                  <p className="step-desc">Uji pemahamanmu dengan akses yang disediakan dan<br/>pantau perkembangan belajarmu.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-commodities">
        <div className="container">
          <div className="commodities-wrapper">
            <h2 className="section-title">Komoditi yang bisa kamu pelajari</h2>
      
            <div className="commodity-grid">
              {/* Template card cloned by bindLanding with live product data. */}
              <div className="commodity-card">
                <div className="comm-header">
                  <img src="/images/02e301af1f1502824912a164bb7cd8d9502c7a2a.png" alt="" className="comm-icon" />
                  <div className="comm-title">
                    <span className="comm-symbol"></span>
                    <span className="comm-currency"></span>
                  </div>
                </div>
                <div className="comm-chart-container"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-faq">
        <div className="container">
          <div className="faq-wrapper">
            <h2 className="section-title">Pertanyaan yang sering diajukan</h2>
      
            <div className="faq-list">
              {/* FAQ Item 1 (Expanded) */}
              <div className="faq-card expanded">
                <div className="faq-header">
                  <h3 className="faq-question">Apa itu SentraKomoditas?</h3>
                  <img src="/images/10_15926.svg" alt="Expand" className="faq-icon faq-icon-expand" />
                  <img src="/images/10_15919.svg" alt="Collapse" className="faq-icon faq-icon-collapse" />
                </div>
                <p className="faq-answer">Sentra Komoditas adalah perusahaan yang bergerak di bidang investasi dengan fokus pada pengelolaan dan pengembangan potensi sektor komoditas.</p>
              </div>

              {/* FAQ Item 2 */}
              <div className="faq-card">
                <div className="faq-header">
                  <h3 className="faq-question">Apakah SentraKomoditas aman?</h3>
                  <img src="/images/10_15926.svg" alt="Expand" className="faq-icon faq-icon-expand" />
                  <img src="/images/10_15919.svg" alt="Collapse" className="faq-icon faq-icon-collapse" />
                </div>
                <p className="faq-answer">Sebelum bertransaksi, pastikan kamu menggunakan kanal resmi, memeriksa legalitas yang sudah tersedia dan tercantum, serta memahami ketentuan layanan. Hindari memberikan OTP, PIN atau kata sandi kepada siapa pun.</p>
              </div>

              {/* FAQ Item 3 */}
              <div className="faq-card">
                <div className="faq-header">
                  <h3 className="faq-question">Bagaimana legalitas SentraKomoditas?</h3>
                  <img src="/images/10_15926.svg" alt="Expand" className="faq-icon faq-icon-expand" />
                  <img src="/images/10_15919.svg" alt="Collapse" className="faq-icon faq-icon-collapse" />
                </div>
                <p className="faq-answer">SentraKomoditas resmi dalam pengawasan OJK, kemendag, BPKM, Lembaga Kliring Berjangka. Investor dapat memeriksa nomor badan hukum, atau perizinan, serta tautan verifikasi untuk memastikan status dan cakupan layanan yang tercantum.</p>
              </div>

              {/* FAQ Item 4 */}
              <div className="faq-card">
                <div className="faq-header">
                  <h3 className="faq-question">Apakah SentraKomoditas cocok untuk pemula?</h3>
                  <img src="/images/10_15926.svg" alt="Expand" className="faq-icon faq-icon-expand" />
                  <img src="/images/10_15919.svg" alt="Collapse" className="faq-icon faq-icon-collapse" />
                </div>
                <p className="faq-answer">Tentu! SentraKomoditas dirancang untuk semua kalangan, termasuk pemula yang baru mengenal saham global komoditas. Kami menyediakan informasi dan edukasi mulai dari dasar hingga pembahasan investasi yang lebih mendalam.</p>
              </div>

              {/* FAQ Item 5 */}
              <div className="faq-card">
                <div className="faq-header">
                  <h3 className="faq-question">Mengapa memilih SentraKomoditas sebagai sumber edukasi global?</h3>
                  <img src="/images/10_15926.svg" alt="Expand" className="faq-icon faq-icon-expand" />
                  <img src="/images/10_15919.svg" alt="Collapse" className="faq-icon faq-icon-collapse" />
                </div>
                <p className="faq-answer">SentraKomoditas berkomitmen menyajikan informasi yang mudah dipahami, relevan, dan edukatif. Kami mengutamakan literasi investasi, pemahaman teknologi indeks saham, serta kesadaran terhadap risiko agar pengguna dapat mengambil keputusan dengan lebih bijak.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="section-cta">
        <div className="container">
          <div className="cta-wrapper">
            <div className="cta-card">
              <img src="/images/5515a6bbb549df264aeb6f80c61fcab45abb9c37.png" alt="Commodity Asset Banner" className="cta-banner" />
              <div className="cta-content">
                <h2 className="cta-title">Siap mulai belajar dengan kami?</h2>
                <p className="cta-desc">Gabung sekarang dan coba akun demo<br/>dengan dana virtual $100.000.</p>
                <a href="#" className="btn-primary">Kirim pesan</a>
              </div>
            </div>
          </div>
        </div>
      </section>
            <section id="section-footer" className="footer-section">
        <img src="/images/b6f814c02b249d64795007f863bb9c0b29c1440e.png" alt="Sentra Komoditas Logo" className="footer-logo" />
        <p className="footer-desc">Sentra Komoditas is a digital commodity trading platform designed to simplify market access and empower users to explore trading opportunities.</p>
        <div className="footer-contact">
          <div className="contact-item">
            <img src="/images/10_15969.svg" alt="Location" />
            <span>Menara Sun Life Unit G, Jl. DR. Ide Anak Agung Gde Agung Blok 6.3, Kawasan Mega Kuningan, Kel. Kuningan Timur, Kec. Setiabudi, Kota Jakarta Selatan - DKI Jakarta 12950</span>
          </div>
          <div className="contact-item">
            <img src="/images/10_15976.svg" alt="Phone" />
            <span>021 2903 5132</span>
          </div>
          <div className="contact-item">
            <img src="/images/10_15981.svg" alt="Email" />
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
