export default function ChatBantuanPage() {
  return (
    <div className="page page-chat-bantuan">
      <style>{`
/* ---- global (scoped under .page-chat-bantuan) ---- */
.page-chat-bantuan{
  font-family: 'Noto Sans', sans-serif;
  margin: 0;
  padding: 0;
  background-color: #e2e8f0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.page-chat-bantuan section{
  width: 100%;
  max-width: 412px;
  margin: 0 auto;
  background-color: #f5f7fa;
}

.page-chat-bantuan *{
  box-sizing: border-box;
}
/* ---- sections (scoped under .page-chat-bantuan) ---- */

/* CSS for section section:Header */
.page-chat-bantuan #section-header{
  flex-shrink: 0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  z-index: 10;
  position: relative;
}

.page-chat-bantuan .chat-header{
  background-color: #0f172a;
  padding: 14px 16px 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  position: relative;
  overflow: hidden;
}

.page-chat-bantuan .header-bg-blur-1{
  position: absolute;
  left: -40px;
  top: 30px;
  width: 170px;
  height: 170px;
  background-color: #64748b;
  border-radius: 85px;
  filter: blur(60px);
  opacity: 0.9;
  z-index: 0;
}

.page-chat-bantuan .header-bg-blur-2{
  position: absolute;
  left: 292px;
  top: -20px;
  width: 150px;
  height: 150px;
  background-color: #cbd5e1;
  border-radius: 75px;
  filter: blur(60px);
  opacity: 0.6;
  z-index: 0;
}

.page-chat-bantuan .header-top{
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.page-chat-bantuan .back-btn{
  width: 36px;
  height: 36px;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 10px;
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 0.2s;
}

.page-chat-bantuan .back-btn:hover{
  background-color: rgba(255, 255, 255, 0.15);
}

.page-chat-bantuan .header-title{
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  line-height: 21.79px;
  margin: 0;
}

.page-chat-bantuan .agent-card{
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 16px;
  backdrop-filter: blur(4px);
  box-shadow: inset 0px 1px 0px 1px rgba(255, 255, 255, 0.1);
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.page-chat-bantuan .agent-avatar{
  width: 49px;
  height: 55px;
  object-fit: contain;
}

.page-chat-bantuan .agent-info{
  display: flex;
  flex-direction: column;
}

.page-chat-bantuan .agent-name{
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  line-height: 19.07px;
}

.page-chat-bantuan .agent-status{
  color: #86efac;
  font-size: 11px;
  font-weight: 400;
  line-height: 14.98px;
  margin-top: 2px;
}

/* CSS for section section:ChatArea */
.page-chat-bantuan #section-chat{
  flex: 1;
  overflow-y: auto;
  background-color: #f5f7fa;
  /* Hide scrollbar for cleaner look */
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.page-chat-bantuan #section-chat::-webkit-scrollbar{
  display: none;
}

.page-chat-bantuan .chat-area{
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 100%;
}

.page-chat-bantuan .message-row{
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.page-chat-bantuan .message-row.user{
  justify-content: flex-end;
}

.page-chat-bantuan .message-avatar{
  width: 40px;
  height: 45px;
  object-fit: contain;
  flex-shrink: 0;
}

.page-chat-bantuan .message-bubble{
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 240px;
}

.page-chat-bantuan .agent-bubble{
  background-color: #ffffff;
  box-shadow: 0px 1px 3px 0px rgba(15, 23, 42, 0.06);
  border-radius: 12px 12px 12px 4px;
}

.page-chat-bantuan .user-bubble{
  background-color: #1e293b;
  border-radius: 12px 12px 4px 12px;
}

.page-chat-bantuan .message-text{
  margin: 0;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  word-break: break-word;
}

.page-chat-bantuan .agent-bubble .message-text{
  color: #0f172a;
}

.page-chat-bantuan .user-bubble .message-text{
  color: #ffffff;
}

.page-chat-bantuan .message-time{
  font-size: 10px;
  font-weight: 400;
  line-height: 20px;
  align-self: flex-end;
}

.page-chat-bantuan .agent-bubble .message-time{
  color: #94a3b8;
}

.page-chat-bantuan .user-bubble .message-time{
  color: #ffffff;
}

/* CSS for section section:InputArea */
.page-chat-bantuan #section-input{
  flex-shrink: 0;
  z-index: 10;
  position: relative;
}

.page-chat-bantuan .input-area{
  background-color: #ffffff;
  border-top: 1px solid #e5e9f0;
  padding: 10px 12px 20px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-chat-bantuan .input-container{
  flex: 1;
  background-color: #f1f5f9;
  height: 46px;
  border-radius: 99px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 10px;
}

.page-chat-bantuan .attach-btn{
  background: none;
  border: none;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.page-chat-bantuan .attach-btn img{
  width: 18px;
  height: 18px;
}

.page-chat-bantuan .message-input{
  border: none;
  background: transparent;
  flex: 1;
  color: #0f172a;
  font-size: 13px;
  line-height: 17.71px;
  outline: none;
  font-family: 'Noto Sans', sans-serif;
}

.page-chat-bantuan .message-input::placeholder{
  color: #94a3b8;
}

.page-chat-bantuan .send-btn{
  width: 46px;
  height: 46px;
  background-color: #1e293b;
  border-radius: 23px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: background-color 0.2s;
}

.page-chat-bantuan .send-btn:hover{
  background-color: #0f172a;
}

.page-chat-bantuan .send-btn img{
  width: 18px;
  height: 18px;
}
      `}</style>
      <section id="section-header">
        <header className="chat-header">
          <div className="header-bg-blur-1"></div>
          <div className="header-bg-blur-2"></div>
    
          <div className="header-top">
            <button className="back-btn" aria-label="Go back">
              <img src="/images/22_1795.svg" alt="" />
            </button>
            <h1 className="header-title">CS Online</h1>
          </div>
    
          <div className="agent-card">
            <img src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="CS" className="agent-avatar" />
            <div className="agent-info">
              <div className="agent-name">CS Sentra</div>
              <div className="agent-status">Online · balasan ±2 menit</div>
            </div>
          </div>
        </header>
      </section>
      <section id="section-chat">
        <div className="chat-area">
    
          {/* Agent Message 1 */}
          <div className="message-row agent">
            <img src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="CS" className="message-avatar" />
            <div className="message-bubble agent-bubble">
              <p className="message-text">Halo! Saya dari tim CS Sentra. Ada yang bisa saya bantu?</p>
              <span className="message-time">14.02</span>
            </div>
          </div>

          {/* User Message 1 */}
          <div className="message-row user">
            <div className="message-bubble user-bubble">
              <p className="message-text">Halo kak, bonus tantangan saya belum masuk ke saldo demo.</p>
              <span className="message-time">14.03</span>
            </div>
          </div>

          {/* Agent Message 2 */}
          <div className="message-row agent">
            <img src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="CS" className="message-avatar" />
            <div className="message-bubble agent-bubble">
              <p className="message-text">Baik kak, saya cek dulu ya. Mohon tunggu sebentar.</p>
              <span className="message-time">14.03</span>
            </div>
          </div>

          {/* Agent Message 3 */}
          <div className="message-row agent">
            <img src="/images/39440af8662d463b01ab2e6c556309a6eaa666b6.png" alt="CS" className="message-avatar" />
            <div className="message-bubble agent-bubble">
              <p className="message-text">Bonusnya sudah masuk ya kak, +Rp 500.000. Silakan cek lagi di beranda.</p>
              <span className="message-time">14.05</span>
            </div>
          </div>

        </div>
      </section>
      <section id="section-input">
        <footer className="input-area">
          <div className="input-container">
            <button className="attach-btn" aria-label="Attach file">
              <img src="/images/22_1844.svg" alt="" />
            </button>
            <input type="text" placeholder="Tulis pesan…" className="message-input" aria-label="Message input" />
          </div>
          <button className="send-btn" aria-label="Send message">
            <img src="/images/22_1852.svg" alt="" />
          </button>
        </footer>
      </section>
    </div>
  );
}
