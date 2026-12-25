// Finance bindings: isi-ulang 1-3, tarik-dana 1/2, ikat-bank 1-3.
import { api } from '../../lib/api.js';
import { qs, qsa, on, replaceWithInput, formatRibuanInput } from '../../lib/dom.js';
import { getUser } from '../../lib/session.js';
import { flowStore } from '../../lib/store.js';
import {
  rupiah, numberID, digitsOf, toNumber, formatDateShort, timeColon, maskAccount, maskName, mediaUrl, parseDate,
} from '../../lib/format.js';
import { fetchAll, asList, safe, setText, setImg, renderClones } from './shared.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function fixBrandCopy(root) {
  qsa('.notes-text, .note-text, .info-text', root).forEach((node) => {
    if (node.textContent.includes('Lorem')) {
      node.textContent = node.textContent.replace(/Lorem/g, 'Sentra');
    }
  });
}

// Replace a static amount span with a real formatted numeric input that the
// flow actions can read through `data-amount-input`.
function amountInput(span, initial) {
  if (!span) return null;
  const input = replaceWithInput(span, {
    inputMode: 'numeric',
    placeholder: '0',
    value: initial ? numberID(initial) : '',
    autocomplete: 'off',
    attrs: { 'data-amount-input': '', 'data-amount-value': '' },
  });
  if (!input) return null;
  const off = formatRibuanInput(input, { maxDigits: 12 });
  return { input, off };
}

function mapUserBanks(userBanks, bankMaster) {
  const byId = new Map();
  for (const b of bankMaster || []) byId.set(Number(b.id), b);
  return (userBanks || []).map((ub) => {
    const master = byId.get(Number(ub.bank)) || {};
    return {
      id: ub.id,
      bankId: ub.bank,
      name: ub.bank_name || master.name || 'Bank',
      code: ub.bank_code || master.code || '',
      accountNumber: ub.account_number || '',
      accountName: ub.account_name || '',
      isDefault: Boolean(ub.is_default),
      feePercent: toNumber(ub.withdrawal_fee ?? master.withdrawal_fee ?? 0),
      feeFixed: toNumber(ub.withdrawal_fee_fixed ?? master.withdrawal_fee_fixed ?? 0),
      minWithdrawal: toNumber(master.min_withdrawal ?? 0),
      maxWithdrawal: toNumber(master.max_withdrawal ?? 0),
      logo: ub.bank_logo || master.logo || '',
    };
  });
}

function bankMark(bank) {
  const code = String((bank && bank.code) || '').trim();
  if (code) return code.replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase();
  const name = String((bank && bank.name) || '').trim();
  return name.replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase() || '?';
}

// Fill a bank logo <img> with the bank's logo; when the bank has no logo (or
// the image fails to load) hide it and show the bank initials instead.
function renderBankLogo(img, wrapper, bank) {
  if (!img) return;
  img.alt = (bank && bank.name) || 'Bank';
  const showMark = () => {
    img.classList.add('sntr-hidden');
    img.removeAttribute('src');
    if (!wrapper) return;
    let mark = qs('.bank-logo-mark', wrapper);
    if (!mark) {
      mark = document.createElement('span');
      mark.className = 'bank-logo-mark';
      mark.style.cssText = [
        'width:56px', 'height:30px', 'border-radius:8px',
        'background:#f8fafc', 'border:1px solid #cbd5e1',
        'display:flex', 'align-items:center', 'justify-content:center',
        'font-size:11px', 'font-weight:700', 'color:#64748b', 'letter-spacing:0.3px',
      ].join(';');
      wrapper.appendChild(mark);
    }
    mark.textContent = bankMark(bank);
    mark.classList.remove('sntr-hidden');
  };
  if (!mediaUrl(bank && bank.logo)) {
    showMark();
    return;
  }
  img.classList.remove('sntr-hidden');
  const stale = qs('.bank-logo-mark', wrapper || img.parentElement);
  if (stale) stale.remove();
  img.onerror = () => {
    img.onerror = null;
    showMark();
  };
  setImg(img, bank.logo);
}

