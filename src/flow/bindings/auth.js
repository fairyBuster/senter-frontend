// Auth page bindings: login, daftar.
import { qs, qsa, on } from '../../lib/dom.js';
import { flowStore } from '../../lib/store.js';

export function bindLogin(root, ctx) {
  const form = qs('.login-form', root);
  if (!form) return null;
  const onKey = (e) => {
    if (e.key !== 'Enter') return;
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') {
      e.preventDefault();
      const btn = qs('.btn-submit', form);
      if (btn) btn.click();
    }
  };
  form.addEventListener('keydown', onKey);
  return () => form.removeEventListener('keydown', onKey);
}

export function bindDaftar(root, ctx) {
  const refInput = qs('.referral-group input, .referral-box input', root);
  const queryRef = (ctx.query.get('ref') || '').trim();
  const storedRef = flowStore.get('referralCode') || '';
  const locked = Boolean(queryRef);
  const initial = queryRef || storedRef;

  if (refInput) {
    if (locked) {
      refInput.setAttribute('readonly', 'readonly');
      refInput.setAttribute('aria-readonly', 'true');
    } else {
      refInput.removeAttribute('readonly');
      refInput.removeAttribute('aria-readonly');
    }
    if (initial) {
      refInput.value = initial;
      flowStore.set('referralCode', initial);
    } else {
      refInput.value = '';
      flowStore.remove('referralCode');
    }
    if (!refInput.getAttribute('placeholder')) refInput.setAttribute('placeholder', 'Masukkan kode referral');
    const auto = qs('.auto-fill', root);
    if (auto) auto.style.display = initial ? '' : 'none';
  }

  const off = on(root, 'input', '.referral-group input, .referral-box input', (e, el) => {
    if (locked) {
      // Kode dari link referral dikunci: jangan sampai bisa dihapus atau diubah.
      if (el.value !== queryRef) el.value = queryRef;
      flowStore.set('referralCode', queryRef);
      return;
    }
    const value = String(el.value || '').trim();
    if (value) flowStore.set('referralCode', value);
    else flowStore.remove('referralCode');
  });
  return off;
}
