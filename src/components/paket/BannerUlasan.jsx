import useReducedMotion from './useReducedMotion.js';

// Banner animasi ulasan (halaman Review / Ulasan), slot 320x120, latar transparan.
// WebP animasi loop 6 detik; mode reduce motion memakai gambar diam (bintang penuh).
export default function BannerUlasan({ className = '' }) {
  const reduced = useReducedMotion();
  const src = reduced ? '/images/banner-ulasan-transparan-diam.png' : '/images/banner-ulasan-transparan.webp';
  return (
    <div className={`banner-ulasan-wrap ${className}`.trim()} aria-hidden="true">
      <img className="banner-ulasan" src={src} alt="" draggable="false" />
    </div>
  );
}