function fillBankLogo(placeholder, bank) {
  if (!placeholder) return;
  const src = mediaUrl(bank && bank.logo);
  if (src) {
    placeholder.textContent = '';
    const img = document.createElement('img');
    img.src = src;
    img.alt = bank.name || 'Bank';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'contain';
    img.style.borderRadius = '4px';
    placeholder.appendChild(img);
  } else {
    placeholder.textContent = bankMark(bank);
  }
}

function bankTextInput(span, { field, placeholder, value, numeric }) {
  if (!span) return null;
  const input = replaceWithInput(span, {
    inputMode: numeric ? 'numeric' : undefined,
    placeholder,
    value: value || '',
    autocomplete: numeric ? 'off' : 'name',
    attrs: { 'data-bank-field': field },
  });
  if (!input) return null;
  input.style.color = '#0f172a';
  if (numeric) {
    input.maxLength = 20;
    input.addEventListener('input', () => {
      const digits = digitsOf(input.value).slice(0, 20);
      if (input.value !== digits) input.value = digits;
    });
  }
  return input;
}

// ---------------------------------------------------------------------------
// Isi ulang (deposit)
// ---------------------------------------------------------------------------

export function bindIsiUlang1(root) {
  // Nominal tidak diisi otomatis: buang sisa depositAmount dari sesi
  // sebelumnya dan mulai dengan input kosong, user mengetik sendiri.
  flowStore.remove('depositAmount');
  const amount = amountInput(qs('.amount-input .amount', root));
  if (!amount) return null;
  return () => amount.off();
}

export function bindIsiUlang2(root, ctx) {
  const amount = Number(flowStore.get('depositAmount') || 0);
  if (!amount || amount < 50000) {
    ctx.showToast('Pilih jumlah deposit terlebih dahulu');
    ctx.go('/add');
    return null;
  }
  const text = rupiah(amount);
  setText(qs('.deposit-amount', root), text);
  setText(qs('.total-amount', root), text);
  return null;
}

export function bindIsiUlang3(root, ctx) {
  const order = flowStore.get('depositOrder');
  if (!order || !order.order_num) {
    ctx.showToast('Tidak ada tagihan aktif');
    ctx.go('/add');
    return null;
  }

  const total = Number(order.qris_amount ?? order.amount ?? 0);
  setText(qs('.amount-card .amount', root), rupiah(total));

  const img = qs('.qr-box img', root);
  if (img) {
    const src = mediaUrl(order.qr_image);
    if (src) {
      img.src = src;
      img.alt = 'QR Code';
    } else {
      // Never leave the mock QR artwork visible when the order has no image.
      img.classList.add('sntr-hidden');
      img.removeAttribute('src');
      const box = img.parentElement;
      if (box && !qs('.sntr-qr-empty', box)) {
        const note = document.createElement('div');
        note.className = 'sntr-empty sntr-qr-empty';
        note.textContent = 'Kode QR belum tersedia';
        box.appendChild(note);
      }
    }
  }

  const steps = qsa('.inst-content ol.steps li p', root);
  if (steps[2]) {
    steps[2].textContent = `Cek nominal ${rupiah(total)}, lalu konfirmasi pembayaran.`;
  }

  const statusEl = qs('.qr-content .status', root);
  const countdownEl = qs('.qr-content .countdown', root);
  setText(statusEl, 'Menunggu pembayaran');

  let expiresAt = 0;
  if (order.expired_at) {
    const parsed = parseDate(order.expired_at);
    if (parsed) expiresAt = parsed.getTime();
  }
  if (!expiresAt) {
    expiresAt = Number(order._local_expires || 0);
    if (!expiresAt) {
      const minutes = Number(order.expired_minutes || 30);
      expiresAt = Date.now() + minutes * 60000;
      order._local_expires = expiresAt;
      flowStore.set('depositOrder', order);
    }
  }

  let timer = null;
  const tick = () => {
    const remaining = expiresAt - Date.now();
    if (remaining <= 0) {
      setText(countdownEl, 'Kode sudah kedaluwarsa');
      setText(statusEl, 'Tagihan kedaluwarsa');
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      return;
    }
    const totalSec = Math.floor(remaining / 1000);
    const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    setText(countdownEl, `Kode berlaku sampai ${mm}:${ss}`);
  };
  tick();
  if (expiresAt - Date.now() > 0) timer = window.setInterval(tick, 1000);

  return () => {
    if (timer) window.clearInterval(timer);
  };
}

