export default function NotifikasiPage() {
  return (
    <div className="page page-notifikasi">
      <style>{`
/* ---- global (scoped under .page-notifikasi) ---- */
.page-notifikasi *{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page-notifikasi{
  font-family: 'Noto Sans', sans-serif;
  background-color: #f5f7fa;
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-notifikasi section{
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
  position: relative;
}
/* ---- sections (scoped under .page-notifikasi) ---- */

/* CSS for section section:Header */
.page-notifikasi #section-header{
    background-color: #ffffff;
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .page-notifikasi .header{
    display: flex;
    align-items: center;
    gap: 12px;
    height: 60px;
    padding: 0 16px;
    border-bottom: 1px solid #e5e9f0;
  }

  .page-notifikasi .back-button{
    background-color: #f1f5f9;
    border: none;
    border-radius: 10px;
    width: 36px;
    height: 36px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;
  }

  .page-notifikasi .back-button img{
    width: 18px;
    height: 18px;
    display: block;
  }

  .page-notifikasi .header-title{
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
  }

/* CSS for section section:Notifications */
.page-notifikasi .notifications-main{
    padding-bottom: 117px;
    display: flex;
    flex-direction: column;
  }

  /* Empty state: center "Belum ada notifikasi" in the area below the header */
  .page-notifikasi .notifications-main.is-empty,
  .page-notifikasi .notifications-main:has(> .sntr-empty){
    min-height: calc(100vh - 60px);
    min-height: calc(100dvh - 60px);
    padding-bottom: 0;
    justify-content: center;
    align-items: center;
  }

  .page-notifikasi .notifications-main > .sntr-empty{
    padding: 0 16px;
  }

  .page-notifikasi .date-group{
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .page-notifikasi .date-header{
    color: #94a3b8;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    padding: 18px 16px 12px 16px;
    margin: 0;
    letter-spacing: 0.4px;
  }

  .page-notifikasi .notification-list{
    background-color: #ffffff;
    border-radius: 16px;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
    margin: 0 16px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .page-notifikasi .notification-card{
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 12px;
    padding: 14px;
    position: relative;
    border-bottom: 1px solid #eef2f7;
  }

  .page-notifikasi .notification-card:last-child{
    border-bottom: none;
  }

  .page-notifikasi .notification-card.unread{
    background-color: #f5f8ff;
  }

  .page-notifikasi .card-icon{
    background-color: #ffffff;
    border: 1px solid #e5e9f0;
    border-radius: 12px;
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
  }

  .page-notifikasi .merged-icon{
    width: 22px;
    height: 22px;
    position: relative;
  }

  .page-notifikasi .card-content{
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex-grow: 1;
  }

  .page-notifikasi .card-title{
    color: #0f172a;
    font-size: 13px;
    font-weight: 700;
    line-height: 19px;
    margin: 0;
    padding-right: 14px;
  }

  .page-notifikasi .card-desc{
    color: #64748b;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    margin: 2px 0 0 0;
    padding-right: 8px;
  }

  .page-notifikasi .card-time{
    color: #94a3b8;
    font-size: 11px;
    margin-top: 4px;
    display: block;
  }

  .page-notifikasi .unread-dot{
    background-color: #2563eb;
    border-radius: 4px;
    width: 8px;
    height: 8px;
    position: absolute;
    top: 18px;
    right: 14px;
  }
      `}</style>
      <section id="section-header">
        <header className="header">
          <button className="back-button" aria-label="Go back">
            <img src="/images/21_1626.svg" alt="Back" />
          </button>
          <h1 className="header-title">Notifikasi</h1>
        </header>
      </section>
      <section id="section-notifications">
        <main className="notifications-main">
    
          {/* HARI INI Group */}
          <div className="date-group">
            <h2 className="date-header">HARI INI</h2>
            <div className="notification-list">
        
              {/* Card 1 */}
              <article className="notification-card unread">
                <div className="card-icon">
                  <div className="merged-icon">
                    {/* merged image */}
                    <img src="/images/21_1639.svg" alt="" style={{ position: 'absolute', left: '1.83px', top: '1.83px', width: '18.33px', height: '17.42px' }} />
                    <img src="/images/21_1641.svg" alt="" style={{ position: 'absolute', left: '1.83px', top: '1.83px', width: '18.33px', height: '17.42px' }} />
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Bonus tantangan masuk!</h3>
                  <p className="card-desc">Kamu dapat +Rp 500.000 saldo dari tantangan harian.</p>
                  <span className="card-time">10 menit lalu</span>
                </div>
                <div className="unread-dot"></div>
              </article>

              {/* Card 2 */}
              <article className="notification-card unread">
                <div className="card-icon">
                  <div className="merged-icon">
                    {/* merged image */}
                    <img src="/images/21_1654.svg" alt="" style={{ position: 'absolute', left: '2.75px', top: '3.67px', width: '16.5px', height: '14.67px' }} />
                    <img src="/images/21_1658.svg" alt="" style={{ position: 'absolute', left: '2.75px', top: '3.67px', width: '16.5px', height: '14.67px' }} />
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Review Anda sudah disetujui!</h3>
                  <p className="card-desc">Lihat postingan ulasan Anda yang sudah disetujui sekarang.</p>
                  <span className="card-time">2 jam lalu</span>
                </div>
                <div className="unread-dot"></div>
              </article>

              {/* Card 3 */}
              <article className="notification-card">
                <div className="card-icon">
                  <div className="merged-icon">
                    {/* merged image */}
                    <img src="/images/21_1673.svg" alt="" style={{ position: 'absolute', left: '2.75px', top: '6.42px', width: '16.5px', height: '9.17px' }} />
                    <img src="/images/21_1676.svg" alt="" style={{ position: 'absolute', left: '2.75px', top: '6.42px', width: '16.5px', height: '9.17px' }} />
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Isi ulang kamu sudah masuk!</h3>
                  <p className="card-desc">Saldo isi ulang kamu sekarang sudah bertambah +Rp 320.000.</p>
                  <span className="card-time">5 jam lalu</span>
                </div>
              </article>

            </div>
          </div>

          {/* KEMARIN Group */}
          <div className="date-group">
            <h2 className="date-header">KEMARIN</h2>
            <div className="notification-list">
        
              {/* Card 4 */}
              <article className="notification-card">
                <div className="card-icon">
                  <div className="merged-icon">
                    {/* merged image */}
                    <img src="/images/21_1692.svg" alt="" style={{ position: 'absolute', left: '1.83px', top: '3.67px', width: '18.33px', height: '14.67px' }} />
                    <img src="/images/21_1694.svg" alt="" style={{ position: 'absolute', left: '1.83px', top: '3.67px', width: '18.33px', height: '14.67px' }} />
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Penarikan kamu sudah berhasil!</h3>
                  <p className="card-desc">Ayo lihat penarikanmu hari ini, lalu buat ulasan baik dan dapatkan bonus dari setiap ulasan yang kamu buat.</p>
                  <span className="card-time">Kemarin, 14.20</span>
                </div>
              </article>

              {/* Card 5 */}
              <article className="notification-card">
                <div className="card-icon">
                  <div className="merged-icon">
                    {/* merged image */}
                    <img src="/images/21_1706.svg" alt="" style={{ position: 'absolute', left: '3.67px', top: '1.83px', width: '14.67px', height: '18.33px' }} />
                    <img src="/images/21_1708.svg" alt="" style={{ position: 'absolute', left: '3.67px', top: '1.83px', width: '14.67px', height: '18.33px' }} />
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">Login dari perangkat baru</h3>
                  <p className="card-desc">Akun kamu masuk dari Android di Jakarta. Bukan kamu? Segera ganti kata sandi.</p>
                  <span className="card-time">Kemarin, 09.05</span>
                </div>
              </article>

            </div>
          </div>

        </main>
      </section>
    </div>
  );
}
