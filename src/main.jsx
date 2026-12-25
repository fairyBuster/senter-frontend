import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { loadReferralBase } from './lib/referral.js';
import './styles/base.css';
import './components/paket/paket.css';

// Routes live in the hash (`/#/about`). Old path-based links such as
// `/tentang-kami` or `/daftar?ref=CODE` are rewritten to their hash URL before
// the router boots so bookmarks and shared links keep working.
if (!window.location.hash) {
  const { pathname, search } = window.location;
  const routePath = pathname === '/index.html' ? '/' : pathname;
  window.history.replaceState(null, '', `/#${routePath}${search}`);
}

// Link referral memakai domain dari admin (GeneralSetting.frontend_url).
loadReferralBase();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