// ---------------------------------------------------------------------------
// Tarik dana (withdraw)
// ---------------------------------------------------------------------------

export function bindTarikDana1(root, ctx) {
  const { signal } = ctx;
  fixBrandCopy(root);
  let cleanupInput = null;

  (async () => {
    const [account, userBanks, banks, settings] = await Promise.all([
      safe(() => api.get('/api/auth/account-info/', { signal }), null, 'tarik-dana:account'),
      safe(() => fetchAll('/api/banks/user/', { signal }), [], 'tarik-dana:user-banks'),
      safe(() => fetchAll('/api/banks/', { signal }), [], 'tarik-dana:banks'),
      safe(() => api.get('/api/withdraw/settings/', { signal }), null, 'tarik-dana:settings'),
    ]);
    if (signal.aborted) return;

    const list = mapUserBanks(userBanks, banks);
    flowStore.set('bankAccounts', list);

    const stored = flowStore.get('selectedBankAccount');
    let chosen = stored ? list.find((a) => Number(a.id) === Number(stored.id)) : null;
    if (!chosen) chosen = list.find((a) => a.isDefault) || list[0] || null;
    if (!chosen) {
      ctx.showToast('Tambahkan rekening tujuan terlebih dahulu');
      // Replace so the back button on /bind does not bounce through
      // /send (which would redirect here again in a loop).
      ctx.go('/bind', { replace: true });
      return;
    }
    flowStore.set('selectedBankAccount', chosen);

    setText(qs('.account-card-white .bank-name', root), chosen.name);
    const owner = chosen.accountName ? ` · a.n. ${maskName(chosen.accountName)}` : '';
    setText(qs('.account-card-white .account-number', root), `${maskAccount(chosen.accountNumber)}${owner}`);
    const logo = qs('.account-card-white .bank-logo', root);
    const logoWrap = qs('.account-card-white .bank-logo-wrapper', root);
    if (logo) renderBankLogo(logo, logoWrap, chosen);

    const source = String((settings && settings.balance_source) || 'balance').toLowerCase();
    const balance = source.includes('deposit') ? toNumber(account && account.balance_deposit) : toNumber(account && account.balance);
    setText(qs('.balance-amount', root), rupiah(balance));

    const minWithdraw = Math.max(40000, chosen.minWithdrawal || 0);
    setText(qs('.min-withdrawal', root), `Minimal penarikan ${rupiah(minWithdraw)}`);

    const saved = Number(flowStore.get('withdrawAmount') || 0);
    const amount = amountInput(qs('.withdrawal-card .amount-value', root), saved);
    if (!amount) return;
    const { input, off } = amount;

    const summaryText = qs('.summary-text', root);
    const summaryAmount = qs('.summary-amount', root);
    const updateSummary = () => {
      const value = parseInt(digitsOf(input.value) || '0', 10) || 0;
      const fee = value > 0 ? Math.round(((value * chosen.feePercent) / 100) * 100) / 100 + chosen.feeFixed : 0;
      setText(summaryText, `Dana diterima · biaya ${rupiah(fee)}`);
      setText(summaryAmount, rupiah(Math.max(0, value - fee)));
      if (value > 0) flowStore.set('withdrawAmount', value);
      else flowStore.remove('withdrawAmount');
    };
    input.addEventListener('input', updateSummary);
    updateSummary();

    cleanupInput = () => {
      input.removeEventListener('input', updateSummary);
      off();
    };
  })();

  return () => {
    if (cleanupInput) cleanupInput();
  };
}

