import useReducedMotion from './useReducedMotion.js';

// Banner koin komoditas bergerak (halaman Komoditi), slot 320x120, latar transparan.
// WebP animasi untuk semua browser; mode reduce motion memakai gambar diam.
export default function BannerKoin({ className = '' }) {
  const reduced = useReducedMotion();
  const src = reduced ? '/images/banner-koin-transparan-diam.png' : '/images/banner-koin-transparan.webp';
  return (
    <div className={`banner-koin-wrap ${className}`.trim()} aria-hidden="true">
      <img className="banner-koin" src={src} alt="" draggable="false" />
    </div>
  );
}
