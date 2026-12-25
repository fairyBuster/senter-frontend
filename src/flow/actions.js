// Custom (non-navigation) click actions used by the flow rules.
// Actions that need the backend call the REST API directly and report errors
// through toast notifications.
import { norm } from './flowUtils.js';
import { api as http, apiErrorMessage, buildQuery } from '../lib/api.js';
import { getRefresh, getUser, setSession, setUser, clearSession, isLoggedIn } from '../lib/session.js';
import { flowStore, flowScratch } from '../lib/store.js';
import { referralLink, resolveReferralLink, isReferralBaseLoaded } from '../lib/referral.js';
import { callHook } from './pageHooks.js';
import { isAllowedReviewImage } from './bindings/content.js';
import { signedRupiah, rupiah, digitsOf } from '../lib/format.js';
import { withBusy, triggerDownload } from '../lib/dom.js';
import { renderCardBlob } from '../lib/cardImage.js';
import { sourceText, setLanguage } from '../lib/i18n.js';

const COUNTRIES = ['+62', '+65', '+60', '+63', '+84'];
const PAGES_LIST = ['Beranda', 'Pasar', 'Komoditas saya', 'Review', 'Profil', 'Lainnya'];
const BANKS = ['Bank BCA', 'Bank BRI', 'Bank Mandiri', 'Bank BNI', 'Bank Syariah Indonesia (BSI)', 'CIMB Niaga'];
const CITIES = ['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Yogyakarta'];
const START_TIMES = ['Segera', '2 minggu', '1 bulan'];
const PICK_SKIP = new Set(['active', 'selected', 'inactive', 'expanded']);
// Random per-download name: never expose the backend order number or reuse a
// predictable filename for the saved QR image.
function randomQrisFilename() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = new Uint8Array(10);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  let token = '';
  for (const b of bytes) token += chars[b % chars.length];
  return `QRIS-${token}.png`;
}

// Shared lock for attendance claims: the claim button contains `.absen-btn-overlay`
// (a separate rule target), so rapid taps on different inner elements could
// otherwise send concurrent POSTs and race on the unique (user, date) constraint.
let attendanceClaimInFlight = false;

function cycleText(el, list) {
  if (!el) return;
  const cur = norm(el.textContent);
  const idx = list.findIndex((x) => norm(x) === cur);
  el.textContent = list[(idx + 1) % list.length];
}

function legacyCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch {
    /* clipboard not available */
  }
}

function copyText(text, showToast, label) {
  const done = () => showToast(`Berhasil disalin: ${label || text}`);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(done)
      .catch(() => {
        legacyCopy(text);
        done();
      });
  } else {
    legacyCopy(text);
    done();
  }
}

function guard(el, fn) {
  withBusy(el, async () => {
    try {
      await fn();
    } catch (err) {
      if (!(err && err.name === 'AbortError')) console.warn('[action]', err);
    }
  });
}

function buildPhone(raw, codeText = '+62') {
  const value = String(raw || '').trim();
  if (!value) return '';
  if (value.includes('@')) return value;
  const digits = digitsOf(value);
  if (!digits) return '';
  const code = digitsOf(codeText) || '62';
  if (code === '62') {
    if (digits.startsWith('62')) return `+${digits}`;
    if (digits.startsWith('0')) return digits;
    if (digits.startsWith('8')) return `0${digits}`;
    return `+62${digits}`;
  }
  return `+${code}${digits.replace(/^0+/, '')}`;
}

function readAmount(page) {
  if (!page) return 0;
  const input = page.querySelector('input[data-amount-input]');
  if (input) return parseInt(digitsOf(input.value) || '0', 10);
  const span = page.querySelector('[data-amount-value]');
  if (span) return parseInt(digitsOf(span.textContent) || '0', 10) || 0;
  const fallback = page.querySelector('.amount-input .amount, .withdrawal-card .amount-value');
  return fallback ? parseInt(digitsOf(fallback.textContent) || '0', 10) || 0 : 0;
}