// Status penarikan yang tampil ke user hanya 4: Menunggu, Sedang diproses,
// Terkirim, Dikembalikan. REJECTED/CANCELLED/FAILED semuanya dana dikembalikan.
const WITHDRAW_STATUS = {
  PENDING: {
    badge: 'Menunggu',
    desc: 'Pengajuan masuk antrean penarikan',
    title: 'Menunggu',
    subtitle: 'Pengajuan kamu sudah kami terima dan akan segera diproses.',
    icon: 'berputar',
  },
  PROCESSING: {
    badge: 'Sedang diproses',
    desc: 'Penarikan sedang diproses oleh penyedia layanan',
    title: 'Sedang diproses',
    subtitle: 'Pengajuan kamu sedang kami proses.',
    icon: 'berputar',
  },
  COMPLETED: {
    badge: 'Terkirim',
    desc: 'Dana sudah dikirim ke rekening tujuan',
    title: 'Terkirim',
    subtitle: 'Dana sudah dikirim ke rekening tujuan kamu.',
    icon: 'sukses',
  },
  REJECTED: {
    badge: 'Dikembalikan',
    desc: 'Dana kembali ke saldo dompet',
    title: 'Dikembalikan',
    subtitle: 'Dana sudah kembali ke saldo kamu.',
    icon: 'dikembalikan',
  },
  CANCELLED: {
    badge: 'Dikembalikan',
    desc: 'Dana kembali ke saldo dompet',
    title: 'Dikembalikan',
    subtitle: 'Dana sudah kembali ke saldo kamu.',
    icon: 'dikembalikan',
  },
  FAILED: {
    badge: 'Dikembalikan',
    desc: 'Dana kembali ke saldo dompet',
    title: 'Dikembalikan',
    subtitle: 'Dana sudah kembali ke saldo kamu.',
    icon: 'dikembalikan',
  },
};

function withdrawDerived(w) {
  const stamp = w.created_at;
  const when = stamp ? `${formatDateShort(stamp)}, ${timeColon(stamp)}` : '-';
  const dest = [w.bank_name || 'Bank', maskAccount(w.bank_account_number)].filter(Boolean).join(' ');
  return {
    dest,
    when,
    fee: rupiah(w.fee ?? 0),
    net: rupiah(w.net_amount ?? w.amount ?? 0),
    amount: rupiah(w.amount ?? 0),
    id: `ID: ${w.id ?? '-'}`,
  };
}

// Satu halaman status (tarik-dana-2) punya 3 tampilan. Tampilan dipilih dari
// status terbaru di server: PENDING/PROCESSING -> pending, COMPLETED ->
// completed, REJECTED/CANCELLED/FAILED -> returned.
const WITHDRAW_VIEW_BY_STATUS = {
  COMPLETED: 'completed',
  REJECTED: 'returned',
  CANCELLED: 'returned',
  FAILED: 'returned',
};

const WITHDRAW_POLL_MS = 8000; // masih pending/processing
const WITHDRAW_IDLE_POLL_MS = 15000; // status final, tetap pantau perubahan admin
const WITHDRAW_SLOW_POLL_MS = 20000; // setelah request gagal (mis. kena throttle)

function withdrawViewKey(w) {
  const status = String((w && w.status) || 'PENDING').toUpperCase();
  return WITHDRAW_VIEW_BY_STATUS[status] || 'pending';
}

function renderWithdrawStatus(root, w) {
  const status = String((w && w.status) || 'PENDING').toUpperCase();
  const view = WITHDRAW_STATUS[status] || WITHDRAW_STATUS.PENDING;
  const info = withdrawDerived(w);
  root.dataset.view = withdrawViewKey(w);

  // Tampilan Menunggu / Sedang diproses (Tarik dana 2)
  setText(qs('.view-pending .white-card-amount', root), info.amount);
  setText(qs('.view-pending .status-id-text', root), info.id);
  setText(qs('.view-pending .header-content .title', root), view.title);
  setText(qs('.view-pending .header-content .subtitle', root), view.subtitle);
  setText(qs('.view-pending .dark-card-content .status-text', root), view.badge);
  setText(qs('.view-pending .dark-card-content .status-desc', root), view.desc);

  // Tampilan Terkirim (Tarik dana 4)
  setText(qs('.view-completed .wallet-card .card-amount', root), info.amount);
  setText(qs('.view-completed .pocket-content .status-date', root), `Dana dikirim pada ${info.when}`);
  setText(qs('.view-completed .transaction-id span', root), info.id);

  // Tampilan Dikembalikan (Tarik dana 5)
  setText(qs('.view-returned .wallet-amount-card .amount-value', root), info.amount);
  setText(qs('.view-returned .pocket-content .transaction-id', root), info.id);

  // Tiap tampilan punya kartu detail sendiri; isi 4 baris di masing-masing kartu.
  qsa('.details-card', root).forEach((card) => {
    const values = qsa('.detail-row .detail-value', card);
    if (values[0]) values[0].textContent = info.dest;
    if (values[1]) values[1].textContent = info.when;
    if (values[2]) values[2].textContent = info.fee;
    if (values[3]) values[3].textContent = info.net;
  });
}

