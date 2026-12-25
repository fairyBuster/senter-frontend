export default function UbahFotoProfilPage() {
  return (
    <div className="page page-ubah-foto-profil">
      <style>{`
/* ---- global (scoped under .page-ubah-foto-profil) ---- */
.page-ubah-foto-profil{
  --bg-main: #f5f7fa;
  --bg-card: #ffffff;
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --text-tertiary: #475569;
  --text-placeholder: #94a3b8;
  --border-color: #e2e8f0;
  --border-light: #f1f5f9;
  --border-avatar: #cbd5e1;
  --bg-input: #f8fafc;
  --bg-icon: #f1f5f9;
  --success-text: #16a34a;
  --success-bg: #f0fdf4;
  --danger-text: #dc2626;
  --danger-bg: #fef2f2;
  --overlay-bg: rgba(15, 23, 42, 0.45);
}

.page-ubah-foto-profil{
  font-family: 'Noto Sans', sans-serif;
  margin: 0 auto;
  padding: 0;
  max-width: 412px;
  background-color: var(--bg-main);
  position: relative;
  min-height: 100vh;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);
}

.page-ubah-foto-profil *{
  box-sizing: border-box;
}

.page-ubah-foto-profil h1, .page-ubah-foto-profil h2, .page-ubah-foto-profil h3, .page-ubah-foto-profil p{
  margin: 0;
}

.page-ubah-foto-profil button{
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
}
/* ---- sections (scoped under .page-ubah-foto-profil) ---- */

/* CSS for section section:Header */
.page-ubah-foto-profil #section-header{
  width: 100%;
}
.page-ubah-foto-profil .site-header{
  padding: 0 16px;
  height: 60px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-ubah-foto-profil .back-btn{
  width: 36px;
  height: 36px;
  background-color: var(--bg-card);
  border-radius: 10px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-ubah-foto-profil .page-title{
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

/* CSS for section section:Profile */
.page-ubah-foto-profil #section-profile{
  width: 100%;
  padding: 4px 46px 0;
}
.page-ubah-foto-profil .profile-container{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-ubah-foto-profil .subtitle{
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 20px;
  width: 100%;
  margin-bottom: 24px;
}
.page-ubah-foto-profil .profile-card{
  width: 100%;
  background-color: var(--bg-card);
  border-radius: 20px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  padding: 26px 16px;
}
.page-ubah-foto-profil .profile-header{
  display: flex;
  align-items: center;
  gap: 14px;
}
.page-ubah-foto-profil .profile-photo-wrapper{
  position: relative;
  width: 68px;
  height: 68px;
}
.page-ubah-foto-profil .profile-photo-placeholder{
  width: 100%;
  height: 100%;
  background-color: var(--bg-input);
  border: 1px solid var(--border-avatar);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--text-placeholder);
  font-size: 11px;
  font-weight: 600;
  line-height: 14.98px;
}
.page-ubah-foto-profil .camera-badge{
  position: absolute;
  bottom: 0;
  right: 0;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-ubah-foto-profil .profile-details{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-ubah-foto-profil .profile-name{
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2px;
}
.page-ubah-foto-profil .profile-member-no, .page-ubah-foto-profil .profile-join-date{
  font-size: 12px;
  color: var(--text-secondary);
}
.page-ubah-foto-profil .profile-progress{
  margin-top: 14px;
  border-top: 1px solid var(--border-color);
  padding-top: 14px;
}
.page-ubah-foto-profil .progress-labels{
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 12px;
}
.page-ubah-foto-profil .progress-title{
  color: var(--text-tertiary);
  font-weight: 600;
}
.page-ubah-foto-profil .progress-value{
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 900;
  line-height: 17.71px;
}
.page-ubah-foto-profil .progress-bar-bg{
  height: 8px;
  background-color: var(--border-light);
  border-radius: 4px;
  margin-bottom: 8px;
  overflow: hidden;
}
.page-ubah-foto-profil .progress-bar-fill{
  height: 100%;
  background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  border-radius: 4px;
}
.page-ubah-foto-profil .progress-helper{
  font-size: 11.5px;
  color: var(--text-secondary);
  line-height: 15.66px;
}

/* CSS for section section:AccountInfo */
.page-ubah-foto-profil #section-account-info{
  width: 100%;
  padding: 24px 46px 40px;
}
.page-ubah-foto-profil .account-info-container{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.page-ubah-foto-profil .section-title{
  width: 100%;
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16px;
}
.page-ubah-foto-profil .account-card{
  width: 100%;
  background-color: var(--bg-card);
  border-radius: 20px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.page-ubah-foto-profil .form-field{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-ubah-foto-profil .form-field label{
  font-size: 12px;
  color: var(--text-tertiary);
  font-weight: 600;
}
.page-ubah-foto-profil .input-wrapper{
  height: 48px;
  background-color: var(--bg-input);
  border-radius: 12px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-ubah-foto-profil .input-wrapper .prefix{
  color: var(--text-placeholder);
  font-size: 14px;
  font-weight: 600;
}
.page-ubah-foto-profil .input-wrapper .value{
  color: var(--text-secondary);
  font-size: 14px;
  flex: 1;
}
.page-ubah-foto-profil .status-badge{
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  height: 22px;
  border-radius: 11px;
  font-size: 10px;
  font-weight: 700;
}
.page-ubah-foto-profil .status-badge.verified{
  background-color: var(--success-bg);
  color: var(--success-text);
}
.page-ubah-foto-profil .icon-right{
  margin-left: auto;
}
.page-ubah-foto-profil .info-message{
  background-color: var(--bg-input);
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 8px;
}
.page-ubah-foto-profil .info-message p{
  font-size: 11px;
  color: var(--text-secondary);
  line-height: 16px;
}

/* CSS for section section:BottomSheet */
.page-ubah-foto-profil #section-bottom-sheet{
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 412px;
  height: 100vh;
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}
.page-ubah-foto-profil .overlay{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--overlay-bg);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}
.page-ubah-foto-profil .sheet-content{
  position: relative;
  background-color: var(--bg-card);
  border-radius: 24px 24px 0 0;
  padding: 10px 20px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0px -10px 30px 0px rgba(15, 23, 42, 0.18);
}
.page-ubah-foto-profil .drag-handle{
  width: 40px;
  height: 4px;
  background-color: var(--border-color);
  border-radius: 2px;
  margin-bottom: 14px;
}
.page-ubah-foto-profil .sheet-title{
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
}
.page-ubah-foto-profil .large-photo-placeholder{
  width: 88px;
  height: 88px;
  background-color: var(--bg-input);
  border: 1px dashed var(--border-avatar);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--text-placeholder);
  font-size: 11px;
  font-weight: 600;
  line-height: 14.98px;
  margin-bottom: 24px;
}
.page-ubah-foto-profil .sheet-options{
  width: 100%;
  display: flex;
  flex-direction: column;
}
.page-ubah-foto-profil .option-btn{
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  width: 100%;
  text-align: left;
  border-bottom: 1px solid var(--border-light);
}
.page-ubah-foto-profil .option-btn:last-child{
  border-bottom: none;
  margin-bottom: 16px;
}
.page-ubah-foto-profil .icon-wrapper{
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-ubah-foto-profil .icon-wrapper.bg-gray{
  background-color: var(--bg-icon);
}
.page-ubah-foto-profil .icon-wrapper.bg-red{
  background-color: var(--danger-bg);
}
.page-ubah-foto-profil .option-text{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.page-ubah-foto-profil .option-title{
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
}
.page-ubah-foto-profil .option-desc{
  font-size: 11.5px;
  color: var(--text-secondary);
}
.page-ubah-foto-profil .option-btn.danger .option-title{
  color: var(--danger-text);
}
.page-ubah-foto-profil .cancel-btn{
  width: 100%;
  height: 48px;
  background-color: var(--bg-icon);
  border-radius: 14px;
  font-size: 14px;
  font-weight: 700;
  color: #334155;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
}
      `}</style>
      <section id="section-header">
        <header className="site-header">
          <button className="back-btn">
            <img src="/images/84_3978.svg" alt="Back" />
          </button>
          <h1 className="page-title">Data pribadi</h1>
        </header>
      </section>
      <section id="section-profile">
        <div className="profile-container">
          <p className="subtitle">Pastikan data kamu sesuai dengan identitas asli.</p>
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-photo-wrapper">
                <div className="profile-photo-placeholder">Foto</div>
                <div className="camera-badge">
                  <img src="/images/84_4006.svg" alt="Camera" />
                </div>
              </div>
              <div className="profile-details">
                <h2 className="profile-name">Lorem Ipsum</h2>
                <p className="profile-member-no">No. Member LRM-204871</p>
                <p className="profile-join-date">Bergabung 12 Jan 2026</p>
              </div>
            </div>
            <div className="profile-progress">
              <div className="progress-labels">
                <span className="progress-title">Kelengkapan profil</span>
                <span className="progress-value">85%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '85%' }}></div>
              </div>
              <p className="progress-helper">Lengkapi pekerjaan untuk menyelesaikan profil kamu.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-account-info">
        <div className="account-info-container">
          <h3 className="section-title">Informasi akun</h3>
          <div className="account-card">
            <div className="form-field">
              <label>Username</label>
              <div className="input-wrapper">
                <span className="prefix">@</span>
                <span className="value">loremipsum</span>
                <img src="/images/84_4019.svg" alt="Lock" className="icon-right" />
              </div>
            </div>
            <div className="form-field">
              <label>Nama lengkap</label>
              <div className="input-wrapper">
                <span className="value">Lorem Ipsum</span>
                <img src="/images/84_4028.svg" alt="Lock" className="icon-right" />
              </div>
            </div>
            <div className="form-field">
              <label>Email</label>
              <div className="input-wrapper">
                <span className="value">lorem@mail.com</span>
                <div className="status-badge verified">
                  <img src="/images/84_4039.svg" alt="Verified" />
                  <span>Terverifikasi</span>
                </div>
                <img src="/images/84_4042.svg" alt="Lock" className="icon-right" />
              </div>
            </div>
            <div className="form-field">
              <label>Nomor HP</label>
              <div className="input-wrapper">
                <span className="value">+62 812 3456 7890</span>
                <div className="status-badge verified">
                  <img src="/images/84_4053.svg" alt="Verified" />
                  <span>Terverifikasi</span>
                </div>
                <img src="/images/84_4056.svg" alt="Lock" className="icon-right" />
              </div>
            </div>
            <div className="info-message">
              <img src="/images/84_4061.svg" alt="Info" />
              <p>Username, nama lengkap, email, dan nomor HP tidak bisa diubah. Hubungi CS kalau ada data yang salah.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="section-bottom-sheet">
        <div className="overlay"></div>
        <div className="sheet-content">
          <div className="drag-handle"></div>
          <h3 className="sheet-title">Ganti foto profil</h3>
          <div className="large-photo-placeholder">Foto</div>
    
          <div className="sheet-options">
            <button className="option-btn">
              <div className="icon-wrapper bg-gray">
                <img src="/images/84_4076.svg" alt="Camera" />
              </div>
              <div className="option-text">
                <span className="option-title">Ambil foto</span>
                <span className="option-desc">Pakai kamera HP kamu</span>
              </div>
            </button>
      
            <button className="option-btn">
              <div className="icon-wrapper bg-gray">
                <img src="/images/84_4086.svg" alt="Gallery" />
              </div>
              <div className="option-text">
                <span className="option-title">Pilih dari galeri</span>
                <span className="option-desc">Format JPG atau PNG, maks. 5 MB</span>
              </div>
            </button>
      
            <button className="option-btn danger">
              <div className="icon-wrapper bg-red">
                <img src="/images/84_4097.svg" alt="Delete" />
              </div>
              <div className="option-text">
                <span className="option-title">Hapus foto</span>
                <span className="option-desc">Kembali ke foto bawaan</span>
              </div>
            </button>
          </div>
    
          <button className="cancel-btn">Batal</button>
        </div>
      </section>
    </div>
  );
}
