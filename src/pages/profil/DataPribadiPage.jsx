export default function DataPribadiPage() {
  return (
    <div className="page page-data-pribadi">
      <style>{`
/* ---- global (scoped under .page-data-pribadi) ---- */
.page-data-pribadi{
    font-family: 'Noto Sans', sans-serif;
    margin: 0;
    padding: 0;
    background-color: #f5f7fa;
    background-image: linear-gradient(90deg, #e2e8f0 0, #e2e8f0 calc(50% - 206px), #f5f7fa calc(50% - 206px), #f5f7fa calc(50% + 206px), #e2e8f0 calc(50% + 206px));
    color: #0f172a;
    -webkit-font-smoothing: antialiased;
}
.page-data-pribadi *{
    box-sizing: border-box;
  font-weight: 700;
}
.page-data-pribadi section{
    max-width: 412px;
    margin: 0 auto;
    background-color: #f5f7fa;
    position: relative;
}
.page-data-pribadi #section-delete-account{
    padding-bottom: 120px;
}
.page-data-pribadi .section-title{
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
    margin: 16px 20px 8px;
}
.page-data-pribadi .section-subtitle{
    font-size: 12px;
    color: #64748b;
    margin: 0 20px 12px;
    line-height: 17px;
  font-weight: 400;
}
.page-data-pribadi .card{
    background-color: #ffffff;
    border-radius: 20px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    margin: 0 20px 14px;
    padding: 20px 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}
.page-data-pribadi .form-group{
    display: flex;
    flex-direction: column;
    gap: 6px;
}
.page-data-pribadi .form-label{
    font-size: 12px;
    color: #475569;
  font-weight: 600;
}
.page-data-pribadi .input-box{
    background-color: #f1f5f9;
    border-radius: 12px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 48px;
}
.page-data-pribadi .input-box.white-bg{
    background-color: #f8fafc;
}
.page-data-pribadi .input-content{
    display: flex;
    align-items: center;
    gap: 2px;
}
.page-data-pribadi .input-text{
    font-size: 14px;
    color: #0f172a;
    font-weight: 400;
    line-height: 19.07px;
}
.page-data-pribadi .input-text.muted{
    color: #64748b;
}
.page-data-pribadi .input-text.placeholder{
    color: #94a3b8;
  font-weight: 400;
}
.page-data-pribadi #section-profile .section-subtitle{
    font-size: 13px;
    line-height: 20px;
}
.page-data-pribadi .sntr-inline-input::placeholder{
    color: #94a3b8;
    opacity: 1;
    font-weight: 400;
}
.page-data-pribadi .icon{
    display: flex;
    align-items: center;
    justify-content: center;
}
/* ---- sections (scoped under .page-data-pribadi) ---- */

/* CSS for section section:Header */
.page-data-pribadi #section-header .header{
    display: flex;
    align-items: center;
    padding: 12px 16px;
    height: 60px;
    gap: 12px;
}
.page-data-pribadi #section-header .back-btn{
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background-color: #ffffff;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
}
.page-data-pribadi #section-header .header-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
}

/* CSS for section section:Profile */
.page-data-pribadi #section-profile .profile-card{
    padding-top: 26px;
}
.page-data-pribadi #section-profile .profile-info{
    display: flex;
    align-items: center;
    gap: 14px;
}
.page-data-pribadi #section-profile .profile-photo{
    width: 68px;
    height: 68px;
    border-radius: 34px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}
.page-data-pribadi #section-profile .photo-text{
    font-size: 11px;
    font-weight: 600;
    line-height: 14.98px;
    color: #94a3b8;
}
.page-data-pribadi #section-profile .edit-icon{
    position: absolute;
    bottom: 0;
    right: 0;
    width: 26px;
    height: 26px;
    border-radius: 13px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border: 2px solid #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
}
.page-data-pribadi #section-profile .profile-details{
    display: flex;
    flex-direction: column;
    gap: 2px;
}
.page-data-pribadi #section-profile .profile-name{
    font-size: 16px;
    font-weight: 700;
    line-height: 21.79px;
    color: #0f172a;
}
.page-data-pribadi #section-profile .profile-phone, .page-data-pribadi #section-profile .profile-date{
    font-size: 12px;
    color: #64748b;
  font-weight: 400;
}
.page-data-pribadi #section-profile .profile-progress{
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
}
.page-data-pribadi #section-profile .progress-header{
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.page-data-pribadi #section-profile .progress-label{
    font-size: 12px;
    color: #475569;
    line-height: 16.34px;
  font-weight: 600;
}
.page-data-pribadi #section-profile .progress-value{
    font-size: 13px;
    font-weight: 900;
    line-height: 17.71px;
    color: #0f172a;
}
.page-data-pribadi #section-profile .progress-bar-bg{
    height: 8px;
    background-color: #f1f5f9;
    border-radius: 4px;
    overflow: hidden;
}
.page-data-pribadi #section-profile .progress-bar-fill{
    height: 100%;
    background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border-radius: 4px;
}
.page-data-pribadi #section-profile .progress-desc{
    font-size: 11.5px;
    color: #64748b;
    line-height: 15.66px;
  font-weight: 400;
}

/* CSS for section section:AccountInfo */
.page-data-pribadi #section-account-info .input-prefix{
    color: #94a3b8;
    font-size: 14px;
  font-weight: 600;
}
.page-data-pribadi #section-account-info .input-actions{
    display: flex;
    align-items: center;
    gap: 8px;
}
.page-data-pribadi #section-account-info .badge-verified{
    background-color: #f0fdf4;
    color: #16a34a;
    font-size: 10px;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 11px;
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
}
.page-data-pribadi #section-account-info .info-alert{
    background-color: #f8fafc;
    border-radius: 12px;
    padding: 10px 12px;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-top: -6px;
}
.page-data-pribadi #section-account-info .info-text{
    font-size: 11px;
    color: #64748b;
    line-height: 16px;
  font-weight: 400;
}

/* CSS for section section:PersonalData */
.page-data-pribadi #section-personal-data .toggle-group{
    display: flex;
    background-color: #f1f5f9;
    border-radius: 12px;
    padding: 4px;
    height: 48px;
}
.page-data-pribadi #section-personal-data .toggle-option{
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    line-height: 17.71px;
    color: #64748b;
    border-radius: 9px;
    cursor: pointer;
  font-weight: 600;
}
.page-data-pribadi #section-personal-data .toggle-option.active{
    background-color: #ffffff;
    color: #0f172a;
    font-weight: 600;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.1);
  font-size: 13px;
}
.page-data-pribadi #section-personal-data .input-box.select-trigger{
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
.page-data-pribadi #section-personal-data .select-trigger .icon img{
    transition: transform 0.18s ease;
}
.page-data-pribadi #section-personal-data .select-trigger.open .icon img{
    transform: rotate(180deg);
}
.page-data-pribadi #section-personal-data .occupation-list{
    background-color: #ffffff;
    border-radius: 12px;
    padding: 4px 6px;
    box-shadow: 0px 0px 0px 1px #e2e8f0, 0px 8px 24px 0px rgba(15, 23, 42, 0.12);
    display: flex;
    flex-direction: column;
    max-height: 256px;
    overflow-y: auto;
}
.page-data-pribadi #section-personal-data .occupation-option{
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 0 10px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 400;
    color: #0f172a;
    cursor: pointer;
}
.page-data-pribadi #section-personal-data .occupation-option:hover,
.page-data-pribadi #section-personal-data .occupation-option.active{
    background-color: #f1f5f9;
    font-weight: 600;
}

/* CSS for section section:ShippingAddress */
.page-data-pribadi #section-shipping-address .form-row{
    display: flex;
    justify-content: space-between;
}
.page-data-pribadi #section-shipping-address .textarea-box{
    background-color: #f1f5f9;
    border-radius: 12px;
    padding: 12px 14px;
    font-size: 14px;
    color: #0f172a;
    font-weight: 400;
    min-height: 84px;
    line-height: 1.4;
}
.page-data-pribadi #section-shipping-address .input-helper{
    font-size: 11px;
    color: #94a3b8;
    margin-top: -2px;
    line-height: 16px;
  font-weight: 400;
}
.page-data-pribadi #section-shipping-address .input-box.select-trigger{
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
.page-data-pribadi #section-shipping-address .input-box.select-trigger.disabled{
    cursor: default;
}
.page-data-pribadi #section-shipping-address .select-trigger .input-text{
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.page-data-pribadi #section-shipping-address .select-trigger .icon{
    flex-shrink: 0;
    margin-left: 8px;
}
.page-data-pribadi #section-shipping-address .select-trigger .icon img{
    transition: transform 0.18s ease;
}
.page-data-pribadi #section-shipping-address .select-trigger.open .icon img{
    transform: rotate(180deg);
}
.page-data-pribadi #section-shipping-address .region-list{
    background-color: #ffffff;
    border-radius: 12px;
    padding: 4px 6px;
    box-shadow: 0px 0px 0px 1px #e2e8f0, 0px 8px 24px 0px rgba(15, 23, 42, 0.12);
    display: flex;
    flex-direction: column;
    max-height: 256px;
    overflow-y: auto;
}
.page-data-pribadi #section-shipping-address .region-option{
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 0 10px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 400;
    color: #0f172a;
    cursor: pointer;
}
.page-data-pribadi #section-shipping-address .region-option:hover,
.page-data-pribadi #section-shipping-address .region-option.active{
    background-color: #f1f5f9;
    font-weight: 600;
}

/* CSS for section section:Note */
.page-data-pribadi #section-note .note-card{
    padding: 16px;
    gap: 10px;
}
.page-data-pribadi #section-note .note-header{
    display: flex;
    align-items: center;
    gap: 8px;
}
.page-data-pribadi #section-note .note-title{
    font-size: 11px;
    font-weight: 700;
    color: #64748b;
  letter-spacing: 0.6px;
}
.page-data-pribadi #section-note .note-text{
    font-size: 12px;
    color: #475569;
    line-height: 19px;
    padding-left: 24px;
  font-weight: 400;
}

/* CSS for section section:DeleteAccount */
.page-data-pribadi #section-delete-account .delete-card{
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
}
.page-data-pribadi #section-delete-account .delete-info{
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
}
.page-data-pribadi #section-delete-account .delete-title{
    font-size: 13px;
    font-weight: 700;
    line-height: 17.71px;
    color: #dc2626;
}
.page-data-pribadi #section-delete-account .delete-desc{
    font-size: 11.5px;
    color: #64748b;
    line-height: 16px;
  font-weight: 400;
}
.page-data-pribadi #section-delete-account .btn-delete{
    background-color: #fef2f2;
    color: #dc2626;
    font-size: 12px;
    font-weight: 700;
    border: none;
    border-radius: 10px;
    padding: 8px 14px;
    cursor: pointer;
}

/* CSS for section section:Footer */
.page-data-pribadi #section-footer .bottom-bar{
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 412px;
    background-color: #ffffff;
    padding: 22px 20px 28px;
    box-shadow: 0px -6px 20px 0px rgba(15, 23, 42, 0.06);
    z-index: 10;
}
.page-data-pribadi #section-footer .btn-primary{
    width: 100%;
    height: 52px;
    border-radius: 14px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    border: none;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}
      `}</style>
      <section id="section-header">
          <header className="header">
              <button className="back-btn">
                  <img src="/images/83_3412.svg" alt="Back" />
              </button>
              <h1 className="header-title">Data pribadi</h1>
          </header>
      </section>
      <section id="section-profile">
          <div className="section-subtitle" style={{ marginTop: '4px' }}>Pastikan data kamu sesuai dengan identitas asli.</div>
          <div className="card profile-card">
              <div className="profile-info">
                  <div className="profile-photo">
                      <span className="photo-text">Foto</span>
                      <div className="edit-icon">
                          {/* merged image */}
                          <img src="/images/83_3440.svg" alt="Edit" style={{ position: 'absolute' }} />
                      </div>
                  </div>
                  <div className="profile-details">
                      <div className="profile-name">Lorem Ipsum</div>
                      <div className="profile-phone">Ponsel 0812*****18</div>
                      <div className="profile-date">Bergabung 12 Jan 2026</div>
                  </div>
              </div>
              <div className="profile-progress">
                  <div className="progress-header">
                      <span className="progress-label">Kelengkapan profil</span>
                      <span className="progress-value">85%</span>
                  </div>
                  <div className="progress-bar-bg">
                      <div className="progress-bar-fill" style={{ width: '85%' }}></div>
                  </div>
                  <div className="progress-desc">Lengkapi pekerjaan untuk menyelesaikan profil kamu.</div>
              </div>
          </div>
      </section>
      <section id="section-account-info">
          <div className="section-title">Informasi akun</div>
          <div className="card">
              <div className="form-group">
                  <div className="form-label">Username</div>
                  <div className="input-box white-bg">
                      <div className="input-content">
                          <span className="input-prefix">@</span>
                          <span className="input-text muted">loremipsum</span>
                      </div>
                      <div className="icon"><img src="/images/83_3453.svg" alt="Copy" /></div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Nama lengkap</div>
                  <div className="input-box white-bg">
                      <div className="input-content">
                          <span className="input-text muted">Lorem Ipsum</span>
                      </div>
                      <div className="icon"><img src="/images/83_3462.svg" alt="Copy" /></div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Email</div>
                  <div className="input-box white-bg">
                      <div className="input-content">
                          <span className="input-text muted">lorem@mail.com</span>
                      </div>
                      <div className="input-actions">
                          <div className="badge-verified">
                              <img src="/images/83_3473.svg" alt="Verified" />
                              <span>Tidak bisa diubah</span>
                          </div>
                          <div className="icon"><img src="/images/83_3476.svg" alt="Copy" /></div>
                      </div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Nomor HP</div>
                  <div className="input-box white-bg">
                      <div className="input-content">
                          <span className="input-text muted">+62 812 3456 7890</span>
                      </div>
                      <div className="input-actions">
                          <div className="badge-verified">
                              <img src="/images/83_3487.svg" alt="Verified" />
                              <span>Tidak bisa diubah</span>
                          </div>
                          <div className="icon"><img src="/images/83_3490.svg" alt="Copy" /></div>
                      </div>
                  </div>
              </div>
              <div className="info-alert">
                  <div className="icon" style={{ marginTop: '2px' }}><img src="/images/83_3495.svg" alt="Info" /></div>
                  <div className="info-text">Username, nama lengkap, email, dan nomor HP tidak bisa diubah. Hubungi CS kalau ada data yang salah.</div>
              </div>
          </div>
      </section>
      <section id="section-personal-data">
          <div className="section-title">Data diri</div>
          <div className="card">
              <div className="form-group">
                  <div className="form-label">Tanggal lahir</div>
                  <div className="input-box">
                      <span className="input-text">14 Agustus 1998</span>
                      <div className="icon"><img src="/images/83_3509.svg" alt="Calendar" /></div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Jenis kelamin</div>
                  <div className="toggle-group">
                      <div className="toggle-option active">Laki-laki</div>
                      <div className="toggle-option">Perempuan</div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Pekerjaan</div>
                  <div className="input-box">
                      <span className="input-text placeholder">Pilih pekerjaan</span>
                      <div className="icon"><img src="/images/83_3526.svg" alt="Dropdown" /></div>
                  </div>
              </div>
          </div>
      </section>
      <section id="section-shipping-address">
          <div className="section-title">Alamat pengiriman</div>
          <div className="section-subtitle">Dipakai untuk mengirim hadiah fisik, misalnya dari Lucky Draw.</div>
          <div className="card">
              <div className="form-group">
                  <div className="form-label">Nama penerima</div>
                  <div className="input-box">
                      <span className="input-text">Lorem Ipsum</span>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Nomor HP penerima</div>
                  <div className="input-box">
                      <span className="input-text">+62 812 3456 7890</span>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Provinsi</div>
                  <div className="input-box">
                      <span className="input-text placeholder">Pilih provinsi</span>
                      <div className="icon"><img src="/images/83_3551.svg" alt="Dropdown" /></div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Kota / kabupaten</div>
                  <div className="input-box">
                      <span className="input-text placeholder">Pilih kota / kabupaten</span>
                      <div className="icon"><img src="/images/83_3559.svg" alt="Dropdown" /></div>
                  </div>
              </div>
              <div className="form-row">
                  <div className="form-group" style={{ width: '198px' }}>
                      <div className="form-label">Kecamatan</div>
                      <div className="input-box">
                          <span className="input-text placeholder">Pilih kecamatan</span>
                          <div className="icon"><img src="/images/83_3569.svg" alt="Dropdown" /></div>
                      </div>
                  </div>
                  <div className="form-group" style={{ width: '132px' }}>
                      <div className="form-label">Kode pos</div>
                      <div className="input-box">
                          <span className="input-text placeholder">Kode pos</span>
                      </div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Kelurahan</div>
                  <div className="input-box">
                      <span className="input-text placeholder">Pilih kelurahan</span>
                      <div className="icon"><img src="/images/83_3583.svg" alt="Dropdown" /></div>
                  </div>
              </div>
              <div className="form-group">
                  <div className="form-label">Alamat lengkap</div>
                  <div className="textarea-box">
                      Jl. Lorem Ipsum No. 12, RT 004 / RW 002, gedung atau rumah warna putih
                  </div>
                  <div className="input-helper">Tulis nama jalan, nomor rumah, RT/RW, dan nama gedung kalau ada.</div>
              </div>
              <div className="form-group">
                  <div className="form-label">Patokan (opsional)</div>
                  <div className="input-box">
                      <span className="input-text placeholder">Contoh: dekat minimarket</span>
                  </div>
              </div>
          </div>
      </section>
      <section id="section-note">
          <div className="card note-card">
              <div className="note-header">
                  <div className="icon"><img src="/images/83_3602.svg" alt="Note" /></div>
                  <span className="note-title">Catatan</span>
              </div>
              <div className="note-text">Nama lengkap dipakai untuk mencocokkan nama pemilik rekening saat tarik dana. Data kamu hanya dipakai di dalam aplikasi Lorem dan tidak dibagikan ke pihak lain.</div>
          </div>
      </section>
      <section id="section-delete-account">
          <div className="card delete-card">
              <div className="delete-info">
                  <div className="delete-title">Hapus akun</div>
                  <div className="delete-desc">Semua data, saldo, dan riwayat akan dihapus permanen.</div>
              </div>
              <button className="btn-delete">Hapus</button>
          </div>
      </section>
      <section id="section-footer">
          <div className="bottom-bar">
              <button className="btn-primary">Simpan Perubahan</button>
          </div>
      </section>
    </div>
  );
}