function pickWithdrawal(list, stored) {
  const items = Array.isArray(list) ? list : [];
  if (stored && stored.id !== undefined && stored.id !== null) {
    const match = items.find((item) => item && String(item.id) === String(stored.id));
    if (match) return match;
  }
  return items[0] || null;
}

export function bindTarikDana2(root, ctx) {
  let current = flowStore.get('latestWithdrawal') || flowStore.get('selectedWithdrawal') || null;
  if (current) renderWithdrawStatus(root, current);

  let stopped = false;
  let timer = 0;
  let busy = false;

  // Selalu ambil status terbaru dari server supaya perubahan status dari admin
  // langsung terlihat di halaman.
  const refresh = async () => {
    if (busy || stopped || ctx.signal.aborted) return false;
    busy = true;
    let ok = false;
    try {
      const data = await api.get('/api/withdraw/', { signal: ctx.signal });
      if (stopped || ctx.signal.aborted) return false;
      ok = true;
      const list = asList(data);
      const next = pickWithdrawal(list, current) || (list.length ? null : current);
      if (next) {
        current = next;
        flowStore.set('latestWithdrawal', next);
        renderWithdrawStatus(root, next);
      }
    } catch (err) {
      if (!(err && err.name === 'AbortError')) console.warn('[binding:tarik-dana-2:refresh]', err);
    } finally {
      busy = false;
    }
    return ok;
  };

  const nextDelay = (ok) => {
    if (!ok) return WITHDRAW_SLOW_POLL_MS;
    return withdrawViewKey(current) === 'pending' ? WITHDRAW_POLL_MS : WITHDRAW_IDLE_POLL_MS;
  };

  const schedule = (ms) => {
    if (stopped || ctx.signal.aborted) return;
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(tick, ms);
  };

  const tick = async () => {
    timer = 0;
    if (stopped || ctx.signal.aborted) return;
    if (document.hidden) {
      schedule(WITHDRAW_POLL_MS);
      return;
    }
    const ok = await refresh();
    if (stopped || ctx.signal.aborted) return;
    schedule(nextDelay(ok));
  };

  // Saat tab aktif lagi, langsung cek status terbaru tanpa menunggu timer.
  const onVisibility = () => {
    if (document.hidden || stopped || ctx.signal.aborted || busy) return;
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
    }
    tick();
  };

  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
    }
    document.removeEventListener('visibilitychange', onVisibility);
  };

  ctx.signal.addEventListener('abort', stop, { once: true });
  document.addEventListener('visibilitychange', onVisibility);
  refresh().then((ok) => {
    if (stopped || ctx.signal.aborted) return;
    schedule(nextDelay(ok));
  });
  return stop;
}

// ---------------------------------------------------------------------------
// Ikat bank (bank accounts)
// ---------------------------------------------------------------------------

