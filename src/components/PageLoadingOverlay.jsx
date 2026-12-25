import { useEffect, useState } from 'react';

// Avoid flashing "Memuat halaman" on fast route chunk loads; only surface the
// overlay if the page still is not ready after a short grace delay.
const SHOW_DELAY = 300;

export default function PageLoadingOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), SHOW_DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="page-loading" role="status" aria-live="polite">
      <div className="page-loading-card">
        <img src="/images/10_18085.svg" alt="" className="page-loading-spinner" />
        <div className="page-loading-texts">
          <h2 className="page-loading-title">Memuat halaman</h2>
        </div>
      </div>
    </div>
  );
}
