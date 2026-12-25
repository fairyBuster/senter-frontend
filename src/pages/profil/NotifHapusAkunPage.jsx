export default function NotifHapusAkunPage() {
  return (
    <div className="page page-notif-hapus-akun">
      <style>{`
/* ---- global (scoped under .page-notif-hapus-akun) ---- */
.page-notif-hapus-akun{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.page-notif-hapus-akun *{
  box-sizing: border-box;
}

.page-notif-hapus-akun p, .page-notif-hapus-akun h1, .page-notif-hapus-akun h2, .page-notif-hapus-akun h3, .page-notif-hapus-akun h4, .page-notif-hapus-akun h5, .page-notif-hapus-akun h6{
  margin: 0;
}

.page-notif-hapus-akun .app-section{
  width: 100%;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
}
/* ---- sections (scoped under .page-notif-hapus-akun) ---- */

/* CSS for section section:Header */
.page-notif-hapus-akun #section-header .header-container{
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 12px;
    gap: 4px;
  }
  .page-notif-hapus-akun #section-header .header-bar{
    display: flex;
    align-items: center;
    width: 412px;
    padding: 0 16px;
    gap: 12px;
    height: 60px;
  }
  .page-notif-hapus-akun #section-header .back-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: #ffffff;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    border: none;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;
  }
  .page-notif-hapus-akun #section-header .page-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-notif-hapus-akun #section-header .page-subtitle{
    width: 320px;
    color: #64748b;
    font-size: 13px;
    line-height: 20px;
  }

/* CSS for section section:Profile */
.page-notif-hapus-akun #section-profile .profile-container{
    display: flex;
    justify-content: center;
    padding-top: 4px;
  }
  .page-notif-hapus-akun #section-profile .profile-card{
    width: 320px;
    background-color: #ffffff;
    border-radius: 20px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    padding: 26px 16px 16px;
  }
  .page-notif-hapus-akun #section-profile .profile-top{
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .page-notif-hapus-akun #section-profile .profile-photo-wrapper{
    position: relative;
    width: 68px;
    height: 68px;
  }
  .page-notif-hapus-akun #section-profile .profile-photo{
    width: 100%;
    height: 100%;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 34px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-notif-hapus-akun #section-profile .profile-photo span{
    color: #94a3b8;
    font-size: 11px;
    font-weight: 600;
    line-height: 14.98px;
  }
  .page-notif-hapus-akun #section-profile .photo-badge{
    position: absolute;
    bottom: 0;
    right: 0;
    width: 26px;
    height: 26px;
    border: 2px solid #ffffff;
    border-radius: 13px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-notif-hapus-akun #section-profile .profile-info{
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .page-notif-hapus-akun #section-profile .profile-name{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-notif-hapus-akun #section-profile .profile-member, .page-notif-hapus-akun #section-profile .profile-join{
    font-size: 12px;
    color: #64748b;
  }
  .page-notif-hapus-akun #section-profile .profile-divider{
    height: 1px;
    background-color: #e2e8f0;
    margin: 16px 0;
  }
  .page-notif-hapus-akun #section-profile .profile-progress{
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .page-notif-hapus-akun #section-profile .progress-header{
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .page-notif-hapus-akun #section-profile .progress-label{
    font-size: 12px;
    color: #475569;
  font-weight: 600;
}
  .page-notif-hapus-akun #section-profile .progress-value{
    font-size: 13px;
    font-weight: 900;
    line-height: 17.71px;
    color: #0f172a;
  }
  .page-notif-hapus-akun #section-profile .progress-bar-bg{
    width: 100%;
    height: 8px;
    background-color: #f1f5f9;
    border-radius: 4px;
    overflow: hidden;
  }
  .page-notif-hapus-akun #section-profile .progress-bar-fill{
    width: 85%;
    height: 100%;
    background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border-radius: 4px;
  }
  .page-notif-hapus-akun #section-profile .progress-desc{
    font-size: 11.5px;
    color: #64748b;
    line-height: 15.66px;
  }

/* CSS for section section:AccountInfo */
.page-notif-hapus-akun #section-account-info .account-container{
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 4px;
    padding-bottom: 24px;
    gap: 4px;
  }
  .page-notif-hapus-akun #section-account-info .section-title{
    width: 320px;
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    padding-top: 16px;
    padding-bottom: 4px;
  }
  .page-notif-hapus-akun #section-account-info .account-card{
    width: 320px;
    background-color: #ffffff;
    border-radius: 20px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    padding: 20px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .page-notif-hapus-akun #section-account-info .info-group{
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .page-notif-hapus-akun #section-account-info .info-label{
    font-size: 12px;
    color: #475569;
  font-weight: 600;
}
  .page-notif-hapus-akun #section-account-info .info-box{
    background-color: #f8fafc;
    border-radius: 12px;
    height: 48px;
    padding: 0 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .page-notif-hapus-akun #section-account-info .info-value{
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 14px;
  }
  .page-notif-hapus-akun #section-account-info .text-muted{
    color: #94a3b8;
  font-weight: 600;
}
  .page-notif-hapus-akun #section-account-info .text-main{
    color: #64748b;
  font-size: 14px;
  font-weight: 400;
}
  .page-notif-hapus-akun #section-account-info .info-actions{
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .page-notif-hapus-akun #section-account-info .badge-verified{
    background-color: #f0fdf4;
    border-radius: 11px;
    height: 22px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .page-notif-hapus-akun #section-account-info .badge-verified span{
    color: #16a34a;
    font-size: 10px;
    font-weight: 700;
  }
  .page-notif-hapus-akun #section-account-info .footer-note{
    background-color: #f8fafc;
    border-radius: 12px;
    padding: 10px 12px;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-top: 4px;
  }
  .page-notif-hapus-akun #section-account-info .note-icon{
    margin-top: 2px;
  }
  .page-notif-hapus-akun #section-account-info .note-text{
    font-size: 11px;
    color: #64748b;
    line-height: 16px;
  }

/* CSS for section section:Modal */
.page-notif-hapus-akun .modal-section{
    max-width: 412px;
    margin: 0 auto;
    position: fixed;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    height: 100%;
    z-index: 100;
  }
  .page-notif-hapus-akun .modal-overlay{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(15, 23, 42, 0.45);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
  }
  .page-notif-hapus-akun .modal-dialog{
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 348px;
    background-color: #ffffff;
    border-radius: 24px;
    box-shadow: 0px 24px 48px 0px rgba(15, 23, 42, 0.3);
    padding: 24px 20px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .page-notif-hapus-akun .modal-icon{
    width: 60px;
    height: 60px;
    background-color: #fef2f2;
    border-radius: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-notif-hapus-akun .modal-title{
    font-size: 17px;
    font-weight: 700;
    color: #0f172a;
    margin-top: 12px;
    text-align: center;
  }
  .page-notif-hapus-akun .modal-desc{
    font-size: 13px;
    color: #64748b;
    text-align: center;
    line-height: 20px;
    margin-top: 4px;
    width: 240px;
  }
  .page-notif-hapus-akun .modal-list{
    width: 100%;
    background-color: #f8fafc;
    border-radius: 14px;
    padding: 20px 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
  }
  .page-notif-hapus-akun .list-item{
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .page-notif-hapus-akun .list-item .bullet{
    width: 6px;
    height: 6px;
    background-color: #dc2626;
    border-radius: 3px;
    flex-shrink: 0;
  }
  .page-notif-hapus-akun .list-item span{
    font-size: 12.5px;
    line-height: 18px;
    color: #334155;
  }
  .page-notif-hapus-akun .modal-checkbox{
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-top: 16px;
    width: 100%;
    cursor: pointer;
  }
  .page-notif-hapus-akun .checkbox-box{
    width: 20px;
    height: 20px;
    background-color: #0f172a;
    border-radius: 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .page-notif-hapus-akun .checkbox-text{
    font-size: 12px;
    color: #475569;
    line-height: 17px;
  }
  .page-notif-hapus-akun .modal-actions{
    display: flex;
    gap: 10px;
    width: 100%;
    margin-top: 20px;
  }
  .page-notif-hapus-akun .btn-cancel{
    flex: 1;
    height: 46px;
    background-color: #f1f5f9;
    border-radius: 14px;
    border: none;
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
    cursor: pointer;
  }
  .page-notif-hapus-akun .btn-delete{
    flex: 1;
    height: 46px;
    background-color: #dc2626;
    border-radius: 14px;
    border: none;
    font-size: 14px;
    font-weight: 700;
    color: #ffffff;
    box-shadow: 0px 8px 18px 0px rgba(220, 38, 38, 0.25);
    cursor: pointer;
  }
      `}</style>
      <section id="section-header" className="app-section">
        <div className="header-container">
          <div className="header-bar">
            <button className="back-btn">
              <img src="/images/85_4239.svg" alt="Back" />
            </button>
            <h1 className="page-title">Data pribadi</h1>
          </div>
          <p className="page-subtitle">Pastikan data kamu sesuai dengan identitas asli.</p>
        </div>
      </section>
      <section id="section-profile" className="app-section">
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-top">
              <div className="profile-photo-wrapper">
                <div className="profile-photo">
                  <span>Foto</span>
                </div>
                <div className="photo-badge">
                  <img src="/images/85_4267.svg" alt="Edit" />
                </div>
              </div>
              <div className="profile-info">
                <h2 className="profile-name">Lorem Ipsum</h2>
                <p className="profile-member">No. Member LRM-204871</p>
                <p className="profile-join">Bergabung 12 Jan 2026</p>
              </div>
            </div>
            <div className="profile-divider"></div>
            <div className="profile-progress">
              <div className="progress-header">
                <span className="progress-label">Kelengkapan profil</span>
                <span className="progress-value">85%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill"></div>
              </div>
              <p className="progress-desc">Lengkapi pekerjaan untuk menyelesaikan profil<br />kamu.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-account-info" className="app-section">
        <div className="account-container">
          <h3 className="section-title">Informasi akun</h3>
          <div className="account-card">
      
            {/* Username */}
            <div className="info-group">
              <label className="info-label">Username</label>
              <div className="info-box">
                <div className="info-value">
                  <span className="text-muted">@</span>
                  <span className="text-main">loremipsum</span>
                </div>
                <img src="/images/85_4280.svg" alt="Copy" />
              </div>
            </div>

            {/* Nama lengkap */}
            <div className="info-group">
              <label className="info-label">Nama lengkap</label>
              <div className="info-box">
                <div className="info-value">
                  <span className="text-main">Lorem Ipsum</span>
                </div>
                <img src="/images/85_4289.svg" alt="Lock" />
              </div>
            </div>

            {/* Email */}
            <div className="info-group">
              <label className="info-label">Email</label>
              <div className="info-box">
                <div className="info-value">
                  <span className="text-main">lorem@mail.com</span>
                </div>
                <div className="info-actions">
                  <div className="badge-verified">
                    <img src="/images/85_4300.svg" alt="Check" />
                    <span>Terverifikasi</span>
                  </div>
                  <img src="/images/85_4303.svg" alt="Lock" />
                </div>
              </div>
            </div>

            {/* Nomor HP */}
            <div className="info-group">
              <label className="info-label">Nomor HP</label>
              <div className="info-box">
                <div className="info-value">
                  <span className="text-main">+62 812 3456 7890</span>
                </div>
                <div className="info-actions">
                  <div className="badge-verified">
                    <img src="/images/85_4314.svg" alt="Check" />
                    <span>Terverifikasi</span>
                  </div>
                  <img src="/images/85_4317.svg" alt="Lock" />
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="footer-note">
              <img src="/images/85_4322.svg" alt="Lock" className="note-icon" />
              <p className="note-text">Username, nama lengkap, email, dan nomor HP tidak bisa diubah. Hubungi CS kalau ada data yang salah.</p>
            </div>

          </div>
        </div>
      </section>
      <section id="section-modal" className="modal-section">
        <div className="modal-overlay"></div>
        <div className="modal-dialog">
          <div className="modal-icon">
            <img src="/images/85_4330.svg" alt="Warning" />
          </div>
          <h2 className="modal-title">Hapus akun permanen?</h2>
          <p className="modal-desc">Akun yang sudah dihapus tidak bisa dikembalikan. Yang akan hilang:</p>
    
          <div className="modal-list">
            <div className="list-item">
              <div className="bullet"></div>
              <span>Saldo demo dan semua posisi</span>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <span>Riwayat transaksi dan ulasan</span>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <span>Poin, rank, dan bonus absen</span>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <span>Komisi dari teman yang diundang</span>
            </div>
          </div>

          <label className="modal-checkbox">
            <div className="checkbox-box">
              <img src="/images/85_4351.svg" alt="Checked" />
            </div>
            <span className="checkbox-text">Saya mengerti semua data akan dihapus permanen.</span>
          </label>

          <div className="modal-actions">
            <button className="btn-cancel">Batal</button>
            <button className="btn-delete">Ya, Hapus</button>
          </div>
        </div>
      </section>
    </div>
  );
}
