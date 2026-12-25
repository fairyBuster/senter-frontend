// Hero animasi landing page: 5 garis biru + 5 koin (minyak, emas, jagung, gandum, kayu).
// Posisi memakai persen agar mengikuti lebar layar; siklus 9 detik, jeda 0.3 detik per elemen.
const BEAMS = [
  { left: '8.961%', top: '-129.953%', i: 0 },
  { left: '17.069%', top: '-97.406%', i: 1 },
  { left: '44.950%', top: '-130.425%', i: 2 },
  { left: '52.631%', top: '-97.406%', i: 3 },
  { left: '79.374%', top: '-122.170%', i: 4 },
];

const COINS = [
  { src: '/images/koin-minyak.png', alt: 'minyak', left: '6.970%', top: '33.255%', i: 0 },
  { src: '/images/koin-emas.png', alt: 'emas', left: '15.078%', top: '65.802%', i: 1 },
  { src: '/images/koin-jagung.png', alt: 'jagung', left: '42.959%', top: '32.783%', i: 2 },
  { src: '/images/koin-gandum.png', alt: 'gandum', left: '50.640%', top: '65.802%', i: 3 },
  { src: '/images/koin-kayu.png', alt: 'kayu', left: '77.383%', top: '41.038%', i: 4 },
];

export default function HeroAnimasi() {
  return (
    <div className="hero-anim" aria-hidden="true">
      {BEAMS.map((b) => (
        <div key={`bw-${b.i}`} className="bw" style={{ left: b.left, top: b.top, '--i': b.i }}>
          <i className="bmx"></i>
        </div>
      ))}
      {COINS.map((c) => (
        <div key={`cw-${c.i}`} className="cw" style={{ left: c.left, top: c.top, width: '19.346%', '--i': c.i }}>
          <img className="cn" src={c.src} alt={c.alt} draggable="false" />
        </div>
      ))}
    </div>
  );
}
