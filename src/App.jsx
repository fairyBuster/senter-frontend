import { Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { PAGES } from './generated/pages.js';
import { FlowProvider } from './flow/FlowContext.jsx';
import PageBinder from './flow/PageBinder.jsx';
import OverlayHost from './components/OverlayHost.jsx';
import ToastHost from './components/ToastHost.jsx';
import PageLoadingOverlay from './components/PageLoadingOverlay.jsx';
import RefreshButton from './components/RefreshButton.jsx';
import AppErrorBoundary from './components/AppErrorBoundary.jsx';
import { observeTranslations } from './lib/i18n.js';

function LanguageObserver() {
  useEffect(() => observeTranslations(document.body), []);
  return null;
}

// Referral links look like `/#/sponsor/<CODE>`; forward them to the signup
// page so the referral input is locked and prefilled by bindDaftar.
function SponsorRedirect() {
  const { code } = useParams();
  return <Navigate to={`/daftar?ref=${encodeURIComponent(code || '')}`} replace />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  return (
    <FlowProvider>
      <ScrollToTop />
      <AppErrorBoundary resetKey={location.pathname}>
        <Suspense fallback={<PageLoadingOverlay />}>
          <Routes>
            {PAGES.map(({ slug, path, component: Page }) => (
              <Route key={slug} path={path} element={<Page />} />
            ))}
            {/* Old slugs kept as redirects so previously shared links still work. */}
            <Route path="/tentang-kami" element={<Navigate to="/about" replace />} />
            <Route path="/hubungi-kami" element={<Navigate to="/customer" replace />} />
            <Route path="/profil/tentang-kami" element={<Navigate to="/profil/about" replace />} />
            <Route path="/tim-pengajar" element={<Navigate to="/trainning" replace />} />
            <Route path="/isi-ulang" element={<Navigate to="/add" replace />} />
            <Route path="/isi-ulang/metode" element={<Navigate to="/add/metode" replace />} />
            <Route path="/isi-ulang/qr" element={<Navigate to="/add/qr" replace />} />
            <Route path="/tarik-dana" element={<Navigate to="/send" replace />} />
            <Route path="/tarik-dana/status" element={<Navigate to="/send/status" replace />} />
            <Route path="/riwayat/isi-saldo" element={<Navigate to="/riwayat/add" replace />} />
            <Route path="/riwayat/tarik-dana" element={<Navigate to="/riwayat/send" replace />} />
            <Route path="/lucky-draw" element={<Navigate to="/hadiah" replace />} />
            <Route path="/ikat-bank" element={<Navigate to="/bind" replace />} />
            <Route path="/ikat-bank/form" element={<Navigate to="/bind/form" replace />} />
            <Route path="/ikat-bank/verifikasi" element={<Navigate to="/bind/verifikasi" replace />} />
            <Route path="/profil/data-pribadi" element={<Navigate to="/profil/ubah" replace />} />
            <Route path="/profil/data-pribadi/tersimpan" element={<Navigate to="/profil/ubah/tersimpan" replace />} />
            <Route path="/sponsor/:code" element={<SponsorRedirect />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AppErrorBoundary>
      <PageBinder />
      <LanguageObserver />
      <RefreshButton />
      <OverlayHost />
      <ToastHost />
    </FlowProvider>
  );
}
