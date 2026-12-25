// Popup setelah login (overlay "popup-login"): lonceng 3D + 3 tombol kontak.
// Gaya & animasi CSS murni ada di paket.css (scope .popup-login-anim).
const CHEVRON = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

const TELEGRAM_PATH =
  'M21.4 4.3 18.3 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.2.2-.4.4-.9.4l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.6 12.9l-4.6-1.4c-1-.3-1-1 .2-1.5l17.9-6.9c.8-.3 1.6.2 1.3 1.2z';

export default function PopupLoginAnim() {
  return (
    <div className="popup-login-anim">
      <div className="pp">
        <div className="pbg"><i></i><i></i><i></i></div>
        <div className="phero">
          <span className="rg r1"></span>
          <span className="rg r2"></span>
          <img className="bell" src="/images/ikon-lonceng.png" alt="" />
        </div>
        <h3>Tetap Terhubung dengan Sentra</h3>
        <p>
          Dapatkan informasi terbaru, wawasan komoditas, pengumuman penting, dan akses layanan bantuan melalui saluran resmi Sentra Komoditas.
        </p>
        <div className="sbs">
          <a className="sb wa" href="#" style={{ '--d': '0s' }}>
            <span className="si">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff">
                <path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1c0 1.2.9 2.4 1 2.6.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.4-.2z" />
              </svg>
            </span>
            <span className="st2"><b>WhatsApp</b><small>Chat layanan pelanggan</small></span>
            <span className="ar">{CHEVRON}</span>
            <i className="sh"></i>
          </a>
          <a className="sb tg" href="#" style={{ '--d': '0.25s' }}>
            <span className="si">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff">
                <path d={TELEGRAM_PATH} />
              </svg>
            </span>
            <span className="st2"><b>Telegram</b><small>Tanya admin layanan</small></span>
            <span className="ar">{CHEVRON}</span>
            <i className="sh"></i>
          </a>
          <a className="sb ch" href="#" style={{ '--d': '0.5s' }}>
            <span className="si">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff">
                <path d={TELEGRAM_PATH} />
              </svg>
              <span className="bd">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="#F59E0B">
                  <path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8a2.5 2.5 0 0 0 2.4 2zm7-6V11a7 7 0 0 0-5.5-6.8V3.5a1.5 1.5 0 0 0-3 0v.7A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" />
                </svg>
              </span>
            </span>
            <span className="st2"><b>Saluran Telegram</b><small>Info &amp; pengumuman terbaru</small></span>
            <span className="ar">{CHEVRON}</span>
            <i className="sh"></i>
          </a>
        </div>
        <button type="button" className="pcl">Tutup</button>
      </div>
    </div>
  );
}