export function bindIkatBank1(root, ctx) {
  const section = qs('.saved-accounts-section', root);
  const tpl = qs('.bank-card', root);
  if (!section || !tpl) return null;
  const template = tpl.cloneNode(true);
  const { signal } = ctx;

  const offAdd = on(root, 'click', '.sntr-add-bank', (e) => {
    e.preventDefault();
    e.stopPropagation();
    ctx.go('/bind/form');
  }, { capture: true });

  (async () => {
    const [userBanks, banks] = await Promise.all([
      safe(() => fetchAll('/api/banks/user/', { signal }), null, 'ikat-bank1:user'),
      safe(() => fetchAll('/api/banks/', { signal }), [], 'ikat-bank1:master'),
    ]);
    if (signal.aborted) return;
    const list = mapUserBanks(userBanks || [], banks);
    flowStore.set('bankAccounts', list);

    renderClones(section, template, list, (node, acct) => {
      node.dataset.accountId = String(acct.id);
      node.style.cursor = 'pointer';
      setText(qs('.bank-name', node), acct.name);
      setText(qs('.bank-account', node), maskAccount(acct.accountNumber));
      setText(qs('.bank-owner', node), acct.accountName ? `a.n. ${acct.accountName}` : '');
      const logoWrap = qs('.bank-logo-wrapper', node);
      renderBankLogo(qs('.bank-logo', node), logoWrap, acct);
      const badge = qs('.badge-primary', node);
      if (badge) badge.classList.toggle('sntr-hidden', !acct.isDefault);
    }, { keep: 1, emptyText: 'Belum ada rekening tersimpan.' });

    // One bank account per user: only offer "Tambah rekening" when the saved
    // list is confirmed empty (skip when the lookup itself failed).
    if (userBanks === null || list.length > 0) return;

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'sntr-add-bank';
    addBtn.textContent = 'Tambah rekening';
    addBtn.style.cssText = [
      'width:100%', 'height:48px', 'border-radius:14px', 'border:none', 'cursor:pointer',
      'background:linear-gradient(100deg,#64748b 0%,#334155 45%,#0f172a 100%)',
      'color:#ffffff', 'font-size:14px', 'font-weight:700',
      'box-shadow:0px 8px 18px 0px rgba(15,23,42,0.22)',
    ].join(';');
    section.appendChild(addBtn);
  })();

  return offAdd;
}

export function bindIkatBank2(root, ctx) {
  const { signal } = ctx;
  fixBrandCopy(root);
  const groups = qsa('.form-card .form-group', root);
  const wrappers = groups.map((g) => qs('.form-input-wrapper', g)).filter(Boolean);
  const user = getUser() || {};

  bankTextInput(wrappers[1] ? qs('.placeholder', wrappers[1]) : null, {
    field: 'account_number',
    placeholder: 'Masukkan nomor rekening',
    numeric: true,
  });
  bankTextInput(wrappers[2] ? qs('.placeholder', wrappers[2]) : null, {
    field: 'account_name',
    placeholder: 'Masukkan nama pemilik rekening',
    value: user.full_name || '',
  });

  const triggerGroup = groups[0] || null;
  const dropdown = triggerGroup ? qs('.form-input-wrapper.dropdown', triggerGroup) : null;
  const placeholderEl = dropdown ? qs('.placeholder', dropdown) : null;
  let listEl = triggerGroup ? qs('.dropdown-list', triggerGroup) : null;
  if (triggerGroup && !listEl) {
    listEl = document.createElement('div');
    listEl.className = 'dropdown-list';
    listEl.style.cssText = [
      'background:#fff', 'border-radius:12px', 'padding:4px 6px',
      'box-shadow:0 0 0 1px #eef2f7,0 8px 24px rgba(15,23,42,.12)',
      'display:flex', 'flex-direction:column', 'margin-top:2px', 'max-height:256px', 'overflow-y:auto',
    ].join(';');
    if (dropdown && dropdown.parentElement) dropdown.parentElement.insertBefore(listEl, dropdown.nextSibling);
    else triggerGroup.appendChild(listEl);
  }

  let listOpen = false;
  const setOpen = (open) => {
    listOpen = Boolean(open);
    if (listEl) listEl.classList.toggle('sntr-hidden', !listOpen);
  };
  setOpen(false);

  (async () => {
    const [banks, userBanks] = await Promise.all([
      safe(() => fetchAll('/api/banks/', { signal }), [], 'ikat-bank2:banks'),
      safe(() => fetchAll('/api/banks/user/', { signal }), null, 'ikat-bank2:user-banks'),
    ]);
    if (signal.aborted) return;
    // Only one bank account per user: never open the add form once linked.
    if (Array.isArray(userBanks) && userBanks.length > 0) {
      ctx.showToast('Rekening bank hanya bisa ditambahkan satu kali');
      ctx.go('/bind', { replace: true });
      return;
    }
    if (!listEl) return;
    const active = (banks || []).filter((b) => b && b.is_active !== false);
    listEl.innerHTML = '';
    for (const bank of active) {
      const item = document.createElement('div');
      item.className = 'dropdown-item';
      item.dataset.bankId = String(bank.id);
      item.style.cssText = [
        'display:flex', 'align-items:center', 'height:44px', 'padding:0 10px',
        'border-radius:8px', 'cursor:pointer', 'font-size:14px', 'color:#0f172a',
      ].join(';');
      const name = document.createElement('span');
      name.className = 'bank-name';
      name.textContent = bank.name || '';
      item.appendChild(name);
      listEl.appendChild(item);
    }
  })();

  const onRootClick = (e) => {
    if (!(e.target instanceof Element)) return;
    if (listOpen && !e.target.closest('.form-group')) setOpen(false);
  };
  root.addEventListener('click', onRootClick);

  return {
    cleanup: () => root.removeEventListener('click', onRootClick),
    handlers: {
      bankPickerToggle: () => setOpen(!listOpen),
      bankPicked: ({ name, item }) => {
        setOpen(false);
        if (placeholderEl) placeholderEl.textContent = name || '';
        if (listEl) {
          listEl.querySelectorAll('.dropdown-item').forEach((it) => {
            it.style.backgroundColor = it === item ? '#f1f5f9' : '';
          });
        }
      },
    },
  };
}

