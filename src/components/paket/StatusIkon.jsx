import { useEffect, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';

// Ikon status halaman Tarik dana:
// - berputar     : loop terus (Tarik dana 2 - Menunggu)
// - sukses       : "muncul" 0.67 detik sekali, lalu "loop" 3 detik berulang (Tarik dana 4 - Terkirim)
// - dikembalikan : "muncul" 0.67 detik sekali, lalu "loop" 3 detik berulang (Tarik dana 5 - Dikembalikan)
const ICONS = {
  berputar: {
    diam: '/images/ikon-berputar-diam.png',
    main: '/images/ikon-berputar.webp',
  },
  sukses: {
    diam: '/images/ikon-sukses-diam.png',
    muncul: '/images/ikon-sukses-muncul.webp',
    loop: '/images/ikon-sukses-loop.webp',
  },
  dikembalikan: {
    diam: '/images/ikon-dikembalikan-diam.png',
    muncul: '/images/ikon-dikembalikan-muncul.webp',
    loop: '/images/ikon-dikembalikan-loop.webp',
  },
};

const MUNCUL_MS = 670;

export default function StatusIkon({ type = 'berputar', className = '' }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState('muncul');

  useEffect(() => {
    setPhase('muncul');
    if (reduced || type === 'berputar') return undefined;
    const t = window.setTimeout(() => setPhase('loop'), MUNCUL_MS);
    return () => window.clearTimeout(t);
  }, [type, reduced]);

  const icon = ICONS[type] || ICONS.berputar;
  let src;
  if (reduced) src = icon.diam;
  else if (type === 'berputar') src = icon.main;
  else src = phase === 'loop' ? icon.loop : icon.muncul;

  return <img src={src} alt="" className={`paket-status ${className}`.trim()} aria-hidden="true" draggable="false" />;
}
