// Hero kaca bergerak (halaman Login): kaca melayang 8 detik + kilau cahaya 6 detik.
// Semua memakai CSS (lihat paket.css), kilau memakai mask dari gambar yang sama.
export default function HeroKaca() {
  return (
    <div className="hero-kaca" aria-hidden="true">
      <div className="kaca">
        <img src="/images/kaca-hero.webp" alt="" draggable="false" />
        <div className="kilau"></div>
      </div>
    </div>
  );
}