export function bindIkatBank3(root, ctx) {
  const { signal } = ctx;
  fixBrandCopy(root);
  const boxes = qsa('.text-input-box', root);
  const user = getUser() || {};

  bankTextInput(boxes[0] ? qs('.placeholder-text', boxes[0]) : null, {
    field: 'account_number',
    placeholder: 'Masukkan nomor rekening',
    numeric: true,
  });
  bankTextInput(boxes[1] ? qs('.placeholder-text', boxes[1]) : null, {
    field: 'account_name',
    placeholder: 'Masukkan nama pemilik rekening',
    value: user.full_name || '',
  });

  const group = qs('.form-fields-container .form-group', root) || qs('.form-group', root);
  const listEl = group ? qs('.dropdown-list', group) : null;
  const itemTpl = listEl ? qs('.dropdown-item', listEl) : null;
  const viewMore = listEl ? qs('.view-more-btn', listEl) : null;

  let listOpen = false;
  const setOpen = (open) => {
    listOpen = Boolean(open);
    if (listEl) listEl.classList.toggle('sntr-hidden', !listOpen);
  };
  setOpen(false);

  (async () => {
    const [banks, userBanks] = await Promise.all([
      safe(() => fetchAll('/api/banks/', { signal }), [], 'ikat-bank3:banks'),
      safe(() => fetchAll('/api/banks/user/', { signal }), null, 'ikat-bank3:user-banks'),
    ]);
    if (signal.aborted) return;
    // Only one bank account per user: never open the add form once linked.
    if (Array.isArray(userBanks) && userBanks.length > 0) {
      ctx.showToast('Rekening bank hanya bisa ditambahkan satu kali');
      ctx.go('/bind', { replace: true });
      return;
    }
    if (!listEl || !itemTpl) return;
    const active = (banks || []).filter((b) => b && b.is_active !== false);
    if (!active.length) return;
    const tpl = itemTpl.cloneNode(true);
    [...listEl.querySelectorAll('.dropdown-item')].forEach((n) => n.remove());
    for (const bank of active) {
      const node = tpl.cloneNode(true);
      node.dataset.bankId = String(bank.id);
      node.classList.remove('active');
      const nameEl = qs('.bank-name', node);
      if (nameEl) nameEl.textContent = bank.name || '';
      fillBankLogo(qs('.bank-logo-placeholder', node), bank);
      if (viewMore && viewMore.parentElement === listEl) listEl.insertBefore(node, viewMore);
      else listEl.appendChild(node);
    }
    setOpen(false);
  })();

  const onRootClick = (e) => {
    if (!(e.target instanceof Element)) return;
    if (listOpen && !e.target.closest('.form-group')) setOpen(false);
  };
  root.addEventListener('click', onRootClick);

  return {
    cleanup: () => root.removeEventListener('click', onRootClick),
    handlers: {
      bankPickerToggle: () => setOpen(!listOpen),
      bankPicked: ({ name }) => {
        setOpen(false);
        const trigger = group ? qs('.select-trigger .placeholder-text', group) : null;
        if (trigger && name) trigger.textContent = name;
      },
    },
  };
}
