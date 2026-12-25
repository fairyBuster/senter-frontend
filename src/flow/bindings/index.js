// Binding registry for PageBinder: maps page slugs to their hydration
// functions and declares which routes require an authenticated session.
import { bindLogin, bindDaftar } from './auth.js';
import {
  bindBeranda,
  bindKomoditi,
  bindDetailKomoditi,
  bindKonfirmasiPembayaran,
  bindKomoditasSaya1,
  bindKomoditasSaya2,
  bindNotifikasi,
} from './market.js';
import {
  bindIsiUlang1,
  bindIsiUlang2,
  bindIsiUlang3,
  bindTarikDana1,
  bindTarikDana2,
  bindIkatBank1,
  bindIkatBank2,
  bindIkatBank3,
} from './finance.js';
import {
  bindProfil,
  bindDataPribadi,
  bindKeamanan,
  bindAuthenticator,
  bindUbahFotoProfil,
  bindBahasa,
  bindRank,
  bindNotifDataTersimpan,
  bindNotifHapusAkun,
} from './profile.js';
import {
  bindAbsenHarian,
  bindTantangan,
  bindLuckyDraw,
  bindDetailTeman,
  bindDetailTemanLengkap,
  bindUndangan1,
  bindUndangan2,
  bindUndangan3,
} from './engage.js';
import {
  bindLanding,
  bindFaq,
  bindPusatBantuan,
  bindChatBantuan,
  bindKontakBantuan,
  bindHubungiKami,
  bindLaporkanMasalah,
  bindReview,
  bindTulisReview,
  bindDaftarWebinar,
  bindBerita,
  bindDetailBerita,
  bindDetailBeritaBeranda,
  bindRiwayatBonus,
  bindRiwayatKomoditi,
  bindRiwayatIsiSaldo,
  bindRiwayatKehadiran,
  bindRiwayatLainnya,
  bindRiwayatReferral,
  bindRiwayatTarikDana,
} from './content.js';

export const BINDINGS = {
  // Auth
  login: bindLogin,
  daftar: bindDaftar,

  // Market / home
  beranda: bindBeranda,
  komoditi: bindKomoditi,
  'detail-komoditi': bindDetailKomoditi,
  'konfirmasi-pembayaran': bindKonfirmasiPembayaran,
  'komoditas-saya-1': bindKomoditasSaya1,
  'komoditas-saya-2': bindKomoditasSaya2,
  notifikasi: bindNotifikasi,

  // Finance
  'isi-ulang-1': bindIsiUlang1,
  'isi-ulang-2': bindIsiUlang2,
  'isi-ulang-3': bindIsiUlang3,
  'tarik-dana-1': bindTarikDana1,
  'tarik-dana-2': bindTarikDana2,
  'ikat-bank-1': bindIkatBank1,
  'ikat-bank-2': bindIkatBank2,
  'ikat-bank-3': bindIkatBank3,

  // Profile
  profil: bindProfil,
  'data-pribadi': bindDataPribadi,
  keamanan: bindKeamanan,
  authenticator: bindAuthenticator,
  'ubah-foto-profil': bindUbahFotoProfil,
  bahasa: bindBahasa,
  rank: bindRank,
  'notif-data-tersimpan': bindNotifDataTersimpan,
  'notif-hapus-akun': bindNotifHapusAkun,

  // Engagement
  'absen-harian': bindAbsenHarian,
  tantangan: bindTantangan,
  'lucky-draw': bindLuckyDraw,
  'detail-teman': bindDetailTeman,
  'detail-teman-lengkap': bindDetailTemanLengkap,
  'undangan-1': bindUndangan1,
  'undangan-2': bindUndangan2,
  'undangan-3': bindUndangan3,

  // Landing
  landing: bindLanding,

  // Content: help, reviews, news, riwayat
  faq: bindFaq,
  'pusat-bantuan': bindPusatBantuan,
  'chat-bantuan': bindChatBantuan,
  'kontak-bantuan': bindKontakBantuan,
  'hubungi-kami': bindHubungiKami,
  'laporkan-masalah': bindLaporkanMasalah,
  review: bindReview,
  'tulis-review': bindTulisReview,
  'daftar-webinar': bindDaftarWebinar,
  berita: bindBerita,
  'detail-berita': bindDetailBerita,
  'detail-berita-beranda': bindDetailBeritaBeranda,
  'riwayat-bonus': bindRiwayatBonus,
  'riwayat-komoditi': bindRiwayatKomoditi,
  'riwayat-isi-saldo': bindRiwayatIsiSaldo,
  'riwayat-kehadiran': bindRiwayatKehadiran,
  'riwayat-lainnya': bindRiwayatLainnya,
  'riwayat-referral': bindRiwayatReferral,
  'riwayat-tarik-dana': bindRiwayatTarikDana,
};

// Slugs that require a logged-in session (everything behind the app shell).
export const PROTECTED_SLUGS = new Set([
  // Market / home
  'beranda',
  'komoditi',
  'detail-komoditi',
  'konfirmasi-pembayaran',
  'komoditas-saya-1',
  'komoditas-saya-2',
  'notifikasi',
  // Finance
  'isi-ulang-1',
  'isi-ulang-2',
  'isi-ulang-3',
  'tarik-dana-1',
  'tarik-dana-2',
  'ikat-bank-1',
  'ikat-bank-2',
  'ikat-bank-3',
  // Profile
  'profil',
  'data-pribadi',
  'keamanan',
  'ubah-foto-profil',
  'bahasa',
  'authenticator',
  'rank',
  'notif-data-tersimpan',
  'notif-hapus-akun',
  // Engagement
  'absen-harian',
  'tantangan',
  'lucky-draw',
  'detail-teman',
  'detail-teman-lengkap',
  'undangan-1',
  'undangan-2',
  'undangan-3',
  // Content
  'chat-bantuan',
  'tulis-review',
  'riwayat-transaksi',
  'riwayat-bonus',
  'riwayat-komoditi',
  'riwayat-isi-saldo',
  'riwayat-kehadiran',
  'riwayat-lainnya',
  'riwayat-referral',
  'riwayat-tarik-dana',
]);

// Public auth pages that should bounce logged-in users to the app.
export const AUTH_ONLY_SLUGS = new Set(['login', 'daftar']);
