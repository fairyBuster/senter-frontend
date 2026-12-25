export default function TantanganSukses() {
  return (
    <div className="page overlay-page overlay-tantangan-sukses">
      <style>{`
/* ---- global (scoped under .overlay-tantangan-sukses) ---- */
.overlay-tantangan-sukses{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.overlay-tantangan-sukses *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .overlay-tantangan-sukses) ---- */

/* CSS for section section:Modal */
.overlay-tantangan-sukses #section-modal{
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 20px;
  }

  .overlay-tantangan-sukses .success-card{
    width: 100%;
    max-width: 304px;
    background-color: #ffffff;
    border-radius: 24px;
    box-shadow: 0px 24px 48px 0px rgba(15, 23, 42, 0.3);
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .overlay-tantangan-sukses .card-header{
    height: 107px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border-radius: 24px 24px 0 0;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .overlay-tantangan-sukses .illustration{
    width: 94px;
    height: 110px;
    object-fit: contain;
  }

  .overlay-tantangan-sukses .checkmark-wrapper{
    width: 48px;
    height: 48px;
    background-color: #16a34a;
    border: 4px solid #ffffff;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    bottom: -24px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
  }

  .overlay-tantangan-sukses .checkmark-wrapper img{
    width: 22px;
    height: 22px;
  }

  .overlay-tantangan-sukses .card-body{
    padding: 40px 20px 20px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .overlay-tantangan-sukses .success-title{
    color: #0f172a;
    font-size: 16px;
    font-weight: 700;
    margin: 0 0 4px 0;
    line-height: 1.4;
  }

  .overlay-tantangan-sukses .success-amount{
    color: #16a34a;
    font-size: 24px;
    font-weight: 700;
    margin: 0 0 20px 0;
    line-height: 1.2;
  }

  .overlay-tantangan-sukses .btn-primary{
    width: 100%;
    height: 48px;
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    border-radius: 14px;
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    box-shadow: 0px 8px 18px 0px rgba(15, 23, 42, 0.22), inset 0px 1px 0px 0px rgba(255, 255, 255, 0.25);
    display: flex;
    justify-content: center;
    align-items: center;
    transition: opacity 0.2s ease;
  }

  .overlay-tantangan-sukses .btn-primary:hover{
    opacity: 0.9;
  }
      `}</style>
      <section id="section-modal">
        <div className="success-card">
          <div className="card-header">
            <img src="/images/fa475a4f914b54d4044fea37feb0e2c9882bc45e.png" alt="Success Illustration" className="illustration" />
            <div className="checkmark-wrapper">
              <img src="/images/52_825.svg" alt="Checkmark" />
            </div>
          </div>
          <div className="card-body">
            <h3 className="success-title">Hadiah berhasil diklaim</h3>
            <p className="success-amount">—</p>
            <button className="btn-primary">Oke, Mengerti</button>
          </div>
        </div>
      </section>
    </div>
  );
}
