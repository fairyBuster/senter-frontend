export default function KeamananPage() {
  return (
    <div className="page page-keamanan">
      <style>{`
/* ---- global (scoped under .page-keamanan) ---- */
.page-keamanan{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  -webkit-font-smoothing: antialiased;
}

.page-keamanan .mobile-container{
  max-width: 412px;
  margin: 0 auto;
  width: 100%;
}

.page-keamanan *{
  box-sizing: border-box;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.6px;
}
/* ---- sections (scoped under .page-keamanan) ---- */

/* CSS for section section:Header */
.page-keamanan .header-container{
    display: flex;
    align-items: center;
    padding: 16px 20px;
    gap: 12px;
    height: 60px;
  }
  .page-keamanan .back-btn{
    width: 36px;
    height: 36px;
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    padding: 0;
  }
  .page-keamanan .page-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
  letter-spacing: 0px;
}

/* CSS for section section:SecurityStatus */
.page-keamanan .security-status-container{
    position: relative;
    padding: 4px 20px 24px 20px;
  }
  .page-keamanan .blur-bg-1{
    position: absolute;
    top: -4px;
    left: 8px;
    width: 160px;
    height: 120px;
    background-color: #60a5fa;
    border-radius: 70px;
    filter: blur(60px);
    opacity: 0.75;
    z-index: 0;
  }
  .page-keamanan .blur-bg-2{
    position: absolute;
    top: 30px;
    right: -16px;
    width: 150px;
    height: 130px;
    background-color: #93c5fd;
    border-radius: 70px;
    filter: blur(60px);
    opacity: 0.8;
    z-index: 0;
  }
  .page-keamanan .status-card{
    position: relative;
    z-index: 1;
    background: linear-gradient(135deg, rgba(51, 65, 85, 0.62) 0%, rgba(15, 23, 42, 0.78) 100%);
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 22px;
    padding: 16px;
    backdrop-filter: blur(4px);
    box-shadow: inset 0px 1px 0px 1px rgba(255, 255, 255, 0.25), 0px 14px 30px 0px rgba(15, 23, 42, 0.22);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .page-keamanan .status-header{
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .page-keamanan .status-icon{
    width: 49px;
    height: 64px;
    object-fit: contain;
  }
  .page-keamanan .status-text{
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-keamanan .status-label{
    color: rgba(255, 255, 255, 0.65);
    font-size: 11px;
  font-weight: 400;
  letter-spacing: 0px;
}
  .page-keamanan .status-value{
    color: #ffffff;
    font-size: 18px;
    font-weight: 700;
  letter-spacing: 0px;
}
  .page-keamanan .progress-bar{
    display: flex;
    gap: 4px;
  }
  .page-keamanan .progress-segment{
    height: 6px;
    flex: 1;
    border-radius: 3px;
  }
  .page-keamanan .progress-segment.active{
    background-color: #ffffff;
  }
  .page-keamanan .progress-segment.inactive{
    background-color: rgba(255, 255, 255, 0.18);
  }
  .page-keamanan .status-desc{
    color: #ffffff;
    font-size: 12px;
    font-weight: 400;
    line-height: 17px;
    letter-spacing: 0px;
    margin: 0;
  }
  .page-keamanan .status-desc strong{
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 0px;
  }

/* CSS for section section:ChangePassword */
.page-keamanan .change-password-container{
    padding: 0 20px 24px 20px;
  }
  .page-keamanan .section-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 8px 0;
  letter-spacing: 0px;
}
  .page-keamanan .card{
    background: #ffffff;
    border-radius: 18px;
    padding: 14px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .page-keamanan .input-group{
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .page-keamanan .input-group label{
    font-size: 12px;
    color: #334155;
    font-weight: 600;
  letter-spacing: 0px;
}
  .page-keamanan .input-wrapper{
    background: #f1f5f9;
    border-radius: 12px;
    height: 48px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    justify-content: space-between;
  }
  .page-keamanan .input-wrapper input{
    border: none;
    background: transparent;
    outline: none;
    font-size: 14px;
    font-weight: 400;
    color: #0f172a;
    width: 100%;
    font-family: 'Noto Sans', sans-serif;
  }
  .page-keamanan .input-wrapper input::placeholder{
    color: #94a3b8;
  }
  .page-keamanan .hint-text{
    font-size: 11px;
    color: #94a3b8;
    margin: -8px 0 0 0;
  font-weight: 400;
  letter-spacing: 0px;
}
  .page-keamanan .primary-btn{
    background: linear-gradient(180deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    border: none;
    border-radius: 14px;
    height: 48px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    margin-top: 8px;
  letter-spacing: 0px;
}
  .page-keamanan .last-modified{
    font-size: 11px;
    font-weight: 400;
    line-height: 14.98px;
    letter-spacing: 0px;
    color: #94a3b8;
    text-align: center;
    margin: 0;
  }

/* CSS for section section:Protection */
.page-keamanan .protection-container{
    padding: 0 20px 24px 20px;
  }
  .page-keamanan .list-card{
    padding: 0 14px;
    gap: 0;
  }
  .page-keamanan .list-item{
    display: flex;
    align-items: center;
    padding: 12px 0;
    gap: 12px;
    border-bottom: 1px solid #f1f5f9;
  }
  .page-keamanan .list-item:last-child{
    border-bottom: none;
  }
  .page-keamanan .item-icon{
    width: 38px;
    height: 38px;
    background: #f1f5f9;
    border-radius: 11px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .page-keamanan .item-text{
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    gap: 2px;
  }
  .page-keamanan .item-title{
    font-size: 13.5px;
    font-weight: 700;
    color: #0f172a;
  letter-spacing: 0px;
}
  .page-keamanan .item-desc{
    font-size: 11px;
    color: #94a3b8;
  font-weight: 400;
  letter-spacing: 0px;
}
  .page-keamanan .toggle-switch{
    width: 42px;
    height: 24px;
    background: #e2e8f0;
    border-radius: 12px;
    padding: 3px;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: background 0.3s;
    flex-shrink: 0;
  }
  .page-keamanan .toggle-switch.active{
    background: linear-gradient(180deg, #64748b 0%, #334155 45%, #0f172a 100%);
    justify-content: flex-end;
  }
  .page-keamanan .toggle-knob{
    width: 18px;
    height: 18px;
    background: #ffffff;
    border-radius: 50%;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.2);
  }
  .page-keamanan .secondary-btn{
    background: #f1f5f9;
    color: #0f172a;
    border: none;
    border-radius: 9px;
    height: 30px;
    padding: 0 12px;
    font-size: 11.5px;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
  letter-spacing: 0px;
}

/* CSS for section section:Note */
.page-keamanan .note-container{
    padding: 0 20px 24px 20px;
  }
  .page-keamanan .note-card{
    padding: 14px 16px;
    gap: 8px;
  }
  .page-keamanan .note-header{
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 600;
    color: #64748b;
    text-transform: uppercase;
  }
  .page-keamanan .note-text{
    font-size: 12px;
    color: #475569;
    line-height: 19px;
    margin: 0;
  font-weight: 400;
  letter-spacing: 0px;
}
      `}</style>
      <section id="section-header">
        <div className="mobile-container header-container">
          <button className="back-btn">
            <img src="/images/90_5826.svg" alt="Back" />
          </button>
          <h1 className="page-title">Keamanan</h1>
        </div>
      </section>
      <section id="section-security-status">
        <div className="mobile-container security-status-container">
          <div className="blur-bg-1"></div>
          <div className="blur-bg-2"></div>
          <div className="status-card">
            <div className="status-header">
              <img src="/images/86697760dae97ae7b2ea08480b96c3af7fbf3034.png" alt="Lock Status" className="status-icon" />
              <div className="status-text">
                <span className="status-label">Status keamanan akun</span>
                <span className="status-value">Cukup aman</span>
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress-segment active"></div>
              <div className="progress-segment active"></div>
              <div className="progress-segment active"></div>
              <div className="progress-segment inactive"></div>
            </div>
            <p className="status-desc">Hubungkan <strong>aplikasi authenticator</strong> supaya akun kamu lebih aman.</p>
          </div>
        </div>
      </section>
      <section id="section-change-password">
        <div className="mobile-container change-password-container">
          <h2 className="section-title">Ubah kata sandi</h2>
          <div className="card">
            <div className="input-group">
              <label>Kata sandi lama</label>
              <div className="input-wrapper">
                <input type="password" value="••••••••••" readOnly />
                <img src="/images/90_5839.svg" alt="Show Password" />
              </div>
            </div>
            <div className="input-group">
              <label>Kata sandi baru</label>
              <div className="input-wrapper">
                <input type="password" placeholder="Masukkan kata sandi baru" />
                <img src="/images/90_5848.svg" alt="Show Password" />
              </div>
            </div>
            <div className="input-group">
              <label>Ulangi kata sandi baru</label>
              <div className="input-wrapper">
                <input type="password" placeholder="Ulangi kata sandi baru" />
                <img src="/images/90_5857.svg" alt="Show Password" />
              </div>
            </div>
            <p className="hint-text">Minimal 8 karakter, kombinasi huruf dan angka.</p>
            <button className="primary-btn">Simpan Kata Sandi</button>
            <p className="last-modified">Terakhir diubah 12 Okt 2026</p>
          </div>
        </div>
      </section>
      <section id="section-protection">
        <div className="mobile-container protection-container">
          <h2 className="section-title">Perlindungan</h2>
          <div className="card list-card">
            <div className="list-item">
              <div className="item-icon">
                <img src="/images/90_5892.svg" alt="Hide Balance" />
              </div>
              <div className="item-text">
                <span className="item-title">Sembunyikan saldo</span>
                <span className="item-desc">Saldo disamarkan di beranda</span>
              </div>
              <div className="toggle-switch">
                <div className="toggle-knob"></div>
              </div>
            </div>
            <div className="list-item">
              <div className="item-icon">
                <img src="/images/90_5904.svg" alt="Hide Username" />
              </div>
              <div className="item-text">
                <span className="item-title">Sembunyikan username</span>
                <span className="item-desc">Tampil lo***um di ulasan publik</span>
              </div>
              <div className="toggle-switch active">
                <div className="toggle-knob"></div>
              </div>
            </div>
            <div className="list-item">
              <div className="item-icon">
                <img src="/images/90_5916.svg" alt="Authenticator" />
              </div>
              <div className="item-text">
                <span className="item-title">Authenticator</span>
                <span className="item-desc">Belum terhubung</span>
              </div>
              <button className="secondary-btn">Hubungkan</button>
            </div>
          </div>
        </div>
      </section>
      <section id="section-note">
        <div className="mobile-container note-container">
          <div className="card note-card">
            <div className="note-header">
              <img src="/images/90_5929.svg" alt="Info" />
              <span>Catatan</span>
            </div>
            <p className="note-text">Lorem tidak pernah meminta kata sandi, PIN, atau kode OTP kamu lewat chat, telepon, maupun email.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
