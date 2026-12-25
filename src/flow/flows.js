// Complete navigation flow map for the SNTR Figma export.
// Every page and overlay gets an ordered list of rules; the first rule that
// matches the clicked element (walking up from the click target) wins.
//
// Rule fields:
//   matchers: tag, cls (all tokens), notCls, id, alt, sel, nth (1-based in root), has (selector), href, text
//   actions : to (path), back (true | fallback path), overlay (id), close (true),
//             do (custom action) + arg, toast (text)

// ---------------------------------------------------------------------------
// Global rules (evaluated after the current page / overlay rules)
// ---------------------------------------------------------------------------
export const GLOBAL_RULES = [
  // App bottom navigation
  { tag: 'a', cls: 'nav-item', text: 'Beranda', to: '/beranda' },
  { tag: 'a', cls: 'nav-item', text: 'Instrumen', to: '/komoditi' },
  { tag: 'a', cls: 'nav-item', text: 'Milik saya', to: '/komoditas-saya' },
  { tag: 'a', cls: 'nav-item', text: 'Review', to: '/review' },
  { tag: 'a', cls: 'nav-item', text: 'Profil', to: '/profil' },

  // Public site footer / breadcrumbs
  { tag: 'a', text: 'Beranda', to: '/' },
  { tag: 'a', text: 'Tentang Kami', to: '/about' },
  { tag: 'a', text: 'Tim Pengajar', to: '/trainning' },
  { tag: 'a', text: 'Karier', to: '/karir' },
  { tag: 'a', text: 'Berita', to: '/berita' },
  { tag: 'a', text: 'Materi Edukasi', to: '/faq' },
  { tag: 'a', text: 'Akun Demo', to: '/login' },
  { tag: 'a', text: 'Webinar', to: '/webinar' },
  { tag: 'a', text: 'Kamus Istilah', to: '/kamus-istilah' },
  { tag: 'a', text: 'Pusat Bantuan', to: '/customer' },
  { tag: 'a', text: 'FAQ', to: '/faq' },
  { tag: 'a', text: 'Hubungi Kami', to: '/customer' },
  { tag: 'a', text: 'Laporkan Masalah', to: '/laporkan-masalah' },
  { tag: 'a', text: 'Kebijakan Privasi', to: '/kebijakan-privasi' },
  { tag: 'a', text: 'Syarat & Ketentuan', to: '/syarat-ketentuan' },
  { tag: 'a', text: 'Disclaimer', to: '/disclaimer' },
  { tag: 'a', text: 'Kebijakan Konten', to: '/kebijakan-konten' },
  { tag: 'a', text: 'Kebijakan Cookie', to: '/kebijakan-cookie' },
  { tag: 'a', text: 'Peta Situs', to: '/' },

  // In-page anchors (#section-..., #article-..., #content-...) -> smooth scroll
  { tag: 'a', href: '#*', do: 'scroll-hash' },

  // Generic back controls (fallback when there is no history)
  { cls: 'back-btn', back: '/beranda' },
  { cls: 'back-button', back: '/beranda' },
  { cls: 'btn-back', back: '/beranda' },
];

