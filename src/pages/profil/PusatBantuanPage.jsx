export default function PusatBantuanPage() {
  return (
    <div className="page page-pusat-bantuan">
      <style>{`
/* ---- global (scoped under .page-pusat-bantuan) ---- */
.page-pusat-bantuan{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f5f7fa;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page-pusat-bantuan *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-pusat-bantuan) ---- */

/* CSS for section section:FAQ */
.page-pusat-bantuan #section-faq{
    display: flex;
    justify-content: center;
    width: 100%;
    min-height: 100vh;
    background-color: #f5f7fa;
  }

  .page-pusat-bantuan .faq-container{
    width: 100%;
    max-width: 412px;
    background-color: #f5f7fa;
    position: relative;
    padding: 56px 20px 72px;
  }

  .page-pusat-bantuan .back-button{
    position: absolute;
    top: 12px;
    left: 16px;
    width: 36px;
    height: 36px;
    background-color: #ffffff;
    border-radius: 10px;
    box-shadow: 0px 2px 8px 0px rgba(15, 23, 42, 0.12);
    display: flex;
    justify-content: center;
    align-items: center;
    border: none;
    cursor: pointer;
    padding: 0;
    z-index: 10;
  }

  .page-pusat-bantuan .back-button img{
    width: 18px;
    height: 18px;
  }

  .page-pusat-bantuan .faq-header{
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 12px;
  }

  .page-pusat-bantuan .faq-label{
    color: #2563eb;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }

  .page-pusat-bantuan .faq-title{
    color: #0f172a;
    font-size: 26px;
    font-weight: 700;
    margin: 0;
    line-height: 34px;
  }

  .page-pusat-bantuan .text-blue{
    color: #2563eb;
  }

  .page-pusat-bantuan .faq-list{
    display: flex;
    flex-direction: column;
  }

  .page-pusat-bantuan .faq-item{
    display: flex;
    flex-direction: row;
    gap: 16px;
    padding: 20px 0;
    border-bottom: 1px solid #e8edf3;
  }

  .page-pusat-bantuan .faq-item:last-child{
    border-bottom: none;
  }

  .page-pusat-bantuan .faq-number{
    color: #2563eb;
    font-size: 24px;
    font-weight: 700;
    line-height: 26px;
    min-width: 24px;
  }

  .page-pusat-bantuan .faq-content{
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
  }

  .page-pusat-bantuan .faq-question{
    color: #0f172a;
    font-size: 15px;
    font-weight: 700;
    margin: 0;
    line-height: 22px;
  }

  .page-pusat-bantuan .faq-answer{
    color: #64748b;
    font-size: 13px;
    font-weight: 400;
    margin: 0;
    line-height: 20px;
  }
      `}</style>
      <section id="section-faq">
        <div className="faq-container">
          <button className="back-button" aria-label="Go back">
            <img src="/images/90_6226.svg" alt="" />
          </button>
    
          <header className="faq-header">
            <span className="faq-label">FAQ</span>
            <h1 className="faq-title">Pertanyaan <span className="text-blue">umum</span></h1>
          </header>

          <div className="faq-list">
            <article className="faq-item">
              <div className="faq-number">01</div>
              <div className="faq-content">
                <h3 className="faq-question">Apakah Lorem menggunakan uang sungguhan?</h3>
                <p className="faq-answer">Tidak. Semua transaksi di Lorem memakai dana virtual di akun demo.</p>
              </div>
            </article>

            <article className="faq-item">
              <div className="faq-number">02</div>
              <div className="faq-content">
                <h3 className="faq-question">Apakah belajar di Lorem gratis?</h3>
                <p className="faq-answer">Ya. Materi, webinar, dan akun demo bisa kamu pakai tanpa biaya.</p>
              </div>
            </article>

            <article className="faq-item">
              <div className="faq-number">03</div>
              <div className="faq-content">
                <h3 className="faq-question">Siapa saja yang bisa mendaftar?</h3>
                <p className="faq-answer">Siapa saja yang berusia minimal 21 tahun.</p>
              </div>
            </article>

            <article className="faq-item">
              <div className="faq-number">04</div>
              <div className="faq-content">
                <h3 className="faq-question">Bagaimana cara mengisi ulang saldo demo?</h3>
                <p className="faq-answer">Buka menu Akun Demo, lalu pilih Atur Ulang Saldo.</p>
              </div>
            </article>

            <article className="faq-item">
              <div className="faq-number">05</div>
              <div className="faq-content">
                <h3 className="faq-question">Apakah pengajar di Lorem manusia?</h3>
                <p className="faq-answer">Bukan. Pengajar di Lorem adalah asisten AI yang siap menjawab 24 jam.</p>
              </div>
            </article>

            <article className="faq-item">
              <div className="faq-number">06</div>
              <div className="faq-content">
                <h3 className="faq-question">Apakah saya bisa trading sungguhan di Lorem?</h3>
                <p className="faq-answer">Tidak. Lorem hanya untuk belajar dan berlatih, bukan pialang.</p>
              </div>
            </article>

            <article className="faq-item">
              <div className="faq-number">07</div>
              <div className="faq-content">
                <h3 className="faq-question">Bagaimana cara menghapus akun?</h3>
                <p className="faq-answer">Kirim permintaan lewat halaman Hubungi Kami, tim kami akan membantu.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
