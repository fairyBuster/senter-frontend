export default function PopupBeranda() {
  return (
    <div className="page overlay-page overlay-popup-beranda">
      <style>{`
/* ---- global (scoped under .overlay-popup-beranda) ---- */
.overlay-popup-beranda{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f1f5f9;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.overlay-popup-beranda *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-popup-beranda) ---- */

/* CSS for section section:Popup */
.overlay-popup-beranda #section-popup{
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    width: 100%;
  }

  .overlay-popup-beranda .popup-card{
    position: relative;
    width: 100%;
    max-width: 320px;
    background-color: rgba(255, 255, 255, 0.86);
    border: 1px solid rgba(255, 255, 255, 0.95);
    border-radius: 28px;
    box-shadow: 0px 24px 60px 0px rgba(15, 23, 42, 0.28), inset 0px 1px 0px 1px #ffffff;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    display: flex;
    flex-direction: column;
    animation: pb-ppIn 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) backwards;
  }

  /* Background Blurs */
  .overlay-popup-beranda .blur-container{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 28px;
    z-index: 0;
  }

  .overlay-popup-beranda .blur-bg{
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }

  .overlay-popup-beranda .blur-1{
    width: 200px;
    height: 200px;
    left: -60px;
    top: -70px;
    background-color: #93c5fd;
    filter: blur(72px);
    opacity: 0.55;
  }

  .overlay-popup-beranda .blur-2{
    width: 180px;
    height: 180px;
    left: 198px;
    top: -40px;
    background-color: #cbd5e1;
    filter: blur(72px);
    opacity: 0.9;
  }

  .overlay-popup-beranda .blur-3{
    width: 160px;
    height: 160px;
    left: 80px;
    top: 40px;
    background-color: #bae6fd;
    filter: blur(72px);
    opacity: 0.45;
  }

  .overlay-popup-beranda .popup-content{
    position: relative;
    z-index: 1;
    padding: 0 18px 14px 18px;
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  /* Header Image */
  .overlay-popup-beranda .header-image-container{
    height: 132px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }

  .overlay-popup-beranda .image-border{
    position: absolute;
    top: 50%;
    left: 50%;
    width: 110.4px;
    height: 110.4px;
    margin: -55.2px 0 0 -55.2px;
    border: 2px solid rgba(147, 197, 253, 0.9);
    border-radius: 50%;
    animation: pb-ring 2.4s ease-out infinite;
  }

  .overlay-popup-beranda .image-border-2{
    animation-delay: 1.2s;
  }

  .overlay-popup-beranda .bell-icon{
    width: 84px;
    height: 84px;
    object-fit: cover;
    border-radius: 50%;
    box-shadow: 0px 10px 28px 0px rgba(217, 119, 6, 0.28);
    position: relative;
    z-index: 2;
    transform-origin: 50% 12%;
    animation: pb-bellRing 2.4s ease-in-out infinite;
  }

  /* Text Content */
  .overlay-popup-beranda .text-content{
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding-top: 8px;
  }

  .overlay-popup-beranda .popup-title{
    color: #0f172a;
    font-size: 16px;
    font-weight: 700;
    margin: 0 0 8px 0;
    line-height: 1.5;
  }

  .overlay-popup-beranda .popup-desc{
    color: #64748b;
    font-size: 12px;
    line-height: 1.5;
    margin: 0;
  }

  /* Links List */
  .overlay-popup-beranda .links-list{
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 16px;
    margin-bottom: 12px;
  }

  .overlay-popup-beranda .link-card{
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    background-color: rgba(255, 255, 255, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0px 6px 16px 0px rgba(15, 23, 42, 0.07), inset 0px 1px 0px 1px #ffffff;
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    animation: pb-btnIn 0.45s ease-out backwards, pb-btnFloat 3s ease-in-out infinite;
    animation-delay: calc(0.35s + var(--d, 0s)), calc(0.9s + var(--d, 0s));
  }

  .overlay-popup-beranda .link-card::after{
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: -40%;
    width: 35%;
    background: linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.85), transparent);
    transform: skewX(-18deg);
    pointer-events: none;
    animation: pb-shine 4s ease-in-out infinite;
    animation-delay: calc(1.2s + var(--d, 0s));
  }

  .overlay-popup-beranda .link-card:hover{
    transform: translateY(-1px);
    box-shadow: 0px 8px 20px 0px rgba(15, 23, 42, 0.1), inset 0px 1px 0px 1px #ffffff;
  }

  .overlay-popup-beranda .icon-box{
    position: relative;
    z-index: 1;
    width: 42px;
    height: 42px;
    border-radius: 13px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    animation: pb-iconPop 3s ease-in-out infinite;
    animation-delay: calc(1s + var(--d, 0s));
  }

  .overlay-popup-beranda .icon-whatsapp{
    background: linear-gradient(135deg, #4ade80 0%, #16a34a 100%);
    box-shadow: 0px 6px 12px 0px rgba(22, 163, 74, 0.3), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.4);
  }

  .overlay-popup-beranda .icon-telegram{
    background: linear-gradient(135deg, #60a5fa 0%, #2563eb 100%);
    box-shadow: 0px 6px 12px 0px rgba(37, 99, 235, 0.3), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.4);
  }

  .overlay-popup-beranda .icon-saluran{
    background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%);
    box-shadow: 0px 6px 12px 0px rgba(30, 58, 138, 0.3), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.4);
    position: relative;
  }

  .overlay-popup-beranda .badge{
    position: absolute;
    bottom: -2px;
    right: -2px;
    width: 19px;
    height: 19px;
    background-color: #ffffff;
    border-radius: 50%;
    box-shadow: 0px 2px 6px 0px rgba(15, 23, 42, 0.2);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .overlay-popup-beranda .badge-icon{
    width: 11px;
    height: 11px;
  }

  .overlay-popup-beranda .link-info{
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
  }

  .overlay-popup-beranda .link-title{
    color: #0f172a;
    font-size: 14px;
    font-weight: 600;
  }

  .overlay-popup-beranda .link-subtitle{
    color: #94a3b8;
    font-size: 12px;
  }

  .overlay-popup-beranda .arrow-icon{
    position: relative;
    z-index: 1;
    width: 18px;
    height: 18px;
    opacity: 0.5;
    animation: pb-arNudge 1.6s ease-in-out infinite;
    animation-delay: var(--d, 0s);
  }

  /* Close Button */
  .overlay-popup-beranda .btn-close{
    width: 100%;
    height: 46px;
    background-color: rgba(241, 245, 249, 0.85);
    border: 1px solid rgba(226, 232, 240, 0.9);
    border-radius: 14px;
    color: #475569;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: background-color 0.2s ease;
    font-family: inherit;
    margin-top: auto;
  }

  .overlay-popup-beranda .btn-close:hover{
    background-color: rgba(226, 232, 240, 0.95);
  }

  @keyframes pb-ppIn{
    from{ opacity: 0; transform: translateY(24px) scale(0.92); }
    to{ opacity: 1; transform: none; }
  }
  @keyframes pb-bellRing{
    0%, 55%, 100%{ transform: rotate(0); }
    5%{ transform: rotate(14deg); }
    12%{ transform: rotate(-12deg); }
    19%{ transform: rotate(9deg); }
    26%{ transform: rotate(-6deg); }
    33%{ transform: rotate(3deg); }
    40%{ transform: rotate(0); }
  }
  @keyframes pb-ring{
    0%{ transform: scale(0.7); opacity: 0.9; }
    100%{ transform: scale(1.55); opacity: 0; }
  }
  @keyframes pb-btnIn{
    from{ opacity: 0; transform: translateY(14px); }
    to{ opacity: 1; transform: none; }
  }
  @keyframes pb-btnFloat{
    0%, 100%{ translate: 0 0; }
    50%{ translate: 0 -2px; }
  }
  @keyframes pb-iconPop{
    0%, 80%, 100%{ transform: scale(1) rotate(0); }
    86%{ transform: scale(1.12) rotate(-8deg); }
    92%{ transform: scale(1.05) rotate(5deg); }
  }
  @keyframes pb-arNudge{
    0%, 100%{ transform: translateX(0); }
    50%{ transform: translateX(4px); }
  }
  @keyframes pb-shine{
    0%{ left: -40%; }
    35%, 100%{ left: 120%; }
  }

  @media (prefers-reduced-motion: reduce){
    .overlay-popup-beranda .popup-card,
    .overlay-popup-beranda .bell-icon,
    .overlay-popup-beranda .image-border,
    .overlay-popup-beranda .link-card,
    .overlay-popup-beranda .link-card::after,
    .overlay-popup-beranda .icon-box,
    .overlay-popup-beranda .arrow-icon{
      animation: none !important;
    }
    .overlay-popup-beranda .image-border{
      opacity: 0.5;
    }
    .overlay-popup-beranda .image-border-2,
    .overlay-popup-beranda .link-card::after{
      display: none;
    }
  }
      `}</style>
      <section id="section-popup">
        <div className="popup-card">
          {/* Background Blurs */}
          <div className="blur-container">
            <div className="blur-bg blur-1"></div>
            <div className="blur-bg blur-2"></div>
            <div className="blur-bg blur-3"></div>
          </div>

          <div className="popup-content">
            {/* Header Image */}
            <div className="header-image-container">
              <div className="image-border"></div>
              <div className="image-border image-border-2"></div>
              <img src="/images/edca5f5c9e98719b06b17ecd5598cbcc0bb1b794.png" alt="Notification Bell" className="bell-icon" />
            </div>

            {/* Text Content */}
            <div className="text-content">
              <h3 className="popup-title">Tetap Terhubung dengan Sentra</h3>
              <p className="popup-desc">Dapatkan informasi terbaru, wawasan komoditas, pengumuman penting, dan akses layanan bantuan melalui saluran resmi Sentra Komoditas.</p>
            </div>

            {/* Links */}
            <div className="links-list">
              <a href="#" className="link-card" style={{ '--d': '0s' }}>
                <div className="icon-box icon-whatsapp">
                  <img src="/images/151_199.svg" alt="WhatsApp" />
                </div>
                <div className="link-info">
                  <span className="link-title">WhatsApp</span>
                  <span className="link-subtitle">Chat layanan pelanggan</span>
                </div>
                <img src="/images/151_207.svg" alt="Arrow Right" className="arrow-icon" />
              </a>

              <a href="#" className="link-card" style={{ '--d': '0.25s' }}>
                <div className="icon-box icon-telegram">
                  <img src="/images/151_211.svg" alt="Telegram" />
                </div>
                <div className="link-info">
                  <span className="link-title">Telegram</span>
                  <span className="link-subtitle">Tanya admin layanan</span>
                </div>
                <img src="/images/151_219.svg" alt="Arrow Right" className="arrow-icon" />
              </a>

              <a href="#" className="link-card" style={{ '--d': '0.5s' }}>
                <div className="icon-box icon-saluran">
                  <img src="/images/151_223.svg" alt="Saluran Telegram" />
                  <div className="badge">
                    <img src="/images/151_226.svg" alt="Badge Icon" className="badge-icon" />
                  </div>
                </div>
                <div className="link-info">
                  <span className="link-title">Saluran Telegram</span>
                  <span className="link-subtitle">Info &amp; pengumuman terbaru</span>
                </div>
                <img src="/images/151_234.svg" alt="Arrow Right" className="arrow-icon" />
              </a>
            </div>

            {/* Close Button */}
            <button className="btn-close">Tutup</button>
          </div>
        </div>
      </section>
    </div>
  );
}
