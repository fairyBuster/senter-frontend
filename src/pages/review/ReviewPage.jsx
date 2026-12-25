import BannerUlasan from '../../components/paket/BannerUlasan.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import { avatarDataUri } from '../../lib/avatar.js';

const mockAvatar = (seed) => ({
  backgroundImage: `url("${avatarDataUri(seed)}")`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
});

export default function ReviewPage() {
  return (
    <div className="page page-review">
      <style>{`
/* ---- global (scoped under .page-review) ---- */
.page-review{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  /* Outer frame #e5e5e5, but keep the centered 412px column #f5f7fa all the
     way to the bottom so the area below the review list isn't a gray block. */
  background-color: #e5e5e5;
  background-image: linear-gradient(90deg, #e5e5e5 calc(50% - 206px), #f5f7fa calc(50% - 206px), #f5f7fa calc(50% + 206px), #e5e5e5 calc(50% + 206px));
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.page-review *{
  box-sizing: border-box;
  font-size: 12px;
  font-weight: 700;
}
.page-review .section-container{
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
  width: 100%;
}
.page-review h1, .page-review h2, .page-review h3, .page-review p{
  margin: 0;
}
/* ---- sections (scoped under .page-review) ---- */

/* CSS for section section:Header */
.page-review .app-header{
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  /* Extra right padding keeps the Tulis button clear of the refresh button. */
  padding: 18px 60px 0 20px;
}
.page-review .header-titles{
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.page-review .header-titles h1{
  font-size: 22px;
  font-weight: 700;
  color: #0f172a;
  line-height: 29.96px;
}
.page-review .header-titles p{
  font-size: 12px;
  color: #64748b;
  font-weight: 400;
}
.page-review .btn-tulis{
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 18px;
  border: none;
  background: linear-gradient(90deg, #64748b 0%, #334155 45%, #0f172a 100%);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
}
.page-review .btn-tulis img{
  width: 14px;
  height: 14px;
}

/* CSS for section section:Hero */
.page-review .hero-content{
  width: 100%;
  padding: 25px 0 16px;
  display: flex;
  justify-content: center;
  overflow: hidden;
}
.page-review .hero-image{
  width: 108%;
  max-width: 443px;
  height: auto;
  object-fit: contain;
  margin-left: -4%;
}

/* CSS for section section:Tabs */
.page-review #section-tabs{
  padding-bottom: 15px;
}
.page-review .tabs-wrapper{
  display: flex;
  gap: 8px;
  padding: 0 20px;
  margin-bottom: 0;
}
.page-review .tab{
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  border-radius: 12px;
  cursor: pointer;
}
.page-review .tab.active{
  background-color: #0f172a;
  padding: 0 6px 0 14px;
}
.page-review .tab.inactive{
  background-color: #ffffff;
  padding: 0 6px 0 14px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
}
.page-review .tab.active .tab-label{
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
}
.page-review .tab.inactive .tab-label{
  color: #475569;
  font-size: 12px;
  font-weight: 700;
}
.page-review .tab-badge{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 24px;
  padding: 0 7px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 700;
  line-height: 13.62px;
}
.page-review .tab.active .tab-badge{
  background-color: rgba(255, 255, 255, 0.15);
  color: #ffffff;
}
.page-review .tab.inactive .tab-badge{
  background-color: #f1f5f9;
  color: #475569;
}

/* CSS for section section:Reviews */
.page-review #section-reviews{
  padding-bottom: 90px;
}
.page-review .reviews-list{
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 20px;
}
.page-review .review-card{
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0px 1px 4px 0px rgba(15, 23, 42, 0.1);
  display: flex;
  flex-direction: column;
}
.page-review .review-header{
  display: flex;
  align-items: center;
  padding: 14px 16px 20px;
  gap: 10px;
}
.page-review .avatar{
  width: 32px;
  height: 32px;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  flex-shrink: 0;
}
.page-review .user-meta{
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 4px;
}
.page-review .username{
  font-size: 12px;
  font-weight: 700;
  line-height: 16.34px;
  color: #0f172a;
}
.page-review .time{
  font-size: 10px;
  font-weight: 400;
  line-height: 13.62px;
  color: #94a3b8;
}
.page-review .stars{
  display: flex;
  gap: 2px;
}
.page-review .stars img{
  width: 12px;
  height: 12px;
}
.page-review .divider{
  height: 1px;
  background-color: #e2e8f0;
  margin: 0 16px;
}
.page-review .review-body{
  padding: 12px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.page-review .review-text{
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: #334155;
  max-width: 296px;
}
.page-review .review-photos{
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.page-review .photo-box{
  width: 72px;
  height: 72px;
  background-color: #eef2f7;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 10px;
  color: #94a3b8;
  font-weight: 600;
}
.page-review .review-tags{
  display: flex;
}
.page-review .tag{
  background-color: #f1f5f9;
  color: #475569;
  font-size: 10px;
  line-height: 13.62px;
  padding: 4px 8px;
  border-radius: 7px;
  font-weight: 700;
}
      `}</style>
      <section id="section-header" className="section-container">
        <header className="app-header">
          <div className="header-titles">
            <h1>Ulasan</h1>
            <p>Apa kata pengguna tentang Sentra.</p>
          </div>
          <button className="btn-tulis">
            <img src="/images/61_3911.svg" alt="Edit Icon" />
            <span>Tulis</span>
          </button>
        </header>
      </section>
      <section id="section-hero" className="section-container">
        <div className="hero-content">
          <BannerUlasan />
        </div>
      </section>
      <section id="section-tabs" className="section-container">
        <div className="tabs-wrapper">
          <div className="tab active">
            <span className="tab-label">Semua ulasan</span>
            <span className="tab-badge">1.240</span>
          </div>
          <div className="tab inactive">
            <span className="tab-label">Ulasan saya</span>
            <span className="tab-badge">2</span>
          </div>
        </div>
      </section>
      <section id="section-reviews" className="section-container">
        <div className="reviews-list">
    
          {/* Review 1 */}
          <article className="review-card">
            <div className="review-header">
              <div className="avatar" style={mockAvatar('loremipsum1')}></div>
              <div className="user-meta">
                <span className="username">@loremipsum1</span>
                <span className="time">2 hari lalu</span>
              </div>
              <div className="stars">
                <img src="/images/61_3946.svg" alt="star" />
                <img src="/images/61_3948.svg" alt="star" />
                <img src="/images/61_3950.svg" alt="star" />
                <img src="/images/61_3952.svg" alt="star" />
                <img src="/images/61_3954.svg" alt="star" />
              </div>
            </div>
            <div className="divider"></div>
            <div className="review-body">
              <p className="review-text">Fitur akun demonya membantu banget buat latihan sebelum paham pasar. Penjelasan grafiknya juga gampang diikuti.</p>
              <div className="review-photos">
                <div className="photo-box">Foto</div>
                <div className="photo-box">Foto</div>
                <div className="photo-box">Foto</div>
              </div>
              <div className="review-tags">
                <span className="tag">Judul</span>
              </div>
            </div>
          </article>

          {/* Review 2 */}
          <article className="review-card">
            <div className="review-header">
              <div className="avatar" style={mockAvatar('doloramet')}></div>
              <div className="user-meta">
                <span className="username">@doloramet</span>
                <span className="time">4 hari lalu</span>
              </div>
              <div className="stars">
                <img src="/images/61_3979.svg" alt="star" />
                <img src="/images/61_3981.svg" alt="star" />
                <img src="/images/61_3983.svg" alt="star" />
                <img src="/images/61_3985.svg" alt="star" />
                <img src="/images/61_3987.svg" alt="star" />
              </div>
            </div>
            <div className="divider"></div>
            <div className="review-body">
              <p className="review-text">Penjelasan Pengajar AI singkat dan jelas. Semoga topiknya terus ditambah.</p>
              <div className="review-photos">
                <div className="photo-box">Foto</div>
              </div>
              <div className="review-tags">
                <span className="tag">Judul</span>
              </div>
            </div>
          </article>

          {/* Review 3 */}
          <article className="review-card">
            <div className="review-header">
              <div className="avatar" style={mockAvatar('sitconsectetur')}></div>
              <div className="user-meta">
                <span className="username">@sitconsectetur</span>
                <span className="time">1 minggu lalu</span>
              </div>
              <div className="stars">
                <img src="/images/61_4008.svg" alt="star" />
                <img src="/images/61_4010.svg" alt="star" />
                <img src="/images/61_4012.svg" alt="star" />
                <img src="/images/61_4014.svg" alt="star" />
                <img src="/images/61_4016.svg" alt="star" />
              </div>
            </div>
            <div className="divider"></div>
            <div className="review-body">
              <p className="review-text">Tantangan harian bikin semangat buka aplikasi tiap hari, bonusnya juga lumayan buat latihan.</p>
              <div className="review-photos">
                <div className="photo-box">Foto</div>
                <div className="photo-box">Foto</div>
              </div>
              <div className="review-tags">
                <span className="tag">Judul</span>
              </div>
            </div>
          </article>

          {/* Review 4 */}
          <article className="review-card">
            <div className="review-header">
              <div className="avatar" style={mockAvatar('adipiscing')}></div>
              <div className="user-meta">
                <span className="username">@adipiscing</span>
                <span className="time">2 minggu lalu</span>
              </div>
              <div className="stars">
                <img src="/images/61_4039.svg" alt="star" />
                <img src="/images/61_4041.svg" alt="star" />
                <img src="/images/61_4043.svg" alt="star" />
                <img src="/images/61_4045.svg" alt="star" />
                <img src="/images/61_4047.svg" alt="star" />
              </div>
            </div>
            <div className="divider"></div>
            <div className="review-body">
              <p className="review-text">Tampilannya bersih dan enak dilihat. Menu-menunya gampang dicari.</p>
              <div className="review-photos">
                <div className="photo-box">Foto</div>
              </div>
              <div className="review-tags">
                <span className="tag">Judul</span>
              </div>
            </div>
          </article>

        </div>
      </section>
      <BottomNav />
    </div>
  );
}
