import { useEffect, useState } from 'react';
import { getUser, onSessionChange } from '../../lib/session.js';

function displayName() {
  const user = getUser();
  return user?.username || user?.full_name || 'Pengguna';
}

export default function PopupLoginBerhasil() {
  const [name, setName] = useState(displayName);

  useEffect(() => onSessionChange(() => setName(displayName())), []);

  return (
    <div className="page overlay-page overlay-login-berhasil">
      <style>{`
/* ---- global (scoped under .overlay-login-berhasil) ---- */
.overlay-login-berhasil{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.overlay-login-berhasil *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-login-berhasil) ---- */

/* CSS for section section:Popup */
.overlay-login-berhasil .popup-section{
  width: 100%;
  max-width: 412px; /* Based on the root frame width */
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.overlay-login-berhasil .modal-card{
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 300px;
  padding: 28px 24px 24px 24px;
  border-radius: 20px;
  box-shadow: none;
}

.overlay-login-berhasil .modal-icon{
  width: 72px;
  height: 72px;
  display: block;
  object-fit: contain;
}

.overlay-login-berhasil .modal-heading{
  margin-top: 18px;
  margin-bottom: 0;
  color: #0f172a;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  line-height: 1.2;
}

.overlay-login-berhasil .modal-description{
  margin-top: 8px;
  margin-bottom: 0;
  color: #64748b;
  font-size: 12px;
  line-height: 1.5;
  text-align: center;
}

.overlay-login-berhasil .modal-description strong{
  font-weight: 600;
  color: #0f172a;
}

.overlay-login-berhasil .modal-button-wrapper{
  margin-top: 22px;
  width: 100%;
}

.overlay-login-berhasil .modal-button{
  width: 100%;
  height: 50px;
  border-radius: 12px;
  background: linear-gradient(90deg, #617087 0%, #141C30 100%);
  color: #ffffff;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: opacity 0.2s ease, transform 0.1s ease;
}

.overlay-login-berhasil .modal-button:hover{
  opacity: 0.9;
}

.overlay-login-berhasil .modal-button:active{
  transform: scale(0.98);
}
      `}</style>
      <section id="section-popup" className="popup-section">
        <div className="modal-card">
          <img src="/images/10_16700.svg" alt="Success Icon" className="modal-icon" />
    
          <h2 className="modal-heading">Login berhasil!</h2>
    
          <p className="modal-description">
            Selamat datang kembali, <strong>{name}</strong>.<br />
            Yuk, lanjutkan belajar dan berlatih di<br />
            akun kamu.
          </p>
    
          <div className="modal-button-wrapper">
            <button className="modal-button">Lanjut ke Beranda</button>
          </div>
        </div>
      </section>
    </div>
  );
}
