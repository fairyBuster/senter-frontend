export default function RankPage() {
  return (
    <div className="page page-rank">
      <style>{`
/* ---- global (scoped under .page-rank) ---- */
.page-rank{
  margin: 0 auto;
  padding: 0;
  max-width: 412px;
  background-color: #f5f7fa;
  font-family: 'Noto Sans', sans-serif;
  color: #0f172a;
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
}

.page-rank *{
  box-sizing: border-box;
}

.page-rank .section-container{
  padding: 0 16px 22px 16px;
  position: relative;
  z-index: 1;
}

.page-rank .section-title{
  font-weight: 700;
  font-size: 15px;
  margin-top: 0;
  margin-bottom: 0;
  color: #0f172a;
}

.page-rank .card-box{
  background-color: #ffffff;
  border-radius: 18px;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  overflow: hidden;
}
/* ---- sections (scoped under .page-rank) ---- */

/* CSS for section section:Header */
.page-rank .header{
    display: flex;
    align-items: center;
    padding: 0 16px;
    height: 60px;
    position: relative;
    z-index: 10;
  }
  .page-rank .back-btn{
    width: 36px;
    height: 36px;
    background-color: #ffffff;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.08);
    margin-right: 12px;
    cursor: pointer;
  }
  .page-rank .header-title{
    font-weight: 700;
    font-size: 16px;
    margin: 0;
    color: #0f172a;
  }

/* CSS for section section:Hero */
.page-rank .hero-section{
    position: relative;
    padding: 0 0 22px 0;
  }
  .page-rank .hero-bg{
    position: absolute;
    top: -203px;
    right: -50px;
    width: 307px;
    height: 366px;
    z-index: 0;
    pointer-events: none;
    object-fit: cover;
  }
  .page-rank .cards-container{
    display: flex;
    gap: 10px;
    padding: 4px 20px 0 20px;
    overflow-x: auto;
    position: relative;
    z-index: 1;
    scroll-snap-type: x mandatory;
    scroll-padding-left: 20px;
    scrollbar-width: none; /* Firefox */
  }
  .page-rank .cards-container::-webkit-scrollbar{
    display: none; /* Chrome/Safari */
  }
  .page-rank .rank-card{
    flex: 0 0 200px;
    border-radius: 22px;
    padding: 18px 16px 17px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    scroll-snap-align: start;
  }
  .page-rank .rank-card.active{
    background: linear-gradient(135deg, #64748b 0%, #334155 45%, #0f172a 100%);
    color: #ffffff;
    box-shadow: 0px 14px 28px 0px rgba(15, 23, 42, 0.22);
  }
  .page-rank .rank-card.inactive{
    background-color: transparent;
    color: #0f172a;
    position: relative;
    overflow: hidden;
    border-radius: 23px;
  }
  .page-rank .rank-card.inactive::before{
    content: "";
    position: absolute;
    left: -75px;
    top: -207px;
    width: 307px;
    height: 366px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) center / cover no-repeat;
    filter: blur(1.5px);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > *{
    position: relative;
    z-index: 1;
  }
  .page-rank .rank-card.inactive > .card-glass-fill{
    position: absolute;
    left: 0;
    top: 94px;
    width: 16px;
    height: 16px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) -88px -302.44px / 307px auto no-repeat;
    filter: blur(1.5px);
    pointer-events: none;
    z-index: -2;
  }
  .page-rank .rank-card.inactive > .card-glass-top{
    position: absolute;
    left: 122px;
    top: -6px;
    width: 54px;
    height: 15px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) -197px -207px / 307px auto no-repeat;
    filter: blur(2px);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-left{
    position: absolute;
    left: 0;
    top: 74px;
    width: 12px;
    height: 19px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) -83px -281.436px / 307px auto no-repeat;
    filter: blur(2px);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-shade{
    position: absolute;
    left: 2px;
    top: 52px;
    width: 12px;
    height: 25px;
    background: radial-gradient(ellipse 6.8px 11.8px at 3.8px 12.2px, rgba(58, 88, 180, 0.72) 0%, rgba(58, 88, 180, 0.68) 55%, rgba(58, 88, 180, 0.45) 75%, rgba(58, 88, 180, 0.15) 90%, rgba(58, 88, 180, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-c{
    position: absolute;
    left: 6px;
    top: 3px;
    width: 14px;
    height: 12px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) -87.051px -226.359px / 307px auto no-repeat;
    filter: blur(2px);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-a{
    position: absolute;
    left: 4px;
    top: 8px;
    width: 12px;
    height: 11px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) -88.872px -227.856px / 307px auto no-repeat;
    filter: blur(2px);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-b{
    position: absolute;
    left: 2px;
    top: 18px;
    width: 12px;
    height: 17px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) -95.152px -253.461px / 307px auto no-repeat;
    filter: blur(2px);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-d{
    position: absolute;
    left: 2px;
    top: 34px;
    width: 12px;
    height: 14px;
    background: url(/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png) -72.541px -248.442px / 307px auto no-repeat;
    filter: blur(2px);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-dark{
    position: absolute;
    left: 0;
    top: 16px;
    width: 24px;
    height: 40px;
    background:
      radial-gradient(ellipse 11.3px 11.8px at 6.7px 19.9px, rgba(0, 15, 178, 0) 0%, rgba(0, 15, 178, 0) 35%, rgba(0, 15, 178, 0.13) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 7.5px 10.1px at -2.1px 4.7px, rgba(0, 15, 178, 0.01) 0%, rgba(0, 15, 178, 0.47) 35%, rgba(0, 15, 178, 0) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 6.6px 4.6px at 9.1px 14.6px, rgba(0, 15, 178, 0.67) 0%, rgba(0, 15, 178, 0.5) 35%, rgba(0, 15, 178, 0.49) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 6.8px 2.2px at 7.3px 14.3px, rgba(0, 15, 178, 0.19) 0%, rgba(0, 15, 178, 0.01) 35%, rgba(0, 15, 178, 0.48) 65%, rgba(0, 15, 178, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-blob{
    position: absolute;
    left: 0;
    top: 86px;
    width: 28px;
    height: 32px;
    background:
      radial-gradient(ellipse 9.1px 5.1px at 10.3px 11.2px, rgba(0, 15, 178, 0.35) 0%, rgba(0, 15, 178, 0) 35%, rgba(0, 15, 178, 0.04) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 3px 6.9px at 3.1px 22.7px, rgba(0, 15, 178, 0.25) 0%, rgba(0, 15, 178, 0.22) 35%, rgba(0, 15, 178, 0.06) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 1.2px 2.6px at 3px 15.1px, rgba(0, 15, 178, 0.18) 0%, rgba(0, 15, 178, 0.13) 35%, rgba(0, 15, 178, 0.13) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 2px 2.8px at 3.6px 11.9px, rgba(0, 15, 178, 0.7) 0%, rgba(0, 15, 178, 0.63) 35%, rgba(0, 15, 178, 0.52) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 11.9px 1.2px at 15.6px 13.8px, rgba(0, 15, 178, 0.34) 0%, rgba(0, 15, 178, 0.31) 35%, rgba(0, 15, 178, 0) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 7.1px 6.2px at 6.4px 9.3px, rgba(0, 15, 178, 0.53) 0%, rgba(0, 15, 178, 0.49) 35%, rgba(0, 15, 178, 0.16) 65%, rgba(0, 15, 178, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-glow{
    position: absolute;
    left: 0;
    top: 68px;
    width: 20px;
    height: 20px;
    background:
      radial-gradient(ellipse 4.4px 8px at 11.2px 18px, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.07) 35%, rgba(255, 255, 255, 0.03) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 13.8px 13.1px at 12.4px 11.2px, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 35%, rgba(255, 255, 255, 0.02) 65%, rgba(255, 255, 255, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-mid{
    position: absolute;
    left: 0;
    top: 56px;
    width: 16px;
    height: 22px;
    background:
      radial-gradient(ellipse 1.2px 2.8px at 3.4px 18px, rgba(0, 15, 178, 0.3) 0%, rgba(0, 15, 178, 0.12) 35%, rgba(0, 15, 178, 0.11) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 4.5px 13.3px at 11.3px 14.7px, rgba(0, 15, 178, 0.19) 0%, rgba(0, 15, 178, 0.03) 35%, rgba(0, 15, 178, 0.02) 65%, rgba(0, 15, 178, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-arc{
    position: absolute;
    left: 0;
    top: 100px;
    width: 32px;
    height: 24px;
    background:
      radial-gradient(ellipse 9.2px 8.3px at 19.1px 18.5px, rgba(255, 255, 255, 0.26) 0%, rgba(255, 255, 255, 0.1) 35%, rgba(255, 255, 255, 0.12) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 1.4px 7.6px at 1.3px 20.7px, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.23) 35%, rgba(255, 255, 255, 0.49) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 11.1px 6.6px at 10.1px 10.2px, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.1) 35%, rgba(255, 255, 255, 0.01) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 8.5px 8px at 4.3px -2.2px, rgba(255, 255, 255, 0.19) 0%, rgba(255, 255, 255, 0.05) 35%, rgba(255, 255, 255, 0.17) 65%, rgba(255, 255, 255, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-topdark{
    position: absolute;
    left: 0;
    top: 0;
    width: 184px;
    height: 16px;
    background:
      radial-gradient(ellipse 25.9px 10.8px at -1.1px 0.8px, rgba(0, 15, 178, 0.93) 0%, rgba(0, 15, 178, 0) 35%, rgba(0, 15, 178, 0.15) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 5.3px 13.9px at 125.8px 7px, rgba(0, 15, 178, 0) 0%, rgba(0, 15, 178, 0.15) 35%, rgba(0, 15, 178, 0.04) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 11px 15px at 57px 12.9px, rgba(0, 15, 178, 0.01) 0%, rgba(0, 15, 178, 0.01) 35%, rgba(0, 15, 178, 0.05) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 39.8px 8.5px at 151px 2.6px, rgba(0, 15, 178, 0.04) 0%, rgba(0, 15, 178, 0.01) 35%, rgba(0, 15, 178, 0.13) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 3.5px 17.7px at 97.7px 12.6px, rgba(0, 15, 178, 0.02) 0%, rgba(0, 15, 178, 0.01) 35%, rgba(0, 15, 178, 0.02) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 17.2px 4.3px at 25px 1.3px, rgba(0, 15, 178, 0) 0%, rgba(0, 15, 178, 0.12) 35%, rgba(0, 15, 178, 0.24) 65%, rgba(0, 15, 178, 0) 100%),
      radial-gradient(ellipse 6.8px 1.2px at 89.1px 5.9px, rgba(0, 15, 178, 0.62) 0%, rgba(0, 15, 178, 0.01) 35%, rgba(0, 15, 178, 0.03) 65%, rgba(0, 15, 178, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive > .card-glass-topfix{
    position: absolute;
    left: 0;
    top: 0;
    width: 184px;
    height: 16px;
    background:
      radial-gradient(ellipse 8.5px 7.4px at 117.5px 3.9px, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 35%, rgba(255, 255, 255, 0.04) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 10.7px 2.7px at 4.2px 4.8px, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.52) 35%, rgba(255, 255, 255, 0) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 23.1px 5.1px at 168px -3.7px, rgba(255, 255, 255, 0.66) 0%, rgba(255, 255, 255, 0.25) 35%, rgba(255, 255, 255, 0.28) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 21.1px 7.7px at 124.2px 2.7px, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.01) 35%, rgba(255, 255, 255, 0.04) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 5.8px 5.7px at 41.8px 6px, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.16) 35%, rgba(255, 255, 255, 0.06) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 1.2px 1.9px at 159.7px 3.9px, rgba(255, 255, 255, 0.61) 0%, rgba(255, 255, 255, 0.08) 35%, rgba(255, 255, 255, 0.10) 65%, rgba(255, 255, 255, 0) 100%),
      radial-gradient(ellipse 18.6px 1.2px at 84.7px 2px, rgba(255, 255, 255, 0.64) 0%, rgba(255, 255, 255, 0.19) 35%, rgba(255, 255, 255, 0) 65%, rgba(255, 255, 255, 0) 100%);
    pointer-events: none;
    z-index: -1;
  }
  .page-rank .rank-card.inactive::after{
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    background:
      radial-gradient(circle at 22px 22px, rgba(255, 255, 255, 0) 0, rgba(255, 255, 255, 0) 20.4px, rgba(255, 255, 255, 0.58) 21.3px, rgba(255, 255, 255, 0.55) 22.4px, rgba(255, 255, 255, 0) 23.2px) 0 0 / 23px 23px no-repeat,
      linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 13%, rgba(255, 255, 255, 0.4) 21%, rgba(255, 255, 255, 0.4) 57%, rgba(255, 255, 255, 0.18) 66%, rgba(255, 255, 255, 0.2) 100%) 0 0 / 100% 2px no-repeat,
      linear-gradient(to bottom, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.34) 12%, rgba(255, 255, 255, 0.3) 24%, rgba(255, 255, 255, 0.12) 31%, rgba(255, 255, 255, 0.1) 38%, rgba(255, 255, 255, 0.08) 52%, rgba(255, 255, 255, 0.08) 100%) 0 0 / 2px 100% no-repeat,
      linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)),
      linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.92) 100%) right bottom / calc(100% - 10px) 13px no-repeat;
    box-shadow: none;
    pointer-events: none;
    z-index: 0;
  }
  .page-rank .badge-placeholder{
    width: 80px;
    height: 80px;
    border-radius: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 12px;
    flex-shrink: 0;
  }
  .page-rank .badge-placeholder img{
    width: 100%;
    height: 100%;
    border-radius: 40px;
    object-fit: contain;
    display: block;
  }
  .page-rank .active-badge{
    background-color: rgba(255, 255, 255, 0.08);
  }
  .page-rank .inactive-badge{
    background-color: #f8fafc;
  }
  .page-rank .card-title{
    font-weight: 700;
    font-size: 18px;
    margin-bottom: 3px;
  }
  .page-rank .card-subtitle{
    font-size: 11px;
    line-height: 14.98px;
    margin-bottom: 12px;
    opacity: 0.7;
  }
  .page-rank .progress-container{
    width: 100%;
  }
  .page-rank .progress-bar-bg{
    width: 100%;
    height: 6px;
    background-color: rgba(255, 255, 255, 0.15);
    border-radius: 3px;
    margin-bottom: 6px;
    position: relative;
    overflow: hidden;
  }
  .page-rank .progress-bar-fill{
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    background-color: #ffffff;
    border-radius: 3px;
    width: 64%; /* 3200 / 5000 */
  }
  .page-rank .progress-text{
    font-size: 11px;
    line-height: 14.98px;
    opacity: 0.85;
  }
  .page-rank .pagination{
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
    margin-top: 10px;
    position: relative;
    z-index: 1;
  }
  .page-rank .dot{
    width: 5px;
    height: 5px;
    background-color: #cbd5e1;
    border-radius: 5px;
    cursor: pointer;
  }
  .page-rank .active-dot{
    width: 14px;
    background-color: #0f172a;
  }

/* CSS for section section:TargetPoints */
.page-rank #section-target-points .card-box{
    padding-top: 10px;
  }
  .page-rank .list-item{
    display: flex;
    align-items: center;
    padding: 12px 16px 12px 14px;
    border-bottom: 1px solid #f1f5f9;
  }
  .page-rank .list-item:first-child{
    padding-right: 14px;
  }
  .page-rank .list-item:last-child{
    border-bottom: none;
  }
  .page-rank .list-item.highlight{
    background-color: #f1f5f9;
    padding-top: 11px;
  }
  .page-rank .rank-icon{
    width: 38px;
    height: 38px;
    border-radius: 19px;
    background-color: #f8fafc;
    border: 1px solid #cbd5e1;
    margin-right: 12px;
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .page-rank .rank-icon img{
    width: 100%;
    height: 100%;
    border-radius: 19px;
    object-fit: contain;
    display: block;
  }
  .page-rank .rank-info{
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .page-rank .list-item:not(.highlight) .rank-info{
    padding-top: 0;
  }
  .page-rank .list-item:first-child .rank-info{
    padding-top: 1px;
  }
  .page-rank .list-item.highlight .rank-name{
    position: relative;
    top: 1px;
  }
  .page-rank .rank-name{
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
  }
  .page-rank .rank-name.dimmed{
    opacity: 0.6;
  }
  .page-rank .rank-badge{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(90deg, #0f172a 0%, #334f90 100%);
    color: #ffffff;
    font-size: 10px;
    font-weight: 600;
    line-height: 14px;
    padding: 3px 8px;
    border-radius: 6px;
    margin-top: 5px;
  }
  .page-rank .target-info{
    font-size: 12px;
    color: #64748b;
    text-align: right;
    padding-top: 2px;
  }
  .page-rank .target-info.dimmed{
    opacity: 0.6;
  }
  .page-rank .target-value{
    font-weight: 700;
    color: #0f172a;
  font-size: 14px;
}

/* CSS for section section:HowTo */
.page-rank .text-content{
    padding: 25px 84px 11px 16px;
    font-size: 13px;
    line-height: 1.6;
    color: #334155;
  }
  .page-rank .text-content p{
    margin-top: 0;
    margin-bottom: 10px;
  line-height: 21px;
  color: #475569;
}
  .page-rank .text-content p:last-child{
    margin-bottom: 0;
  line-height: 21px;
  color: #475569;
}
  .page-rank .text-content strong{
    color: #0f172a;
    font-weight: 700;
  }
      `}</style>
      <section id="section-header">
        <header className="header">
          <div className="back-btn">
            <img src="/images/78_2461.svg" alt="Back" />
          </div>
          <h1 className="header-title">Rank</h1>
        </header>
      </section>
      <section id="section-hero">
        <div className="hero-section">
          <img src="/images/cfb1a3a7beaefe98287019adc83ef9f5a369f712.png" alt="" className="hero-bg" />
    
          <div className="cards-container">
            <div className="rank-card active">
              <div className="badge-placeholder active-badge">
                <img src="/images/rank-badge-perak.svg" alt="" />
              </div>
              <div className="card-title">Perak</div>
              <div className="card-subtitle">1.000 – 4.999 isi ulang</div>
              <div className="progress-container">
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill"></div>
                </div>
                <div className="progress-text">3.200 / 5.000 isi ulang</div>
              </div>
            </div>
      
            <div className="rank-card inactive">
              <span className="card-glass-fill" aria-hidden="true"></span>
              <span className="card-glass-top" aria-hidden="true"></span>
              <span className="card-glass-c" aria-hidden="true"></span>
              <span className="card-glass-a" aria-hidden="true"></span>
              <span className="card-glass-b" aria-hidden="true"></span>
              <span className="card-glass-d" aria-hidden="true"></span>
              <span className="card-glass-left" aria-hidden="true"></span>
              <span className="card-glass-shade" aria-hidden="true"></span>
              <span className="card-glass-dark" aria-hidden="true"></span>
<span className="card-glass-blob" aria-hidden="true"></span>
<span className="card-glass-arc" aria-hidden="true"></span>
<span className="card-glass-glow" aria-hidden="true"></span>
<span className="card-glass-mid" aria-hidden="true"></span>
<span className="card-glass-topdark" aria-hidden="true"></span>
<span className="card-glass-topfix" aria-hidden="true"></span>
              <div className="badge-placeholder inactive-badge">
                <img src="/images/rank-badge-emas.svg" alt="" />
              </div>
              <div className="card-title">Emas</div>
              <div className="card-subtitle">5.000 – 14.999 isi ulang</div>
            </div>
          </div>
    
          <div className="pagination">
            <div className="dot"></div>
            <div className="dot active-dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
      </section>
      <section id="section-target-points">
        <div className="section-container">
          <h2 className="section-title">Target poin setiap rank</h2>
          <div className="card-box">
      
            <div className="list-item">
              <div className="rank-icon">
                <img src="/images/rank-badge-perunggu.svg" alt="" />
              </div>
              <div className="rank-info">
                <div className="rank-name">Perunggu</div>
              </div>
              <div className="target-info">
                Target <span className="target-value">0</span> isi ulang
              </div>
            </div>
      
            <div className="list-item highlight">
              <div className="rank-icon">
                <img src="/images/rank-badge-perak.svg" alt="" />
              </div>
              <div className="rank-info">
                <div className="rank-name">Perak</div>
                <div className="rank-badge">Rank kamu</div>
              </div>
              <div className="target-info">
                Target <span className="target-value">1.000</span> isi ulang
              </div>
            </div>
      
            <div className="list-item">
              <div className="rank-icon">
                <img src="/images/rank-badge-emas.svg" alt="" />
              </div>
              <div className="rank-info">
                <div className="rank-name dimmed">Emas</div>
              </div>
              <div className="target-info dimmed">
                Target <span className="target-value">5.000</span> isi ulang
              </div>
            </div>
      
            <div className="list-item">
              <div className="rank-icon">
                <img src="/images/rank-badge-platinum.svg" alt="" />
              </div>
              <div className="rank-info">
                <div className="rank-name dimmed">Platinum</div>
              </div>
              <div className="target-info dimmed">
                Target <span className="target-value">15.000</span> isi ulang
              </div>
            </div>
      
            <div className="list-item">
              <div className="rank-icon">
                <img src="/images/rank-badge-berlian.svg" alt="" />
              </div>
              <div className="rank-info">
                <div className="rank-name dimmed">Berlian</div>
              </div>
              <div className="target-info dimmed">
                Target <span className="target-value">40.000</span> isi ulang
              </div>
            </div>
      
          </div>
        </div>
      </section>
      <section id="section-howto">
        <div className="section-container">
          <div className="card-box text-content">
            <p>Rasakan keseruan bermain Roulette dengan kesempatan memenangkan berbagai hadiah menarik, mulai dari uang tunai, saldo digital, hingga hadiah fisik eksklusif. Setiap putaran membawa peluang dan kejutan baru, sesuai dengan syarat dan ketentuan yang berlaku!</p>
          </div>
        </div>
      </section>
    </div>
  );
}
