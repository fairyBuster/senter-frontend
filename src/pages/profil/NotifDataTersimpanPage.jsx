export default function NotifDataTersimpanPage() {
  return (
    <div className="page page-notif-data-tersimpan">
      <style>{`
/* ---- global (scoped under .page-notif-data-tersimpan) ---- */
.page-notif-data-tersimpan{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  max-width: 412px;
  background-color: #f5f7fa;
  position: relative;
  min-height: 100vh;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-notif-data-tersimpan *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-notif-data-tersimpan) ---- */

/* CSS for section section:Header */
.page-notif-data-tersimpan #section-header{
  padding: 12px 16px;
  width: 100%;
}
.page-notif-data-tersimpan .header-container{
  display: flex;
  align-items: center;
  gap: 12px;
  height: 60px;
}
.page-notif-data-tersimpan .back-btn{
  width: 36px;
  height: 36px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}
.page-notif-data-tersimpan .page-title{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

/* CSS for section section:Profile */
.page-notif-data-tersimpan #section-profile{
  padding: 4px 46px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.page-notif-data-tersimpan .subtitle{
  font-size: 13px;
  line-height: 20px;
  color: #64748b;
  margin: 0 0 24px 0;
  text-align: left;
  width: 100%;
}
.page-notif-data-tersimpan .profile-card{
  background-color: #ffffff;
  border-radius: 20px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  width: 100%;
  padding: 26px 16px 16px;
  display: flex;
  flex-direction: column;
}
.page-notif-data-tersimpan .profile-top{
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}
.page-notif-data-tersimpan .profile-photo{
  width: 68px;
  height: 68px;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 34px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-shrink: 0;
}
.page-notif-data-tersimpan .photo-text{
  font-size: 11px;
  font-weight: 600;
  line-height: 14.98px;
  color: #94a3b8;
}
.page-notif-data-tersimpan .camera-icon{
  position: absolute;
  bottom: 0;
  right: -4px;
  width: 26px;
  height: 26px;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  border: 2px solid #ffffff;
  border-radius: 13px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-notif-data-tersimpan .profile-details{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-notif-data-tersimpan .profile-name{
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}
.page-notif-data-tersimpan .profile-member, .page-notif-data-tersimpan .profile-date{
  font-size: 12px;
  color: #64748b;
  margin: 0;
}
.page-notif-data-tersimpan .profile-progress{
  border-top: 1px solid #e2e8f0;
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.page-notif-data-tersimpan .progress-labels{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-notif-data-tersimpan .progress-title{
  font-size: 12px;
  color: #475569;
  font-weight: 600;
}
.page-notif-data-tersimpan .progress-percent{
  font-size: 13px;
  font-weight: 900;
  line-height: 17.71px;
  color: #0f172a;
}
.page-notif-data-tersimpan .progress-bar-bg{
  width: 100%;
  height: 8px;
  background-color: #f1f5f9;
  border-radius: 4px;
  overflow: hidden;
}
.page-notif-data-tersimpan .progress-bar-fill{
  width: 85%;
  height: 100%;
  background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  border-radius: 4px;
}
.page-notif-data-tersimpan .progress-desc{
  font-size: 11.5px;
  color: #64748b;
  margin: 0;
  line-height: 15.66px;
}

/* CSS for section section:AccountInfo */
.page-notif-data-tersimpan #section-account-info{
  padding: 16px 46px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.page-notif-data-tersimpan .section-title{
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 14px 0;
  text-align: left;
  width: 100%;
}
.page-notif-data-tersimpan .account-card{
  background-color: #ffffff;
  border-radius: 20px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  width: 100%;
  padding: 20px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-notif-data-tersimpan .form-group{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-notif-data-tersimpan .form-group label{
  font-size: 12px;
  color: #475569;
  font-weight: 600;
}
.page-notif-data-tersimpan .input-box{
  background-color: #f8fafc;
  border-radius: 12px;
  height: 48px;
  padding: 0 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-notif-data-tersimpan .input-value{
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 14px;
  color: #64748b;
}
.page-notif-data-tersimpan .at-symbol{
  color: #94a3b8;
  font-weight: 600;
}
.page-notif-data-tersimpan .input-actions{
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-notif-data-tersimpan .badge-verified{
  background-color: #f0fdf4;
  border-radius: 11px;
  height: 22px;
  padding: 0 8px;
  display: flex;
  align-items: center;
  gap: 4px;
}
.page-notif-data-tersimpan .badge-verified span{
  font-size: 10px;
  color: #16a34a;
  font-weight: 700;
}
.page-notif-data-tersimpan .info-box{
  background-color: #f8fafc;
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 4px;
}
.page-notif-data-tersimpan .info-box img{
  margin-top: 2px;
}
.page-notif-data-tersimpan .info-box p{
  font-size: 11px;
  color: #64748b;
  margin: 0;
  line-height: 16px;
}

/* CSS for section section:Modal */
.page-notif-data-tersimpan #section-modal{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-notif-data-tersimpan .modal-overlay{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}
.page-notif-data-tersimpan .modal-card{
  position: relative;
  background-color: #ffffff;
  border-radius: 24px;
  box-shadow: 0px 24px 48px 0px rgba(15, 23, 42, 0.3);
  width: 356px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 28px;
  z-index: 101;
}
.page-notif-data-tersimpan .modal-icon-container{
  margin-bottom: 22px;
}
.page-notif-data-tersimpan .modal-icon{
  width: 64px;
  height: 64px;
  background-color: #16a34a;
  border-radius: 32px;
  box-shadow: 0px 0px 0px 8px #f0fdf4;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-notif-data-tersimpan .modal-content{
  padding: 0 20px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
}
.page-notif-data-tersimpan .modal-title{
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 8px 0;
}
.page-notif-data-tersimpan .modal-desc{
  font-size: 12px;
  color: #64748b;
  margin: 0 0 24px 0;
  line-height: 18px;
}
.page-notif-data-tersimpan .modal-btn{
  width: 100%;
  height: 48px;
  background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  border-radius: 14px;
  border: none;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
}
      `}</style>
      <section id="section-header">
        <header className="header-container">
          <div className="back-btn">
            <img src="/images/84_3735.svg" alt="Back" />
          </div>
          <h1 className="page-title">Data pribadi</h1>
        </header>
      </section>
      <section id="section-profile">
        <p className="subtitle">Pastikan data kamu sesuai dengan identitas asli.</p>
        <div className="profile-card">
          <div className="profile-top">
            <div className="profile-photo">
              <span className="photo-text">Foto</span>
              <div className="camera-icon">
                <img src="/images/84_3763.svg" alt="Camera" />
              </div>
            </div>
            <div className="profile-details">
              <h2 className="profile-name">Lorem Ipsum</h2>
              <p className="profile-member">No. Member LRM-204871</p>
              <p className="profile-date">Bergabung 12 Jan 2026</p>
            </div>
          </div>
          <div className="profile-progress">
            <div className="progress-labels">
              <span className="progress-title">Kelengkapan profil</span>
              <span className="progress-percent">85%</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill"></div>
            </div>
            <p className="progress-desc">Lengkapi pekerjaan untuk menyelesaikan profil kamu.</p>
          </div>
        </div>
      </section>
      <section id="section-account-info">
        <h3 className="section-title">Informasi akun</h3>
        <div className="account-card">
    
          <div className="form-group">
            <label>Username</label>
            <div className="input-box">
              <div className="input-value">
                <span className="at-symbol">@</span>
                <span>loremipsum</span>
              </div>
              <img src="/images/84_3776.svg" alt="Lock" />
            </div>
          </div>
    
          <div className="form-group">
            <label>Nama lengkap</label>
            <div className="input-box">
              <div className="input-value">
                <span>Lorem Ipsum</span>
              </div>
              <img src="/images/84_3785.svg" alt="Lock" />
            </div>
          </div>
    
          <div className="form-group">
            <label>Email</label>
            <div className="input-box">
              <div className="input-value">
                <span>lorem@mail.com</span>
              </div>
              <div className="input-actions">
                <div className="badge-verified">
                  <img src="/images/84_3796.svg" alt="Check" />
                  <span>Terverifikasi</span>
                </div>
                <img src="/images/84_3799.svg" alt="Lock" />
              </div>
            </div>
          </div>
    
          <div className="form-group">
            <label>Nomor HP</label>
            <div className="input-box">
              <div className="input-value">
                <span>+62 812 3456 7890</span>
              </div>
              <div className="input-actions">
                <div className="badge-verified">
                  <img src="/images/84_3810.svg" alt="Check" />
                  <span>Terverifikasi</span>
                </div>
                <img src="/images/84_3813.svg" alt="Lock" />
              </div>
            </div>
          </div>
    
          <div className="info-box">
            <img src="/images/84_3818.svg" alt="Lock" />
            <p>Username, nama lengkap, email, dan nomor HP tidak bisa diubah. Hubungi CS kalau ada data yang salah.</p>
          </div>
    
        </div>
      </section>
      <section id="section-modal">
        <div className="modal-overlay"></div>
        <div className="modal-card">
          <div className="modal-icon-container">
            <div className="modal-icon">
              <img src="/images/84_3828.svg" alt="Success" />
            </div>
          </div>
          <div className="modal-content">
            <h2 className="modal-title">Data berhasil disimpan</h2>
            <p className="modal-desc">Perubahan data pribadi dan alamat pengiriman kamu sudah tersimpan.</p>
            <button className="modal-btn">Oke, Mengerti</button>
          </div>
        </div>
      </section>
    </div>
  );
}