// ---------------------------------------------------------------------------
// Per-page rules
// ---------------------------------------------------------------------------
export const PAGE_RULES = {
  // ------------------------------------------------------------------ app
  'absen-harian': [
    { cls: 'history-link', to: '/riwayat/kehadiran' },
    { cls: 'absen-btn', do: 'absen-claim' },
    { cls: 'absen-btn-overlay', do: 'absen-claim' },
    { cls: 'nav-btn', has: 'img[alt="Prev"]', do: 'calendar-nav', arg: 'prev' },
    { cls: 'nav-btn', has: 'img[alt="Next"]', do: 'calendar-nav', arg: 'next' },
    { cls: 'back-btn', back: '/profil' },
  ],

  authenticator: [
    { cls: 'back-btn', back: '/profil/keamanan' },
    { cls: 'copy-btn', do: 'copy', arg: 'authenticator' },
    { cls: 'primary-btn', do: 'authenticator-verify' },
  ],

  bahasa: [
    { cls: 'back-btn', back: '/profil' },
    { cls: 'language-item', do: 'pick-language' },
    { cls: 'radio-btn', do: 'pick-language' },
    { cls: 'save-btn', to: '/profil', toast: 'Bahasa berhasil disimpan' },
  ],

  beranda: [
    { cls: 'profile-info', to: '/profil' },
    { cls: 'action-icon', has: 'img[alt="Clock"]', to: '/bantuan' },
    { cls: 'action-icon', has: 'img[alt="Bell"]', to: '/notifikasi' },
    { cls: 'action-icon', has: 'img[alt="Alert"]', to: '/bantuan/chat' },
    { cls: 'scan-icon', toast: 'Pindai QR segera hadir' },
    { cls: 'history-link', to: '/riwayat' },
    { cls: 'hide-balance-btn', do: 'hide-balance' },
    { cls: 'btn-primary', to: '/add' },
    { cls: 'btn-secondary', to: '/send' },
    { cls: 'btn-dark-gradient', to: '/komoditi' },
    { cls: 'btn-light-small', text: 'Baca', to: '/kamus' },
    { cls: 'btn-light-small', text: 'Mulai', to: '/tantangan' },
    { cls: 'close-icon', do: 'close-card' },
    { cls: 'oil-widget', to: '/komoditi/detail' },
    { cls: 'kamus-header', to: '/kamus' },
    { cls: 'action-btn', text: '*Tanya AI*', to: '/bantuan/chat' },
    { cls: 'action-btn', text: '*Kamus*', to: '/kamus' },
    { cls: 'tab', do: 'pick' },
    { cls: 'article-item', to: '/beranda/berita' },
  ],

  berita: [
    { cls: 'crumb', to: '/' },
    { cls: 'tab', do: 'pick' },
    { cls: 'newsletter-btn', do: 'newsletter-submit' },
    { cls: 'article-card', to: '/berita/detail' },
  ],

  'daftar-webinar': [
    { cls: 'breadcrumb-link', to: '/webinar' },
    { tag: 'img', cls: 'dropdown-icon', do: 'pick' },
    { cls: 'submit-btn', do: 'webinar-submit' },
  ],

  daftar: [
    { tag: 'a', text: 'Syarat Penggunaan', to: '/syarat-ketentuan' },
    { tag: 'a', text: 'Masuk', to: '/login' },
    { tag: 'img', alt: 'show password', do: 'toggle-password' },
    { cls: 'refresh-icon', do: 'refresh-captcha' },
    { tag: 'div', cls: 'checkbox-item', do: 'toggle-checkbox' },
    { cls: 'btn-primary', do: 'register-submit' },
  ],

  'data-pribadi': [
    { cls: 'back-btn', to: '/profil' },
    { cls: 'profile-photo', to: '/profil/ubah-foto' },
    { cls: 'toggle-option', do: 'pick' },
    { cls: 'btn-delete', overlay: 'logout' },
    { cls: 'btn-primary', do: 'profile-save' },
  ],

  'detail-berita-beranda': [
    { cls: 'more-articles-link', to: '/berita' },
    { cls: 'back-button', back: '/beranda' },
  ],

  'detail-berita': [],

  'karir-frontend': [
    { cls: 'job-card', text: '*Penulis*', to: '/karir/penulis' },
    { cls: 'job-card', text: '*Community Specialist*', to: '/karir/specialist' },
    { cls: 'job-card', text: '*UI/UX Designer*', to: '/karir/ui-ux' },
    { cls: 'job-card', text: '*Frontend Engineer*', to: '/karir/frontend-engineer' },
    { cls: 'btn-primary', to: '/karir/kirim-cv?posisi=frontend-engineer' },
    { cls: 'btn-icon', to: '/karir/kirim-cv?posisi=frontend-engineer' },
  ],

  'karir-penulis': [
    { cls: 'job-card', text: '*Community Specialist*', to: '/karir/specialist' },
    { cls: 'job-card', text: '*UI/UX Designer*', to: '/karir/ui-ux' },
    { cls: 'job-card', text: '*Frontend Engineer*', to: '/karir/frontend-engineer' },
    { cls: 'job-card', text: '*Penulis*', to: '/karir/penulis' },
    { cls: 'btn-primary', to: '/karir/kirim-cv?posisi=penulis' },
    { cls: 'btn-icon', to: '/karir/kirim-cv?posisi=penulis' },
  ],

  'karir-specialist': [
    { cls: 'job-card', text: '*UI/UX Designer*', to: '/karir/ui-ux' },
    { cls: 'job-card', text: '*Frontend Engineer*', to: '/karir/frontend-engineer' },
    { cls: 'job-card', text: '*Penulis*', to: '/karir/penulis' },
    { cls: 'job-card', text: '*Community Specialist*', to: '/karir/specialist' },
    { cls: 'btn-primary', to: '/karir/kirim-cv?posisi=specialist' },
    { cls: 'btn-icon', to: '/karir/kirim-cv?posisi=specialist' },
  ],

  'karir-ui-ux': [
    { cls: 'job-card', text: '*Frontend Engineer*', to: '/karir/frontend-engineer' },
    { cls: 'job-card', text: '*Penulis*', to: '/karir/penulis' },
    { cls: 'job-card', text: '*Community Specialist*', to: '/karir/specialist' },
    { cls: 'job-card', text: '*UI/UX Designer*', to: '/karir/ui-ux' },
    { cls: 'btn-primary', to: '/karir/kirim-cv?posisi=ui-ux' },
    { cls: 'btn-icon', to: '/karir/kirim-cv?posisi=ui-ux' },
  ],

  'detail-komoditi': [
    { sel: '.icon-btn', nth: 1, back: '/komoditi' },
    { sel: '.icon-btn', nth: 2, do: 'toggle-favorite' },
    { cls: 'time-btn', do: 'pick' },
    { cls: 'primary-btn', to: '/konfirmasi-pembayaran' },
  ],

  'detail-teman-lengkap': [
    { sel: 'button.icon-btn', nth: 1, back: '/profil' },
    { sel: 'button.icon-btn', nth: 2, to: '/riwayat/referral' },
    { tag: 'img', alt: 'Back', back: '/profil' },
    { tag: 'img', alt: 'Info', to: '/riwayat/referral' },
    { cls: 'level-row', do: 'pick' },
    { cls: 'filter-pill', do: 'pick' },
  ],

  'detail-teman': [
    { sel: '.icon-btn', nth: 1, back: '/profil' },
    { sel: '.icon-btn', nth: 2, to: '/detail-teman/lengkap' },
    { cls: 'copy-btn', do: 'copy', arg: 'referral' },
    { cls: 'invite-btn', to: '/undangan' },
  ],

  disclaimer: [],

  faq: [],

  'hubungi-kami': [
    { cls: 'breadcrumb-link', to: '/' },
    { cls: 'submit-btn', do: 'hubungi-submit' },
  ],

  'isi-ulang-1': [
    { cls: 'back-btn', to: '/beranda' },
    { cls: 'btn-primary', do: 'deposit-continue' },
  ],

  'isi-ulang-2': [
    { cls: 'back-btn', back: '/add' },
    { cls: 'deposit-change', to: '/add' },
    { cls: 'qris-card', do: 'pick' },
    { cls: 'method-card-disabled', toast: 'Metode ini segera hadir' },
    { cls: 'primary-btn', do: 'deposit-initiate' },
  ],

  'isi-ulang-3': [
    { cls: 'back-btn', back: '/add/metode' },
    { cls: 'action-btn', text: '*Simpan QR*', do: 'save-image' },
    { cls: 'action-btn', text: '*Bagikan*', do: 'save-image' },
    { cls: 'btn-primary', to: '/riwayat/add' },
    { cls: 'btn-secondary', to: '/add/metode' },
  ],

  'kontak-bantuan': [
    { cls: 'back-btn', back: '/beranda' },
    { cls: 'list-item', text: '*CS online*', to: '/bantuan/chat' },
    { cls: 'list-item', text: '*CS Telegram*', to: '/bantuan/chat' },
    { cls: 'list-item', text: '*Telepon*', toast: 'Memanggil 021 2903 5132' },
    { cls: 'list-item', text: '*Email*', toast: 'Membuka aplikasi email' },
    { cls: 'list-item', text: '*Saluran Telegram*', overlay: 'popup-beranda' },
    { cls: 'list-item', text: '*Saluran WhatsApp*', overlay: 'popup-beranda' },
    { cls: 'list-item', text: '*Pusat bantuan*', to: '/profil/pusat-bantuan' },
    { cls: 'list-item', text: '*Laporkan masalah*', to: '/laporkan-masalah' },
  ],

  notifikasi: [{ cls: 'back-button', to: '/beranda' }],

  'chat-bantuan': [
    { cls: 'back-btn', back: '/bantuan' },
    { cls: 'attach-btn', toast: 'Pilih file untuk dilampirkan' },
    { cls: 'send-btn', do: 'send-chat' },
  ],

  'ikat-bank-1': [
    { cls: 'back-btn', back: '/profil' },
    { cls: 'bank-card', do: 'select-bank-account' },
  ],

  'ikat-bank-2': [
    { cls: 'back-btn', back: '/bind' },
    { cls: 'dropdown-item', do: 'pick-bank' },
    { cls: 'dropdown', do: 'bank-picker-toggle' },
    { cls: 'submit-btn', do: 'bank-save' },
  ],

  'ikat-bank-3': [
    { cls: 'back-btn', back: '/bind/form' },
    { cls: 'select-trigger', do: 'bank-picker-toggle' },
    { cls: 'dropdown-item', do: 'pick-bank' },
    { cls: 'view-more-btn', toast: 'Semua bank sudah ditampilkan' },
    { cls: 'primary-action-btn', do: 'bank-save' },
  ],

  'kamus-istilah': [],
  kamus: [{ cls: 'back-btn', back: '/beranda' }],

  karir: [
    { cls: 'filter-pill', do: 'pick' },
    { sel: '.job-link', nth: 1, to: '/karir/ui-ux' },
    { sel: '.job-link', nth: 2, to: '/karir/frontend-engineer' },
    { sel: '.job-link', nth: 3, to: '/karir/penulis' },
    { sel: '.job-link', nth: 4, to: '/karir/specialist' },
    { sel: '.job-card', nth: 1, to: '/karir/ui-ux' },
    { sel: '.job-card', nth: 2, to: '/karir/frontend-engineer' },
    { sel: '.job-card', nth: 3, to: '/karir/penulis' },
    { sel: '.job-card', nth: 4, to: '/karir/specialist' },
    { cls: 'cta-button', to: '/karir/kirim-cv' },
  ],

  keamanan: [
    { cls: 'back-btn', back: '/profil' },
    { tag: 'img', alt: 'Show Password', do: 'toggle-password' },
    { cls: 'toggle-switch', do: 'toggle-switch' },
    { cls: 'primary-btn', do: 'password-change' },
    { cls: 'secondary-btn', to: '/profil/authenticator' },
  ],

  'kebijakan-cookie': [],
  'kebijakan-konten': [],
  'kebijakan-privasi-profil': [{ cls: 'back-btn', back: '/profil' }],
  'kebijakan-privasi': [],

  'kirim-cv': [
    { cls: 'breadcrumb-job', do: 'open-job' },
    { tag: 'a', text: 'UI/UX Designer', to: '/karir/ui-ux' },
    { cls: 'btn-ganti', do: 'job-picker' },
    { cls: 'checkbox-container', do: 'toggle-check' },
    { cls: 'btn-submit', do: 'apply-submit' },
  ],

  'komoditas-saya-1': [
    { tag: 'img', alt: 'info', do: 'hide-balance' },
    { cls: 'tab-item', do: 'pick' },
    { cls: 'product-card', to: '/riwayat/komoditi' },
    { cls: 'card-footer', to: '/riwayat/komoditi' },
  ],

  'komoditas-saya-2': [
    { tag: 'img', alt: 'info', toast: 'Nilai posisi adalah total nilai komoditi yang sedang kamu pegang' },
    { cls: 'tab', do: 'pick' },
    { cls: 'product-card', to: '/riwayat/komoditi' },
    { cls: 'nav-item', text: 'Beranda', to: '/beranda' },
    { cls: 'nav-item', text: 'Instrumen', to: '/komoditi' },
    { cls: 'nav-item', text: 'Milik saya', to: '/komoditas-saya' },
    { cls: 'nav-item', text: 'Review', to: '/review' },
    { cls: 'nav-item', text: 'Profil', to: '/profil' },
  ],

  komoditi: [
    { cls: 'search-btn', toast: 'Pencarian instrumen segera hadir' },
    { cls: 'btn-primary', to: '/add' },
    { cls: 'btn-secondary', to: '/send' },
    { cls: 'pill', do: 'pick' },
    { cls: 'btn-action', to: '/komoditi/detail' },
    { cls: 'instrument-card', to: '/komoditi/detail' },
    { cls: 'info-box', to: '/komoditi/detail' },
  ],

  'konfirmasi-pembayaran': [
    { cls: 'back-btn', back: '/komoditi/detail' },
    // Tombol +/- stepper cuma tampilan, sengaja tidak berfungsi (noop).
    { sel: '.step-btn', nth: 1, do: 'noop' },
    { sel: '.step-btn', nth: 2, do: 'noop' },
    { cls: 'confirm-btn', do: 'purchase-confirm' },
  ],

  landing: [
    { tag: 'a', cls: 'hero-cta', text: '*Mulai belajar*', to: '/login' },
    { cls: 'feature-card', text: '*Materi edukasi*', to: '/kamus' },
    { cls: 'feature-card', text: '*Akun demo*', to: '/login' },
    { cls: 'feature-card', text: '*Webinar*', to: '/webinar' },
    { cls: 'commodity-card', to: '/komoditi/detail' },
    { cls: 'faq-card', do: 'toggle-faq' },
    { tag: 'a', cls: 'btn-primary', text: '*Kirim pesan*', to: '/customer' },
  ],

  'laporkan-masalah': [
    { cls: 'pill', do: 'pick' },
    { cls: 'btn-submit', do: 'laporkan-submit' },
  ],

  login: [
    { cls: 'forgot-password', do: 'forgot-password' },
    { tag: 'a', cls: 'text-blue', to: '/daftar' },
    { tag: 'img', cls: 'cursor-pointer', do: 'toggle-password' },
    { cls: 'remember-me', do: 'toggle-check' },
    { cls: 'custom-checkbox', do: 'toggle-check' },
    { cls: 'btn-submit', do: 'login-submit' },
  ],

  'lucky-draw': [
    { cls: 'see-all', to: '/riwayat/lainnya' },
    { cls: 'back-btn', back: '/profil' },
    { cls: 'center-item', do: 'spin-roulette' },
  ],

  'undangan-1': [
    { cls: 'back-btn', back: '/detail-teman' },
    { cls: 'copy-btn', do: 'copy', arg: 'invite' },
    { cls: 'theme-btn', do: 'pick' },
    { cls: 'share-btn', do: 'share' },
    { cls: 'btn-secondary', do: 'save-card' },
    { cls: 'btn-primary', do: 'copy', arg: 'invite' },
  ],

  'undangan-2': [
    { cls: 'back-btn', back: '/detail-teman' },
    { cls: 'copy-btn', do: 'copy', arg: 'invite' },
    { cls: 'theme-btn', do: 'pick' },
    { cls: 'share-btn', do: 'share' },
    { cls: 'btn-secondary', do: 'save-card' },
    { cls: 'btn-primary', do: 'copy', arg: 'invite' },
  ],

  'undangan-3': [
    { cls: 'back-btn', back: '/detail-teman' },
    { cls: 'btn-copy', do: 'copy', arg: 'invite' },
    { cls: 'theme-btn', do: 'pick' },
    { cls: 'share-item', do: 'share' },
    { cls: 'btn-secondary', do: 'save-card' },
    { cls: 'btn-primary', do: 'copy', arg: 'invite' },
  ],

  'notif-data-tersimpan': [
    { cls: 'back-btn', to: '/profil/ubah' },
    { cls: 'modal-btn', to: '/profil/ubah' },
  ],

  'notif-hapus-akun': [
    { cls: 'back-btn', to: '/profil/ubah' },
    { cls: 'modal-checkbox', do: 'toggle-check' },
    { cls: 'btn-cancel', to: '/profil/ubah' },
    { cls: 'btn-delete', to: '/profil/ubah', toast: 'Permintaan terkirim' },
  ],

  profil: [
    { tag: 'a', cls: 'link-text', text: '*Lihat rank*', to: '/rank' },
    { tag: 'a', cls: 'link-text', text: '*Lihat detail*', to: '/detail-teman/lengkap' },
    { cls: 'btn-white', to: '/add' },
    { cls: 'btn-glass', to: '/send' },
    { cls: 'code-box', do: 'copy', arg: 'referral' },
    { cls: 'avatar', to: '/profil/ubah-foto' },
    { cls: 'riwayat-card', to: '/riwayat' },
    { cls: 'security-card', to: '/profil/keamanan' },
    { cls: 'menu-card', text: '*Lucky draw*', to: '/hadiah' },
    { cls: 'menu-card', text: '*Absen harian*', to: '/absen-harian' },
    { cls: 'menu-card', text: '*Kartu bank*', to: '/bind' },
    { cls: 'menu-card', text: '*Data pribadi*', to: '/profil/ubah' },
    { cls: 'menu-card', text: '*Unduh aplikasi*', toast: 'Aplikasi segera tersedia di Play Store & App Store' },
    { cls: 'list-card', text: '*Saluran Telegram*', overlay: 'popup-beranda' },
    { cls: 'list-card', text: '*Saluran WhatsApp*', overlay: 'popup-beranda' },
    { cls: 'list-card', text: '*CS Telegram*', to: '/bantuan/chat' },
    { cls: 'list-item', text: '*Notifikasi*', to: '/notifikasi' },
    { cls: 'list-item', text: '*Bahasa*', to: '/profil/bahasa' },
    { cls: 'list-item', text: '*Pusat bantuan*', to: '/profil/pusat-bantuan' },
    { cls: 'list-item', text: '*Hubungi kami*', to: '/customer' },
    { cls: 'list-item', text: '*Tentang kami*', to: '/profil/about' },
    { cls: 'list-item', text: '*Syarat & ketentuan*', to: '/profil/syarat-ketentuan' },
    { cls: 'list-item', text: '*Kebijakan privasi*', to: '/profil/kebijakan-privasi' },
    { cls: 'btn-logout', overlay: 'logout' },
  ],

  'pusat-bantuan': [{ cls: 'back-button', back: '/profil' }],
  rank: [{ cls: 'back-btn', back: '/profil' }],

  review: [
    { cls: 'btn-tulis', to: '/review/tulis' },
    { cls: 'tab', do: 'pick' },
  ],

  'riwayat-bonus': [{ cls: 'back-btn', back: '/riwayat' }],
  'riwayat-komoditi': [{ cls: 'btn-back', back: '/riwayat' }],
  'riwayat-isi-saldo': [{ cls: 'back-btn', back: '/riwayat' }],
  'riwayat-kehadiran': [{ cls: 'back-button', back: '/riwayat' }],
  'riwayat-lainnya': [{ cls: 'back-btn', back: '/riwayat' }],
  'riwayat-referral': [{ cls: 'back-btn', back: '/riwayat' }],

  'riwayat-tarik-dana': [{ cls: 'back-btn', to: '/beranda' }],

  'riwayat-transaksi': [
    { cls: 'back-button', back: '/profil' },
    { cls: 'category-card', text: '*Isi saldo*', to: '/riwayat/add' },
    { cls: 'category-card', text: '*Tarik dana*', to: '/riwayat/send' },
    { cls: 'category-card', text: '*Hasil komoditi*', to: '/riwayat/komoditi' },
    { cls: 'category-card', text: '*Referral*', to: '/riwayat/referral' },
    { cls: 'category-card', text: '*Kehadiran*', to: '/riwayat/kehadiran' },
    { cls: 'category-card', text: '*Bonus*', to: '/riwayat/bonus' },
    { cls: 'category-card', text: '*Lainnya*', to: '/riwayat/lainnya' },
  ],

  'syarat-ketentuan-profil': [{ cls: 'back-button', back: '/profil' }],
  'syarat-ketentuan': [],

  tantangan: [
    { cls: 'back-btn', back: '/beranda' },
    { cls: 'cta-button', to: '/undangan' },
    { cls: 'btn-claim', do: 'mission-claim' },
  ],

  'tarik-dana-1': [
    { cls: 'back-btn', back: '/beranda' },
    { cls: 'history-link', to: '/riwayat/send' },
    { cls: 'change-account-btn', toast: 'Untuk mengubah rekening tolong hubungi layanan pelanggan' },
    { cls: 'submit-btn', do: 'withdraw-submit' },
  ],

  'tarik-dana-2': [
    { cls: 'close-btn', to: '/beranda' },
    { cls: 'btn-close', to: '/beranda' },
    { cls: 'btn', text: 'Kembali ke Beranda', to: '/beranda' },
    { cls: 'btn-primary', text: 'Kembali ke Beranda', to: '/beranda' },
    { cls: 'btn', text: 'Lihat Riwayat', to: '/riwayat/send' },
    { cls: 'btn-secondary', text: 'Lihat Riwayat', to: '/riwayat/send' },
    { cls: 'btn', text: 'Tarik Ulang', to: '/send' },
    { cls: 'btn', text: 'Hubungi CS', to: '/bantuan' },
  ],

  'tarik-dana-4': [
    { cls: 'btn-close', to: '/beranda' },
    { cls: 'btn-primary', to: '/beranda' },
    { cls: 'btn-secondary', to: '/riwayat/send' },
  ],

  'tarik-dana-5': [
    { cls: 'btn-close', to: '/beranda' },
    { cls: 'btn', text: 'Tarik Ulang', to: '/send' },
    { cls: 'btn', text: 'Hubungi CS', to: '/bantuan' },
  ],

  'tentang-kami-profil': [{ cls: 'back-button', back: '/profil' }],

  'tentang-kami': [{ tag: 'a', cls: 'btn-primary', to: '/daftar' }],

  'tim-pengajar': [{ cls: 'btn-primary', to: '/customer' }],

  'tulis-review': [
    { cls: 'stat-tab', do: 'pick' },
    { cls: 'btn-tulis', do: 'scroll-to', arg: '.modal-container' },
    { cls: 'overlay-bg', to: '/review' },
    { cls: 'close-btn', to: '/review' },
    { cls: 'upload-slot', toast: 'Pilih foto dari galeri' },
    { cls: 'submit-btn', do: 'review-submit' },
  ],

  'ubah-foto-profil': [
    { cls: 'back-btn', back: '/profil' },
    { cls: 'option-btn', text: '*Ambil foto*', toast: 'Membuka kamera…' },
    { cls: 'option-btn', text: '*Pilih dari galeri*', toast: 'Memilih foto dari galeri…' },
    { cls: 'option-btn', text: '*Hapus foto*', to: '/profil', toast: 'Foto profil dikembalikan ke bawaan' },
    { cls: 'cancel-btn', to: '/profil' },
  ],

  webinar: [{ cls: 'card-btn', do: 'webinar-pick' }],
};

