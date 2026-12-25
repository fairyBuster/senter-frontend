import { useEffect, useRef, useState } from 'react';

// The APK WebView has no browser chrome or pull-to-refresh, so every page
// gets an in-app reload control pinned to the top-right of the app frame.
const RELOAD_DELAY = 180;

export default function RefreshButton() {
  const [reloading, setReloading] = useState(false);
  const timerRef = useRef(0);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleClick = () => {
    if (reloading) return;
    setReloading(true);
    // Let the icon spin briefly so the tap gives visible feedback before the
    // WebView tears the document down.
    timerRef.current = window.setTimeout(() => {
      window.location.reload();
    }, RELOAD_DELAY);
  };

  return (
    <div className="sntr-refresh-wrap">
      <div className="sntr-refresh-inner">
        <button
          type="button"
          className={`sntr-refresh-btn${reloading ? ' is-spinning' : ''}`}
          aria-label="Muat ulang halaman"
          title="Muat ulang halaman"
          disabled={reloading}
          onClick={handleClick}
        >
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
              d="M13.9998 8.00015C13.9887 9.38763 13.4971 10.7284 12.6086 11.7941C11.7201 12.8599 10.4897 13.5848 9.12692 13.8454C7.76409 14.106 6.35306 13.8862 5.13406 13.2234C3.91506 12.5607 2.96343 11.4959 2.4412 10.2104C1.91897 8.92493 1.85841 7.49817 2.26984 6.17305C2.68126 4.84793 3.53924 3.70636 4.6977 2.94269C5.85616 2.17902 7.24349 1.84046 8.6235 1.98464C10.0035 2.12883 11.2909 2.74685 12.2665 3.73349L13.9998 5.33349"
              stroke="currentColor"
              strokeWidth="1.46667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14.0003 2V5.33333H10.667"
              stroke="currentColor"
              strokeWidth="1.46667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