function appendChatBubble(message, timeLabel = 'Sekarang') {
  const area = document.querySelector('.page-chat-bantuan .chat-area');
  if (!area) return;
  const row = document.createElement('div');
  row.className = 'message-row user';
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble user-bubble';
  const p = document.createElement('p');
  p.className = 'message-text';
  p.textContent = message;
  const time = document.createElement('span');
  time.className = 'message-time';
  time.textContent = timeLabel;
  bubble.appendChild(p);
  bubble.appendChild(time);
  row.appendChild(bubble);
  area.appendChild(row);
  row.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

export function runCustomAction(name, arg, el, api) {
  const { openOverlay, closeOverlay, go, setOverlay, overlayRef, showToast, later } = api;

  switch (name) {
    case 'scroll-hash': {
      const href = el.getAttribute('href') || '';
      const id = href.startsWith('#') ? href.slice(1) : '';
      let target = id ? document.getElementById(id) : null;
      if (!target && id) {
        try {
          target = document.querySelector(`[name="${id.replace(/"/g, '\\"')}"]`);
        } catch {
          target = null;
        }
      }
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else showToast('Bagian ini tidak tersedia');
      break;
    }

    case 'scroll-to': {
      const target = arg ? document.querySelector(arg) : null;
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      break;
    }

    case 'open-job': {
      const path = el.getAttribute('data-path');
      if (path) go(path);
      break;
    }

    case 'job-picker': {
      window.dispatchEvent(new CustomEvent('sntr:job-picker'));
      break;
    }

    case 'pick': {
      const parent = el.parentElement;
      if (!parent) break;
      const tokens = [...el.classList];
      const base = tokens.find((t) => !PICK_SKIP.has(t)) || tokens[0];
      if (!base) break;
      const sibs = [...parent.children].filter((c) => c.classList.contains(base));
      if (!sibs.length) break;
      const usesInactive = sibs.some((s) => s.classList.contains('inactive'));
      const hadSelected = el.classList.contains('selected');
      for (const s of sibs) {
        s.classList.remove('active', 'selected', 'inactive');
        if (usesInactive && s !== el) s.classList.add('inactive');
      }
      el.classList.add(hadSelected ? 'selected' : 'active');
      callHook('picked', el, base);
      break;
    }

    case 'pick-language': {
      const item = el.closest('.language-item');
      if (!item) break;
      const card = item.parentElement;
      if (!card) break;
      for (const it of card.querySelectorAll('.language-item')) {
        const on = it === item;
        it.classList.toggle('selected', on);
        const radio = it.querySelector('.radio-btn');
        if (radio) radio.classList.toggle('selected', on);
      }
      const langName = item.querySelector('.lang-name')?.textContent?.trim();
      if (langName) setLanguage(langName);
      break;
    }

    case 'pick-bank': {
      const item = el.closest('.dropdown-item');
      if (!item) break;
      const list = item.parentElement;
      if (!list) break;
      for (const it of list.querySelectorAll('.dropdown-item')) it.classList.toggle('active', it === item);
      const nameEl = item.querySelector('.bank-name');
      const name = (nameEl ? nameEl.textContent : item.textContent).trim();
      const group = el.closest('.form-group') || document;
      const trigger = group.querySelector('.select-trigger .placeholder-text, .placeholder-text');
      if (trigger) trigger.textContent = name;
      const bankId = Number(item.dataset.bankId || 0);
      if (bankId) flowStore.set('selectedBank', { id: bankId, name });
      callHook('bankPicked', { id: bankId, name, item });
      break;
    }

    case 'bank-picker-toggle': {
      callHook('bankPickerToggle', el);
      break;
    }

    case 'select-bank-account': {
      const accountId = Number(el.dataset.accountId || 0);
      const list = flowStore.get('bankAccounts') || [];
      const account = list.find((a) => Number(a.id) === accountId) || null;
      if (!account) {
        showToast('Rekening tidak ditemukan. Muat ulang halaman.');
        break;
      }
      flowStore.set('selectedBankAccount', account);
      showToast('Rekening tujuan dipilih');
      go('/send');
      break;
    }

    case 'toggle-password': {
      const box = el.closest('.password-box, .input-box, .input-wrapper, .input-group') || el.parentElement;
      const input = box ? box.querySelector('input') : null;
      if (!input) break;
      input.type = input.type === 'password' ? 'text' : 'password';
      break;
    }

    case 'webinar-pick': {
      const card = el.closest('.schedule-card');
      if (card) {
        const read = (sel) => {
          const node = card.querySelector(sel);
          return node ? String(node.textContent || '').trim() : '';
        };
        flowStore.set('selectedWebinar', {
          day: read('.date-day'),
          month: read('.date-month'),
          title: read('.card-title'),
          meta: read('.card-meta'),
        });
      }
      go('/webinar/daftar');
      break;
    }

    case 'webinar-submit': {
      const form = el.closest('form') || el.closest('.page') || document;
      const REQUIRED_FIELDS = [
        ['name', 'Nama lengkap wajib diisi'],
        ['email', 'Email wajib diisi'],
        ['phone', 'Nomor ponsel wajib diisi'],
      ];
      const clearError = (name) => {
        const errEl = form.querySelector(`[data-error-for="${name}"]`);
        if (errEl) {
          errEl.textContent = '';
          errEl.classList.remove('show');
        }
        const control = form.querySelector(`[name="${name}"]`);
        const box = control ? control.closest('.input-wrapper') : null;
        if (box) box.classList.remove('has-error');
      };
      const showFieldError = (name, control, message) => {
        const errEl = form.querySelector(`[data-error-for="${name}"]`);
        const box = control ? control.closest('.input-wrapper') : null;
        if (errEl) {
          errEl.textContent = message;
          errEl.classList.add('show');
        }
        if (box) box.classList.add('has-error');
      };
      if (!form.dataset.webinarBound) {
        form.dataset.webinarBound = '1';
        form.addEventListener('input', (e) => {
          const name = e.target && e.target.getAttribute ? e.target.getAttribute('name') : '';
          if (name) clearError(name);
        });
      }
      let firstInvalid = null;
      let firstMessage = '';
      for (const [name, message] of REQUIRED_FIELDS) {
        const control = form.querySelector(`[name="${name}"]`);
        const value = control ? String(control.value || '').trim() : '';
        if (value) {
          clearError(name);
          continue;
        }
        showFieldError(name, control, message);
        if (!firstInvalid) {
          firstInvalid = control;
          firstMessage = message;
        }
      }
      const emailControl = form.querySelector('[name="email"]');
      const emailValue = emailControl ? String(emailControl.value || '').trim() : '';
      if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        showFieldError('email', emailControl, 'Format email tidak valid');
        if (!firstInvalid) {
          firstInvalid = emailControl;
          firstMessage = 'Format email tidak valid';
        }
      }
      const phoneControl = form.querySelector('[name="phone"]');
      const phoneValue = phoneControl ? String(phoneControl.value || '').trim() : '';
      if (phoneValue && !/^[0-9]+$/.test(phoneValue)) {
        showFieldError('phone', phoneControl, 'Nomor ponsel hanya boleh berisi angka');
        if (!firstInvalid) {
          firstInvalid = phoneControl;
          firstMessage = 'Nomor ponsel hanya boleh berisi angka';
        }
      }
      if (firstInvalid) {
        showToast(firstMessage || 'Semua kolom wajib diisi');
        if (typeof firstInvalid.focus === 'function') firstInvalid.focus();
        if (typeof firstInvalid.scrollIntoView === 'function') {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        break;
      }
      showToast('Sukses mengirimkan informasi. Anda akan dihubungi ketika jadwal webinar sudah tersedia.');
      go('/webinar');
      break;
    }

    case 'hubungi-submit': {
      const form = el.closest('.contact-form') || el.closest('form') || el.closest('.page') || document;
      const REQUIRED_FIELDS = [
        ['name', 'Nama lengkap wajib diisi'],
        ['email', 'Email wajib diisi'],
        ['topic', 'Topik wajib dipilih'],
        ['message', 'Pesan wajib diisi'],
      ];
      const clearError = (name) => {
        const errEl = form.querySelector(`[data-error-for="${name}"]`);
        if (errEl) {
          errEl.textContent = '';
          errEl.classList.remove('show');
        }
        const control = form.querySelector(`[name="${name}"]`);
        if (control) control.classList.remove('has-error');
      };
      const showFieldError = (name, control, message) => {
        const errEl = form.querySelector(`[data-error-for="${name}"]`);
        if (errEl) {
          errEl.textContent = message;
          errEl.classList.add('show');
        }
        if (control) control.classList.add('has-error');
      };
      if (!form.dataset.hubungiBound) {
        form.dataset.hubungiBound = '1';
        const onFieldChange = (e) => {
          const name = e.target && e.target.getAttribute ? e.target.getAttribute('name') : '';
          if (name) clearError(name);
        };
        form.addEventListener('input', onFieldChange);
        form.addEventListener('change', onFieldChange);
      }
      let firstInvalid = null;
      let firstMessage = '';
      for (const [name, message] of REQUIRED_FIELDS) {
        const control = form.querySelector(`[name="${name}"]`);
        const value = control ? String(control.value || '').trim() : '';
        if (value) {
          clearError(name);
          continue;
        }
        showFieldError(name, control, message);
        if (!firstInvalid) {
          firstInvalid = control;
          firstMessage = message;
        }
      }
      const emailControl = form.querySelector('[name="email"]');
      const emailValue = emailControl ? String(emailControl.value || '').trim() : '';
      if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        showFieldError('email', emailControl, 'Format email tidak valid');
        if (!firstInvalid) {
          firstInvalid = emailControl;
          firstMessage = 'Format email tidak valid';
        }
      }
      if (firstInvalid) {
        showToast(firstMessage || 'Semua kolom wajib diisi');
        if (typeof firstInvalid.focus === 'function') firstInvalid.focus();
        if (typeof firstInvalid.scrollIntoView === 'function') {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        break;
      }
      showToast('Berhasil mengirim informasi. Tim kami akan segera membalas pesan Anda.');
      // Sent successfully: wipe the fields so the form is ready for a new message.
      if (form instanceof HTMLFormElement) form.reset();
      // React keeps <option selected> out of the attribute, so reset() would land
      // on the first topic; put the select back on its disabled placeholder.
      const topicControl = form.querySelector('[name="topic"]');
      if (topicControl) topicControl.value = '';
      for (const [name] of REQUIRED_FIELDS) clearError(name);
      const charCount = form.querySelector('.textarea-wrapper .char-count');
      if (charCount) charCount.textContent = '0/1000';
      break;
    }

    case 'laporkan-submit': {
      const page = el.closest('.page-laporkan-masalah') || el.closest('.page') || document.body;
      const REQUIRED_FIELDS = [
        ['page', 'Halaman atau fitur wajib dipilih'],
        ['message', 'Jelaskan masalah yang kamu temui'],
        ['email', 'Email wajib diisi'],
      ];
      const boxOf = (control) => (control ? control.closest('.input-box') || control : null);
      const clearError = (name) => {
        const errEl = page.querySelector(`[data-error-for="${name}"]`);
        if (errEl) {
          errEl.textContent = '';
          errEl.classList.remove('show');
        }
        const box = boxOf(page.querySelector(`[name="${name}"]`));
        if (box) box.classList.remove('has-error');
      };
      const showFieldError = (name, control, message) => {
        const errEl = page.querySelector(`[data-error-for="${name}"]`);
        if (errEl) {
          errEl.textContent = message;
          errEl.classList.add('show');
        }
        const box = boxOf(control);
        if (box) box.classList.add('has-error');
      };
      if (!page.dataset.laporkanBound) {
        page.dataset.laporkanBound = '1';
        const onFieldChange = (e) => {
          const name = e.target && e.target.getAttribute ? e.target.getAttribute('name') : '';
          if (name) clearError(name);
        };
        page.addEventListener('input', onFieldChange);
        page.addEventListener('change', onFieldChange);
      }
      let firstInvalid = null;
      let firstMessage = '';
      for (const [name, message] of REQUIRED_FIELDS) {
        const control = page.querySelector(`[name="${name}"]`);
        const value = control ? String(control.value || '').trim() : '';
        if (value) {
          clearError(name);
          continue;
        }
        showFieldError(name, control, message);
        if (!firstInvalid) {
          firstInvalid = control;
          firstMessage = message;
        }
      }
      const emailControl = page.querySelector('[name="email"]');
      const emailValue = emailControl ? String(emailControl.value || '').trim() : '';
      if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        showFieldError('email', emailControl, 'Format email tidak valid');
        if (!firstInvalid) {
          firstInvalid = emailControl;
          firstMessage = 'Format email tidak valid';
        }
      }
      if (firstInvalid) {
        showToast(firstMessage || 'Semua kolom wajib diisi');
        if (typeof firstInvalid.focus === 'function') firstInvalid.focus();
        if (typeof firstInvalid.scrollIntoView === 'function') {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        break;
      }
      // Reset the form like a fresh page: clear fields, char counter and issue pill.
      for (const name of ['page', 'message', 'email']) {
        const control = page.querySelector(`[name="${name}"]`);
        if (control) control.value = '';
        clearError(name);
      }
      const countEl = page.querySelector('.textarea-box .char-count');
      if (countEl) countEl.textContent = '0/1000';
      const pills = Array.from(page.querySelectorAll('.pills-container .pill'));
      if (pills.length) {
        const check = page.querySelector('.pills-container .pill img');
        pills.forEach((p) => p.classList.remove('active'));
        pills[0].classList.add('active');
        if (check && check.parentElement !== pills[0]) pills[0].insertBefore(check, pills[0].firstChild);
      }
      showToast('Berhasil mengirim informasi. Laporan Anda akan segera kami tindak lanjuti.');
      break;
    }

    case 'newsletter-submit': {
      const card = el.closest('.newsletter-card') || el.closest('.page') || document;
      const form = card.querySelector('.newsletter-form');
      const input = card.querySelector('.newsletter-input');
      const errEl = card.querySelector('[data-error-for="newsletter"]');
      const clearError = () => {
        if (form) form.classList.remove('has-error');
        if (errEl) {
          errEl.textContent = '';
          errEl.classList.remove('show');
        }
      };
      const showError = (message) => {
        if (form) form.classList.add('has-error');
        if (errEl) {
          errEl.textContent = message;
          errEl.classList.add('show');
        }
        if (input && typeof input.focus === 'function') input.focus();
        showToast(message);
      };
      if (input && !input.dataset.newsletterBound) {
        input.dataset.newsletterBound = '1';
        input.addEventListener('input', clearError);
      }
      const email = String(input ? input.value : '').trim();
      if (!email) {
        showError('Email wajib diisi');
        break;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Format email tidak valid');
        break;
      }
      clearError();
      showToast('Berhasil mengirim! Terima kasih telah berlangganan.');
      break;
    }

    case 'apply-submit': {
      const form = el.closest('form') || el.closest('.page') || document;
      const REQUIRED_FIELDS = [
        ['fullname', 'Nama lengkap wajib diisi'],
        ['email', 'Email wajib diisi'],
        ['phone', 'Nomor ponsel wajib diisi'],
        ['province', 'Kota domisili wajib dipilih'],
        ['about', 'Pertanyaan singkat wajib diisi'],
        ['start', 'Bisa mulai kerja wajib dipilih'],
        ['salary', 'Ekspektasi gaji wajib diisi'],
      ];
      const clearError = (name) => {
        const errEl = form.querySelector(`[data-error-for="${name}"]`);
        if (errEl) {
          errEl.textContent = '';
          errEl.classList.remove('show');
        }
        const control = form.querySelector(`[name="${name}"]`);
        const group = control ? control.closest('.form-group') : null;
        if (group) group.querySelectorAll('.has-error').forEach((node) => node.classList.remove('has-error'));
      };
      if (!form.dataset.applyBound) {
        form.dataset.applyBound = '1';
        const onEdit = (e) => {
          const name = e.target && e.target.getAttribute ? e.target.getAttribute('name') : '';
          if (name) clearError(name);
        };
        form.addEventListener('input', onEdit);
        form.addEventListener('change', onEdit);
        const checkWrap = form.querySelector('.checkbox-container');
        if (checkWrap) {
          checkWrap.addEventListener('click', () => {
            checkWrap.classList.remove('has-error');
            const errEl = form.querySelector('[data-error-for="consent"]');
            if (errEl) {
              errEl.textContent = '';
              errEl.classList.remove('show');
            }
          });
        }
      }

      let firstInvalid = null;
      for (const [name, message] of REQUIRED_FIELDS) {
        const control = form.querySelector(`[name="${name}"]`);
        const filled = Boolean(control && String(control.value || '').trim());
        if (filled) {
          clearError(name);
          continue;
        }
        const errEl = form.querySelector(`[data-error-for="${name}"]`);
        const box = control ? control.closest('.input-wrapper, .textarea-wrapper') : null;
        if (errEl) {
          errEl.textContent = message;
          errEl.classList.add('show');
        }
        if (box) box.classList.add('has-error');
        if (!firstInvalid) firstInvalid = control;
      }

      const phoneControl = form.querySelector('[name="phone"]');
      const phoneValue = phoneControl ? String(phoneControl.value || '').trim() : '';
      const phoneFormatError = Boolean(phoneValue && !/^[0-9]+$/.test(phoneValue));
      if (phoneFormatError) {
        const errEl = form.querySelector('[data-error-for="phone"]');
        const box = phoneControl ? phoneControl.closest('.input-wrapper') : null;
        if (errEl) {
          errEl.textContent = 'Nomor ponsel hanya boleh berisi angka';
          errEl.classList.add('show');
        }
        if (box) box.classList.add('has-error');
        if (!firstInvalid) firstInvalid = phoneControl;
      }

      const checkWrap = form.querySelector('.checkbox-container');
      const agreed = Boolean(checkWrap && checkWrap.classList.contains('checked'));
      const consentError = form.querySelector('[data-error-for="consent"]');
      if (agreed) {
        if (checkWrap) checkWrap.classList.remove('has-error');
        if (consentError) {
          consentError.textContent = '';
          consentError.classList.remove('show');
        }
      } else {
        if (checkWrap) checkWrap.classList.add('has-error');
        if (consentError) {
          consentError.textContent = 'Centang pernyataan ini sebelum mengirim lamaran';
          consentError.classList.add('show');
        }
        if (!firstInvalid) firstInvalid = checkWrap;
      }

      if (firstInvalid) {
        showToast(
          phoneFormatError && firstInvalid === phoneControl
            ? 'Nomor ponsel hanya boleh berisi angka'
            : 'Semua kolom wajib diisi',
        );
        if (typeof firstInvalid.scrollIntoView === 'function') {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        break;
      }
      openOverlay('lamaran-terkirim');
      break;
    }

    case 'toggle-check': {
      const wrap =
        el.closest('.modal-checkbox, .checkbox-container, .remember-me') ||
        (el.matches('.modal-checkbox, .checkbox-container, .remember-me') ? el : null) ||
        el;
      const box = wrap.querySelector('.custom-checkbox, .checkbox-box');
      const willCheck = !wrap.classList.contains('checked');
      wrap.classList.toggle('checked', willCheck);
      if (box && box.classList.contains('custom-checkbox')) box.classList.toggle('checked', willCheck);
      const input = wrap.querySelector('input[type="checkbox"]');
      if (input) input.checked = willCheck;
      break;
    }

    case 'toggle-checkbox': {
      const input = el.querySelector('input[type="checkbox"]');
      if (input) input.click();
      break;
    }

    case 'hide-balance': {
      const page = el.closest('.page');
      const on = page ? page.classList.toggle('balance-hidden') : false;
      flowStore.set('hideBalance', on);
      break;
    }

    case 'close-card': {
      const card = el.closest('.challenge-card, .onboarding-card, .faq-card, .promo-card');
      if (card) card.classList.add('paket-hidden');
      break;
    }

    case 'toggle-faq': {
      const card = el.closest('.faq-card');
      if (!card) break;
      const willOpen = !card.classList.contains('expanded');
      const list = card.closest('.faq-list');
      if (list) {
        list.querySelectorAll('.faq-card.expanded').forEach((other) => other.classList.remove('expanded'));
      }
      card.classList.toggle('expanded', willOpen);
      break;
    }

    case 'toggle-switch': {
      const sw = el.closest('.toggle-switch');
      if (!sw) break;
      const on = sw.classList.toggle('active');
      const item = sw.closest('.list-item, .form-group') || sw.parentElement;
      const label = norm(sourceText(item));
      if (label.includes('sembunyikan saldo')) {
        flowStore.set('hideBalance', on);
        const page = sw.closest('.page');
        if (page) page.classList.toggle('balance-hidden', on);
      } else if (label.includes('sembunyikan username')) {
        flowStore.set('hideUsername', on);
      }
      break;
    }

    case 'toggle-favorite': {
      const on = el.classList.toggle('active');
      showToast(on ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit');
      break;
    }

    case 'noop': {
      // Elemen tampilan saja; sengaja tidak melakukan apa-apa.
      break;
    }

    case 'fake-select': {
      if (arg === 'country') {
        const span = el.querySelector('.code-text, .country-code, span');
        cycleText(span || el, COUNTRIES);
      } else if (arg === 'page') {
        const ph = el.querySelector('.placeholder') || el.closest('.select-box')?.querySelector('.placeholder');
        cycleText(ph, PAGES_LIST);
      } else if (arg === 'bank') {
        const ph = el.querySelector('.placeholder-text, .placeholder, span');
        cycleText(ph || el, BANKS);
      } else {
        const codeEl = el.querySelector('.code-text');
        if (codeEl) {
          cycleText(codeEl, COUNTRIES);
          break;
        }
        const input = el.querySelector('input');
        if (input) {
          const ph = norm(input.getAttribute('placeholder'));
          if (ph.includes('kota')) {
            const idx = CITIES.findIndex((c) => norm(c) === norm(input.value));
            input.value = CITIES[(idx + 1) % CITIES.length];
          } else {
            const idx = START_TIMES.findIndex((c) => norm(c) === norm(input.value));
            input.value = START_TIMES[(idx + 1) % START_TIMES.length];
          }
        } else {
          const ph = el.querySelector('.placeholder-text, .placeholder, span');
          cycleText(ph || el, BANKS);
        }
      }
      break;
    }

    case 'copy': {
      if (arg === 'referral') {
        const code = flowStore.get('referralCode') || getUser()?.referral_code || '';
        if (!code) {
          showToast('Kode referral belum tersedia');
          break;
        }
        const copyLink = (link) => copyText(link, showToast, link);
        if (isReferralBaseLoaded()) copyLink(referralLink(code));
        else resolveReferralLink(code).then(copyLink);
        break;
      }
      if (arg === 'invite') {
        const code = flowStore.get('referralCode') || getUser()?.referral_code || '';
        const savedLink = flowStore.get('inviteLink') || '';
        if (!savedLink && !code) {
          showToast('Kode referral belum tersedia');
          break;
        }
        const copyLink = (link) => copyText(link, showToast, link);
        if (!code) copyLink(savedLink);
        else if (isReferralBaseLoaded()) copyLink(referralLink(code));
        else resolveReferralLink(code).then(copyLink);
        break;
      }
      if (arg === 'authenticator') {
        const page = el.closest('.page') || document;
        const keyEl = page.querySelector('.key-text');
        const secret = keyEl && keyEl.dataset.secret ? keyEl.dataset.secret : '';
        if (!secret) {
          showToast('Kunci authenticator belum tersedia');
          break;
        }
        copyText(secret, showToast, 'Kunci authenticator');
        break;
      }
      const text = arg || flowStore.get('referralCode') || '';
      if (!text) {
        showToast('Tidak ada teks untuk disalin');
        break;
      }
      copyText(text, showToast, text);
      break;
    }

    case 'authenticator-verify': {
      const page = el.closest('.page') || document;
      if (page.dataset.authenticatorEnabled === '1') {
        go('/profil/keamanan');
        break;
      }
      if (page.dataset.authenticatorReady !== '1') {
        showToast('Kunci authenticator belum siap. Tunggu sebentar lalu coba lagi.');
        break;
      }
      const boxes = [...page.querySelectorAll('.code-inputs .code-box')];
      const code = boxes.map((b) => String(b.value || '').replace(/\D/g, '')).join('');
      if (code.length !== 6) {
        showToast('Masukkan kode 6 digit dari aplikasi authenticator');
        const empty = boxes.find((b) => !String(b.value || '').trim());
        if (empty) empty.focus();
        break;
      }
      guard(el, async () => {
        try {
          const res = await http.post('/api/auth/authenticator/verify/', { code });
          showToast((res && res.detail) || 'Authenticator berhasil dihubungkan');
          go('/profil/keamanan');
        } catch (err) {
          const msg = apiErrorMessage(err, 'Kode authenticator tidak valid');
          showToast(msg);
          if (/sudah terhubung/i.test(msg)) {
            go('/profil/keamanan');
            return;
          }
          boxes.forEach((b) => {
            b.value = '';
            b.classList.remove('active');
          });
          if (boxes[0]) {
            boxes[0].classList.add('active');
            boxes[0].focus();
          }
        }
      });
      break;
    }

    case 'login-submit': {
      const page = el.closest('.page') || document;
      const form = el.closest('.login-form') || page;
      const phoneInput = form.querySelector('.number-col input, .phone-group input[type="tel"], input[type="tel"]');
      const passInput = form.querySelector('.password-box input, input[type="password"]');
      const codeText = form.querySelector('.country-code')?.textContent || '+62';
      const identifier = buildPhone(phoneInput?.value, codeText);
      const password = passInput?.value || '';
      const verifyBox = form.querySelector('.verification-box');
      if (!digitsOf(phoneInput?.value) && !String(phoneInput?.value || '').includes('@')) {
        showToast('Masukkan nomor ponsel kamu');
        break;
      }
      if (!password) {
        showToast('Masukkan kata sandi kamu');
        break;
      }
      if (verifyBox && !verifyBox.classList.contains('verified')) {
        showToast('Geser verifikasi keamanan terlebih dahulu');
        break;
      }
      guard(el, async () => {
        try {
          const data = await http.post('/api/auth/jwt/identifier-login/', { identifier, password }, { auth: false });
          setSession({ access: data.access, refresh: data.refresh, user: data.user || null });
          flowStore.remove('registerError');
          openOverlay('login-berhasil');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Nomor ponsel atau kata sandi salah'));
        }
      });
      break;
    }

    case 'forgot-password': {
      showToast('Untuk mengatur kata sandi, tolong hubungi layanan pelanggan');
      break;
    }

    case 'register-submit': {
      const page = el.closest('.page') || document;
      const codeText = page.querySelector('.country-code .input-box span, .country-code span')?.textContent || '+62';
      const phoneInput = page.querySelector('.phone-number input, input[placeholder="Masukkan nomor ponsel"]');
      const captchaInput = page.querySelector('.captcha-input input, input[placeholder="Masukkan kode"]');
      const captchaBox = page.querySelector('.captcha-chars');
      const captchaCode = captchaBox
        ? [...captchaBox.querySelectorAll('span')].map((s) => s.textContent.trim()).join('')
        : '';
      const firstName = page.querySelector('input[placeholder="Nama depan"]')?.value.trim() || '';
      const lastName = page.querySelector('input[placeholder="Nama belakang"]')?.value.trim() || '';
      const username = (page.querySelector('input[placeholder="Buat username"]')?.value || '').trim().replace(/^@+/, '');
      const email = (page.querySelector('input[type="email"]')?.value || '').trim();
      const password = page.querySelector('input[placeholder="Minimal 8 karakter"]')?.value || '';
      const confirmPassword = page.querySelector('input[placeholder="Ulangi kata sandi"]')?.value || '';
      const referralInput =
        page.querySelector('.referral-group input, .referral-box input') ||
        [...page.querySelectorAll('input[type="text"]')].find((i) => /referral/i.test(i.placeholder || ''));
      const referral = (referralInput?.value || '').trim();
      const agree1 = page.querySelector('#agree1');
      const agree2 = page.querySelector('#agree2');

      if (!captchaInput?.value.trim() || norm(captchaInput.value) !== norm(captchaCode)) {
        flowStore.set(
          'registerError',
          'Kode captcha yang kamu masukkan tidak sesuai. Periksa kembali kodenya lalu coba lagi.',
        );
        openOverlay('register-gagal');
        break;
      }
      if (!firstName) {
        showToast('Masukkan nama depan kamu');
        break;
      }
      if (!/^[A-Za-z0-9]+$/.test(username)) {
        showToast('Username hanya boleh huruf dan angka');
        break;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Masukkan email yang valid');
        break;
      }
      if (password.length < 8) {
        showToast('Kata sandi minimal 8 karakter');
        break;
      }
      if (!confirmPassword) {
        showToast('Ulangi kata sandi kamu');
        break;
      }
      if (confirmPassword !== password) {
        showToast('Konfirmasi kata sandi tidak cocok');
        break;
      }
      if (!referral) {
        showToast('Masukkan kode referral kamu');
        break;
      }
      if (agree1 && !agree1.checked) {
        showToast('Setujui Syarat & Ketentuan terlebih dahulu');
        break;
      }
      if (agree2 && !agree2.checked) {
        showToast('Setujui Kebijakan Privasi terlebih dahulu');
        break;
      }
      const phone = buildPhone(phoneInput?.value, codeText);
      if (!phone) {
        showToast('Masukkan nomor ponsel yang valid');
        break;
      }
      const fullName = `${firstName} ${lastName}`.trim();
      const payload = {
        username,
        password,
        password2: password,
        email,
        full_name: fullName,
        phone,
        referral_code: referral,
      };

      openOverlay('register-loading');
      guard(el, async () => {
        try {
          await http.post('/api/auth/register/', payload, { auth: false });
          flowStore.remove('registerError');
          setOverlay(null);
          showToast('Pendaftaran berhasil. Silakan masuk.');
          go('/login');
        } catch (err) {
          flowStore.set('registerError', apiErrorMessage(err, 'Pendaftaran gagal. Coba lagi.'));
          setOverlay('register-gagal');
        }
      });
      break;
    }

    case 'login-success': {
      closeOverlay();
      setOverlay(null);
      go('/beranda');
      break;
    }

    case 'logout': {
      const refresh = getRefresh();
      guard(el, async () => {
        if (refresh) {
          try {
            await http.post('/api/auth/jwt/logout/', { refresh }, { auth: 'optional' });
          } catch {
            /* token might already be invalid; proceed with local logout */
          }
        }
        clearSession();
        flowStore.clear();
        flowScratch.remove('reviewFiles');
        closeOverlay();
        showToast('Berhasil keluar');
        go('/login');
      });
      break;
    }

    case 'verify-slide': {
      const box = el.closest('.verification-box') || el;
      box.classList.add('verified');
      const txt = box.querySelector('.verification-text');
      if (txt) txt.textContent = 'Terverifikasi ✓';
      break;
    }

    case 'refresh-captcha': {
      window.dispatchEvent(new CustomEvent('sntr:refresh-captcha'));
      showToast('Captcha diperbarui');
      break;
    }

    case 'share': {
      const isInvite = Boolean(el.closest('.page-undangan-1, .page-undangan-2, .page-undangan-3'));
      if (isInvite) {
        const code = flowStore.get('referralCode') || getUser()?.referral_code || '';
        const savedLink = flowStore.get('inviteLink') || '';
        if (!code && !savedLink) {
          showToast('Kode referral belum tersedia');
          break;
        }
        const t = norm(el.textContent);
        const launch = (invite) => {
          const text = `Yuk gabung Sentra lewat kode referral ${code}! ${invite}`;
          if (t.includes('whatsapp')) {
            window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
            return;
          }
          if (t.includes('telegram')) {
            window.open(
              `https://t.me/share/url?url=${encodeURIComponent(invite)}&text=${encodeURIComponent(`Gabung Sentra, kode referral ${code}`)}`,
              '_blank',
              'noopener',
            );
            return;
          }
          if (navigator.share) {
            navigator.share({ title: 'Undangan Sentra', text: `Gabung lewat kode referral ${code}`, url: invite }).catch(() => {});
            return;
          }
          copyText(invite, showToast, invite);
        };
        if (!code) launch(savedLink);
        else if (isReferralBaseLoaded()) launch(referralLink(code));
        else resolveReferralLink(code).then(launch);
        break;
      }
      if (el.closest('.page-isi-ulang-3')) {
        const order = flowStore.get('depositOrder');
        if (order) {
          const total = rupiah(order.qris_amount ?? order.amount ?? 0);
          const text = `Bayar tagihan ${order.order_num} sebesar ${total} melalui QRIS.`;
          if (navigator.share) {
            navigator.share({ title: 'Tagihan QRIS', text }).catch(() => {});
            break;
          }
          copyText(text, showToast, 'Detail tagihan');
          break;
        }
      }
      const t = norm(el.textContent);
      let msg = 'Membuka menu berbagi';
      if (t.includes('whatsapp')) msg = 'Membagikan ke WhatsApp';
      else if (t.includes('telegram')) msg = 'Membagikan ke Telegram';
      else if (t.includes('instagram')) msg = 'Membagikan ke Instagram';
      if (navigator.share) {
        navigator.share({ title: 'Sentra', url: window.location.href }).catch(() => showToast(msg));
      } else {
        showToast(msg);
      }
      break;
    }

    case 'save-image': {
      guard(el, async () => {
        const page = el.closest('.page') || document;
        const img = page.querySelector('.qr-box img, img[alt="QR Code"]');
        const src = img?.src;
        if (!src) {
          showToast('QR tidak tersedia');
          return;
        }
        const filename = randomQrisFilename();
        try {
          const res = await fetch(src);
          if (!res.ok) throw new Error('download failed');
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          triggerDownload(url, filename);
          window.setTimeout(() => URL.revokeObjectURL(url), 5000);
          showToast('QR berhasil disimpan');
        } catch {
          triggerDownload(src, filename);
          showToast('QR berhasil disimpan');
        }
      });
      break;
    }

    case 'save-card': {
      guard(el, async () => {
        const page = el.closest('.page') || document;
        const card = page.querySelector('.card-preview, .card');
        const qr = card ? card.querySelector('.card-qr img, .qr-container img, img[alt="QR Code"]') : null;
        if (!card || !qr || !qr.getAttribute('src')) {
          showToast('Kode undangan belum tersedia');
          return;
        }
        const code = String(card.querySelector('.info-code')?.textContent || '').trim();
        const safe = code.replace(/[^A-Za-z0-9_-]+/g, '');
        const filename = safe ? `kartu-undangan-${safe}.png` : 'kartu-undangan.png';
        try {
          const blob = await renderCardBlob(card);
          const url = URL.createObjectURL(blob);
          triggerDownload(url, filename);
          window.setTimeout(() => URL.revokeObjectURL(url), 5000);
          showToast('Gambar kartu berhasil disimpan');
        } catch (err) {
          console.warn('[save-card]', err);
          showToast('Gagal menyimpan gambar kartu');
        }
      });
      break;
    }

    case 'send-chat': {
      if (!isLoggedIn()) {
        showToast('Silakan masuk terlebih dahulu untuk chat dengan CS');
        go('/login');
        break;
      }
      const scope = el.closest('section, .page') || document;
      const input =
        scope.querySelector('input.message-input') ||
        scope.querySelector('input[placeholder="Tulis pesan…"]') ||
        scope.querySelector('input[type="text"]');
      if (!input) break;
      const msg = input.value.trim();
      if (!msg) {
        showToast('Tulis pesan terlebih dahulu');
        break;
      }
      guard(el, async () => {
        try {
          const res = await http.post('/api/support/chat/send/', { message: msg });
          input.value = '';
          const handled = callHook('chatSent', res, msg);
          if (!handled) appendChatBubble(msg);
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal mengirim pesan'));
        }
      });
      break;
    }

    case 'calendar-nav': {
      callHook('calendarNav', arg === 'next' ? 1 : -1);
      break;
    }

    case 'absen-claim': {
      if (attendanceClaimInFlight) break;
      guard(el, async () => {
        attendanceClaimInFlight = true;
        try {
          const res = await http.post('/api/attendance/logs/claim/', {});
          flowStore.set('lastAttendanceClaim', res);
          await callHook('reload');
          openOverlay('absen-berhasil');
        } catch (err) {
          // Refresh the streak so the button reflects today's claim state. A lost
          // race against another claim request surfaces as a 500 duplicate-key
          // error; after the reload that reads as "already claimed today".
          const streak = await callHook('reload');
          if (streak && streak.has_claimed_today && !(err && err.status === 400)) {
            showToast('Kamu sudah absen hari ini. Kembali lagi besok ya!');
          } else {
            showToast(apiErrorMessage(err, 'Gagal klaim absensi'));
          }
        } finally {
          attendanceClaimInFlight = false;
        }
      });
      break;
    }

    case 'mission-claim': {
      const missionId = Number(el.dataset.missionId || 0);
      if (!missionId) {
        showToast('Misi belum siap diklaim');
        break;
      }
      guard(el, async () => {
        try {
          const res = await http.post('/api/missions/claim/', { mission_id: missionId, times: 1 });
          flowStore.set('lastClaimedMission', {
            title: el.dataset.missionTitle || '',
            reward: Number(res?.reward_amount ?? el.dataset.missionReward ?? 0),
          });
          await callHook('reload');
          openOverlay('tantangan-sukses');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal klaim hadiah'));
        }
      });
      break;
    }

    case 'spin-roulette': {
      if (!isLoggedIn()) {
        showToast('Silakan masuk terlebih dahulu');
        go('/login');
        break;
      }
      guard(el, async () => {
        const spin = callHook('spinStart');
        try {
          const res = await http.post('/api/roulette/spin/', {});
          flowStore.set('rouletteResult', res);
          await Promise.all([spin && spin.land ? spin.land(res) : null, callHook('reload')]);
          openOverlay('lucky-draw');
        } catch (err) {
          if (spin && spin.cancel) spin.cancel();
          showToast(apiErrorMessage(err, 'Gagal memutar roulette'));
        }
      });
      break;
    }

    case 'spin-again': {
      closeOverlay();
      later(() => {
        const btn = document.querySelector('.page-lucky-draw .center-item');
        if (btn) btn.click();
      }, 350);
      break;
    }

    case 'purchase-confirm': {
      const page = el.closest('.page') || document;
      const product = flowStore.get('selectedProduct');
      const productId = Number(product?.id || flowStore.get('selectedProductId') || 0);
      if (!productId) {
        showToast('Pilih instrumen terlebih dahulu');
        go('/komoditi');
        break;
      }
      const qty = parseInt((page.querySelector('.step-value')?.textContent || '1').replace(/[^\d]/g, ''), 10) || 1;
      guard(el, async () => {
        try {
          await http.post('/api/products/purchase/', { product_id: productId, quantity: qty });
          showToast('Pembelian berhasil');
          go('/komoditas-saya');
        } catch (err) {
          const msg = apiErrorMessage(err, 'Pembelian gagal');
          // Backend rejects purchases below the product's minimum rank or past its purchase limit.
          const rankBlocked = /rank\s+minimal/i.test(msg);
          const limitReached = /batas pembelian/i.test(msg);
          if (rankBlocked) showToast('Akun kamu belum bisa mengaktifkan instrumen ini');
          else if (limitReached) showToast('Kamu sudah mencapai batas pembelian instrumen ini');
          else showToast(msg);
        }
      });
      break;
    }

    case 'deposit-continue': {
      const page = el.closest('.page') || document;
      // Nominal murni dari input user di halaman ini, tanpa fallback ke sisa sesi.
      const amount = readAmount(page);
      if (!amount || amount < 50000) {
        showToast('Minimal isi ulang Rp 50.000');
        break;
      }
      flowStore.set('depositAmount', amount);
      go('/add/metode');
      break;
    }

    case 'deposit-initiate': {
      const amount = Number(flowStore.get('depositAmount') || 0);
      if (!amount || amount < 50000) {
        showToast('Minimal isi ulang Rp 50.000');
        go('/add');
        break;
      }
      guard(el, async () => {
        try {
          const order = await http.post('/api/deposits/qris/initiate/', { amount, wallet_type: 'BALANCE_DEPOSIT' });
          flowStore.set('depositOrder', order);
          go('/add/qr');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal membuat tagihan QRIS'));
        }
      });
      break;
    }

    case 'deposit-check': {
      const order = flowStore.get('depositOrder');
      const orderNum = order?.order_num;
      if (!orderNum) {
        showToast('Tidak ada tagihan aktif');
        go('/add');
        break;
      }
      guard(el, async () => {
        try {
          const data = await http.get(`/api/deposits/transactions/${buildQuery({ order_num: orderNum })}`);
          const list = data?.results || (Array.isArray(data) ? data : []);
          const status = String(list[0]?.status || '').toUpperCase();
          if (status === 'COMPLETED' || status === 'SUCCESS') {
            flowStore.remove('depositOrder');
            showToast('Pembayaran berhasil! Saldo kamu bertambah.');
            go('/beranda');
          } else if (status === 'FAILED' || status === 'CANCELLED' || status === 'EXPIRED') {
            showToast('Pembayaran gagal atau kedaluwarsa. Buat tagihan baru.');
          } else {
            showToast('Pembayaran belum diterima. Selesaikan pembayaran lalu coba lagi.');
          }
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal memeriksa status pembayaran'));
        }
      });
      break;
    }

    case 'withdraw-submit': {
      const page = el.closest('.page') || document;
      const amount = readAmount(page) || Number(flowStore.get('withdrawAmount') || 0);
      const account = flowStore.get('selectedBankAccount');
      if (!account?.id) {
        showToast('Tambahkan rekening tujuan terlebih dahulu');
        go('/bind', { replace: true });
        break;
      }
      const minWithdraw = Math.max(40000, Number(account.minWithdrawal || 0));
      if (!amount || amount < minWithdraw) {
        showToast(`Minimal penarikan ${rupiah(minWithdraw)}`);
        break;
      }
      guard(el, async () => {
        try {
          const res = await http.post('/api/withdraw/', { amount, bank_account_id: account.id });
          flowStore.set('latestWithdrawal', res);
          flowStore.remove('selectedWithdrawal');
          flowStore.remove('withdrawAmount');
          go('/send/status');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Penarikan gagal'));
        }
      });
      break;
    }

    case 'bank-save': {
      const page = el.closest('.page') || document;
      const bank = flowStore.get('selectedBank');
      const accountNumber = digitsOf(page.querySelector('[data-bank-field="account_number"]')?.value || '');
      const accountName = (page.querySelector('[data-bank-field="account_name"]')?.value || '').trim();
      if (!bank?.id) {
        showToast('Pilih bank terlebih dahulu');
        break;
      }
      if (accountNumber.length < 6) {
        showToast('Nomor rekening minimal 6 digit');
        break;
      }
      if (!accountName) {
        showToast('Masukkan nama pemilik rekening');
        break;
      }
      guard(el, async () => {
        try {
          const existing = await http.get('/api/banks/user/');
          const rows = Array.isArray(existing) ? existing : (existing && existing.results) || [];
          if (rows.length > 0) {
            showToast('Rekening bank hanya bisa ditambahkan satu kali');
            go('/bind', { replace: true });
            return;
          }
          await http.post('/api/banks/user/', { bank: bank.id, account_name: accountName, account_number: accountNumber });
          flowStore.remove('selectedBank');
          showToast('Rekening berhasil disimpan');
          go('/bind');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal menyimpan rekening'));
        }
      });
      break;
    }

    case 'profile-save': {
      const page = el.closest('.page') || document;
      const getVal = (field) => {
        const node = page.querySelector(`[data-profile-field="${field}"]`);
        return node ? String(node.value || '').trim() : '';
      };
      const username = getVal('username').replace(/^@+/, '');
      const fullName = getVal('full_name');
      const dob = getVal('date_of_birth');
      const genderText = norm(sourceText(page.querySelector('#section-personal-data .toggle-option.active')));
      const gender = genderText.includes('perempuan') ? 'female' : genderText.includes('laki') ? 'male' : '';
      const payload = {};
      if (username) payload.username = username;
      if (fullName) payload.full_name = fullName;
      if (dob) payload.date_of_birth = dob;
      if (gender) payload.gender = gender;
      const address = callHook('addressPayload') || null;
      guard(el, async () => {
        try {
          if (Object.keys(payload).length) {
            const updated = await http.put('/api/auth/profile-update/', payload);
            const prev = getUser() || {};
            setUser({ ...prev, ...(updated || payload) });
          }
          if (address) {
            const addressId = flowStore.get('addressId');
            if (addressId) {
              await http.put(`/api/auth/address/${addressId}/`, address);
            } else {
              const created = await http.post('/api/auth/address/', address);
              if (created?.id) flowStore.set('addressId', created.id);
            }
          }
          showToast('Data berhasil disimpan');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal menyimpan data'));
        }
      });
      break;
    }

    case 'password-change': {
      const page = el.closest('.page') || document;
      const section = page.querySelector('#section-change-password') || page;
      const inputs = [...section.querySelectorAll('input')];
      const oldPass = inputs[0]?.value || '';
      const newPass = inputs[1]?.value || '';
      const confirm = inputs[2]?.value || '';
      if (!oldPass || !newPass || !confirm) {
        showToast('Lengkapi semua kolom kata sandi');
        break;
      }
      if (newPass.length < 8) {
        showToast('Kata sandi baru minimal 8 karakter');
        break;
      }
      if (newPass !== confirm) {
        showToast('Ulangi kata sandi baru tidak sama');
        break;
      }
      if (newPass === oldPass) {
        showToast('Kata sandi baru harus berbeda dari kata sandi lama');
        break;
      }
      const phone = getUser()?.phone || '';
      guard(el, async () => {
        try {
          await http.post('/api/auth/change-password/', {
            phone,
            old_password: oldPass,
            new_password: newPass,
            new_password_confirm: confirm,
          });
          inputs.forEach((i) => {
            i.value = '';
          });
          showToast('Kata sandi berhasil disimpan');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal mengubah kata sandi'));
        }
      });
      break;
    }

    case 'review-submit': {
      const page = el.closest('.page') || document;
      const rating = Number(flowStore.get('reviewRating') || 0);
      const titleInput = page.querySelector('[data-review-field="title"]');
      const textArea = page.querySelector('[data-review-field="text"]');
      const title = titleInput ? titleInput.value.trim() : '';
      const body = textArea ? textArea.value.trim() : '';
      const storedReviewFiles = flowScratch.get('reviewFiles');
      // Hanya gambar JPG/JPEG/PNG/WEBP yang boleh ikut terkirim.
      const files = Array.isArray(storedReviewFiles) ? storedReviewFiles.filter(isAllowedReviewImage) : [];
      if (!rating || rating < 1 || rating > 5) {
        showToast('Pilih rating bintang terlebih dahulu');
        break;
      }
      if (titleInput && !title) {
        showToast('Tulis judul ulasan');
        break;
      }
      if (!body || body.length < 5) {
        showToast('Ceritakan pengalamanmu minimal 5 karakter');
        break;
      }
      if (!files.length) {
        showToast('Tambahkan minimal 1 foto ulasan');
        break;
      }
      const form = new FormData();
      form.append('text', title ? `${title}\n${body}` : body);
      form.append('rating', String(rating));
      files.slice(0, 5).forEach((f) => form.append('images', f, f.name));
      guard(el, async () => {
        try {
          await http.post('/api/reviews/', form);
          flowStore.remove('reviewRating');
          flowScratch.remove('reviewFiles');
          showToast('Ulasan berhasil dikirim');
          go('/review');
        } catch (err) {
          showToast(apiErrorMessage(err, 'Gagal mengirim ulasan'));
        }
      });
      break;
    }

    default:
      callHook('action', name, arg, el);
      break;
  }
}

export { legacyCopy, appendChatBubble };
