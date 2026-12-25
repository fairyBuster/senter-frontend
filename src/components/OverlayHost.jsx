import { Suspense, lazy, useEffect, useRef } from 'react';
import { OVERLAYS } from '../generated/overlays.js';
import { useFlow } from '../flow/FlowContext.jsx';
import { hydrateOverlay, waitForOverlayRoot } from '../flow/overlayHydrate.js';

// Extra overlays built from the animation "paket" exports.
const EXTRA_OVERLAYS = {
  'popup-login': lazy(() => import('./paket/PopupLoginAnim.jsx')),
};

const ALL_OVERLAYS = { ...OVERLAYS, ...EXTRA_OVERLAYS };

export default function OverlayHost() {
  const { overlay, closeOverlay } = useFlow();
  const hostRef = useRef(null);

  useEffect(() => {
    if (!overlay) return undefined;
    let cancelled = false;
    const controller = new AbortController();
    waitForOverlayRoot(hostRef.current, overlay, controller.signal)
      .then((root) => {
        if (cancelled || !root) return undefined;
        return hydrateOverlay(overlay, root);
      })
      .catch((err) => {
        if (!cancelled && err && err.name !== 'AbortError') console.warn('[OverlayHost]', overlay, err);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [overlay]);

  if (!overlay || !ALL_OVERLAYS[overlay]) return null;
  const Overlay = ALL_OVERLAYS[overlay];
  return (
    <div className="overlay-shell" role="dialog" aria-modal="true" data-overlay={overlay} ref={hostRef}>
      <div className="overlay-backdrop" onClick={closeOverlay}></div>
      <div className="overlay-content">
        <Suspense fallback={null}>
          <Overlay />
        </Suspense>
      </div>
    </div>
  );
}
