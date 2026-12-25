import { useLocation } from 'react-router-dom';

// Bottom navigation for the 5 main app tabs. Rendered by every page that
// shows the bottom bar (Beranda, Komoditi, Komoditas saya 1/2, Review, Profil)
// so the bar keeps the exact same layout, sizing and active tab across pages.
const ITEMS = [
  { label: 'Beranda', to: '/beranda', icon: '/images/f2aa1ebda8b52bf4537a26c99c1381bf13967f08.png' },
  { label: 'Instrumen', to: '/komoditi', icon: '/images/874925a45a0d5d32183346209b8737427301640e.png' },
  { label: 'Milik saya', to: '/komoditas-saya', icon: '/images/4324c528eac4b5ca104b185be32c7297251484e0.png' },
  { label: 'Review', to: '/review', icon: '/images/3b535784538f30d84c1e509b2166a690cd6badbd.png' },
  { label: 'Profil', to: '/profil', icon: '/images/3304ae1e0426224f9159f7aabda76dd6a59c9e13.png' },
];

export default function BottomNav() {
  const { pathname } = useLocation();
  return (
    <>
      <style>{`
/* Shared bottom navigation */
.page .app-bottom-nav{
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  max-width: none;
  margin: 0;
  display: flex;
  justify-content: center;
  z-index: 100;
}
.page .app-bottom-nav .bottom-nav{
  width: 100%;
  max-width: 412px;
  height: 70px;
  padding: 0 6px;
  background-color: #ffffff;
  border-top: 1px solid #e8edf3;
  display: flex;
  justify-content: space-around;
  align-items: center;
}
.page .app-bottom-nav .nav-item{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 80px;
  text-decoration: none;
  color: #94a3b8;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  outline: none;
}
.page .app-bottom-nav .nav-item:focus,
.page .app-bottom-nav .nav-item:focus-visible,
.page .app-bottom-nav .nav-item:active{
  outline: none;
  background-color: transparent;
  -webkit-tap-highlight-color: transparent;
}
.page .app-bottom-nav .nav-item img{
  width: auto;
  height: 24px;
  object-fit: contain;
  flex: 0 0 auto;
  -webkit-user-drag: none;
  pointer-events: none;
}
.page .app-bottom-nav .nav-item span{
  color: #94a3b8;
  font-size: 10px;
  font-weight: 600;
  line-height: 13.62px;
  text-align: center;
  white-space: nowrap;
}
.page .app-bottom-nav .nav-item.active span{
  color: #2563eb;
}
      `}</style>
      <section id="section-bottom-nav" className="app-bottom-nav">
        <nav className="bottom-nav">
          {ITEMS.map((item) => {
            const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <a
                key={item.to}
                href={`#${item.to}`}
                className={`nav-item${active ? ' active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <img src={item.icon} alt={item.label} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </section>
    </>
  );
}