// ---------------------------------------------------------------------------
// Overlay rules (popups / notifications)
// ---------------------------------------------------------------------------
export const OVERLAY_RULES = {
  'login-berhasil': [
    { cls: 'modal-button', do: 'login-success' },
    { cls: 'modal-button-wrapper', do: 'login-success' },
  ],

  'register-gagal': [{ cls: 'modal-button', close: true }],

  'register-loading': [],

  'lamaran-terkirim': [
    { cls: 'btn-primary', close: true, to: '/karir' },
    { cls: 'btn-secondary', close: true, to: '/karir' },
  ],

  'popup-beranda': [
    { tag: 'a', cls: 'link-card', text: '*Saluran Telegram*', close: true, toast: 'Membuka Saluran Telegram' },
    { tag: 'a', cls: 'link-card', text: '*WhatsApp*', close: true, toast: 'Membuka WhatsApp' },
    { tag: 'a', cls: 'link-card', text: '*Telegram*', close: true, toast: 'Membuka Telegram' },
    { tag: 'a', cls: 'link-card', close: true, toast: 'Membuka tautan' },
    { cls: 'btn-close', close: true },
  ],

  'absen-berhasil': [{ cls: 'modal-btn', close: true }],

  logout: [
    { cls: 'btn-secondary', close: true },
    { cls: 'btn-primary', close: true, do: 'logout' },
  ],

  'lucky-draw': [
    { cls: 'btn-primary', close: true, do: 'spin-again' },
    { cls: 'btn-secondary', close: true },
  ],

  'tantangan-sukses': [{ cls: 'btn-primary', close: true, toast: 'Hadiah tantangan berhasil diklaim' }],

  'popup-login': [{ cls: 'pcl', close: true }],
};
