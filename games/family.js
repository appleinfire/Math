// Family save for the small games in games/ (My Zoo, My Hamster).
//
// Same family as Math Expedition and WritingPower: one family code + PIN works in every app (see js/cloud.js and
// templates/app-shell/js/cloud.js). The code + PIN become the family root key in the browser (PBKDF2); each game keeps
// its data under its own key derived from the root: families/<appKey>/profiles/<doc>.
// If another of our apps already connected a family on this device (same appleinfire.github.io origin), the game
// joins it by itself, so the children never type anything. The game keeps its own copy in localStorage and works offline.
(function () {
  const FAMILY_SALT = 'math-expedition'; // never change: it is the shared root of every family
  const SIBLINGS = ['math-expedition', 'writing-power', 'my-zoo', 'my-hamster'];
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const normCode = (c) => String(c || '').trim().toLowerCase().replace(/\s+/g, '-');
  const readLink = (id) => { try { return JSON.parse(localStorage.getItem(id + '-family') || 'null'); } catch (e) { return null; } };
  const fail = (code) => Object.assign(new Error(code), { code });
  const F = { appId: '', status: 'off', family: null };

  async function deriveRoot(code, pin) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(normCode(code) + '|' + String(pin).trim()), 'PBKDF2', false, ['deriveBits']);
    return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(FAMILY_SALT), iterations: 150000 }, key, 256));
  }
  const appKey = async (root) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(root + '|' + F.appId)));
  F.configured = () => typeof firebase !== 'undefined' && !!(globalThis.MQ && MQ.CLOUD_CONFIG) && /^https?:$/.test(location.protocol) && !!(globalThis.crypto && crypto.subtle);

  // The family this game or one of our other apps connected on this device: { root, name } or null.
  function findFamily() {
    const own = readLink(F.appId);
    if (own && /^[a-f0-9]{64}$/.test(own.root || '')) return own;
    for (const id of SIBLINGS) {
      if (id === F.appId) continue;
      const l = readLink(id);
      const root = l && (l.root || (id === 'math-expedition' ? l.fid : ''));
      if (root && /^[a-f0-9]{64}$/.test(root)) return { root, name: l.name || '' };
    }
    return null;
  }
  const writeLink = (v) => { try { v ? localStorage.setItem(F.appId + '-family', JSON.stringify(v)) : localStorage.removeItem(F.appId + '-family'); } catch (e) { /* ignore */ } };

  let fb = null, user = null;
  function boot() {
    if (fb) return;
    fb = firebase.initializeApp(MQ.CLOUD_CONFIG, F.appId); // a named app: its own sign-in, apart from other apps
  }
  function signIn() {
    if (user) return Promise.resolve(user);
    const auth = fb.auth();
    return new Promise((resolve, reject) => {
      const off = auth.onAuthStateChanged((u) => {
        off();
        if (u) resolve((user = u));
        else auth.signInAnonymously().then((c) => resolve((user = c.user)), reject);
      }, reject);
    });
  }

  // Called once at start. Resolves to { profiles } (the game's Firestore collection) or null when there is no family.
  F.init = async (appId) => {
    F.appId = appId;
    if (!F.configured()) return null;
    const fam = findFamily();
    if (!fam) return null;
    F.status = 'connecting';
    boot();
    await signIn();
    F.family = { root: fam.root, name: fam.name || '' };
    if (!readLink(F.appId)) writeLink(F.family); // joined a family from another app: remember it here too
    const key = await appKey(fam.root);
    F.status = 'on';
    return { profiles: fb.firestore().collection('families').doc(key).collection('profiles') };
  };

  // Connect this device with the family code + PIN (the same as in Math Expedition). create=true makes a new family.
  F.connect = async (code, pin, create) => {
    if (!F.configured()) throw fail('unavailable');
    const name = normCode(code);
    pin = String(pin || '').trim();
    if (name.length < 6) throw fail('short-code');
    if (!/^\d{4,6}$/.test(pin)) throw fail('bad-pin');
    boot();
    await signIn();
    const root = await deriveRoot(name, pin);
    const ref = fb.firestore().collection('families').doc(root);
    let snap;
    try { snap = await ref.get({ source: 'server' }); } catch (e) { throw fail(e && e.code === 'permission-denied' ? 'denied' : 'offline'); }
    if (create && snap.exists) throw fail('exists');
    if (!create && !snap.exists) throw fail('not-found');
    if (create) await ref.set({ name, created: firebase.firestore.FieldValue.serverTimestamp() });
    writeLink({ root, fid: root, name });
    return true;
  };
  F.disconnect = () => writeLink(null);

  const TX = {
    en: { title: 'Family save', on: 'On: the game is saved on every device of the family', off: 'Off: the game is saved on this device only',
      hint: 'Type the family code and PIN (the same as in Math Expedition) to share the game across devices.',
      code: 'Family code', pin: 'PIN', join: 'Connect', create: 'Create a new family with this code', turnOff: 'Turn off on this device',
      e_short: 'The code needs at least 6 letters.', e_pin: 'The PIN is 4 to 6 digits.', e_nf: 'No family with this code and PIN.',
      e_exists: 'This family already exists: tap Connect.', e_off: 'No internet. Try again later.', e_x: 'Something went wrong. Try again.', wait: 'Connecting…' },
    ru: { title: 'Семейное сохранение', on: 'Включено: игра сохраняется на всех устройствах семьи', off: 'Выключено: игра сохраняется только на этом устройстве',
      hint: 'Введите семейный код и PIN (те же, что в Math Expedition), чтобы игра была общей на всех устройствах.',
      code: 'Семейный код', pin: 'PIN', join: 'Подключить', create: 'Создать новую семью с этим кодом', turnOff: 'Выключить на этом устройстве',
      e_short: 'В коде нужно минимум 6 букв.', e_pin: 'PIN: от 4 до 6 цифр.', e_nf: 'Нет семьи с таким кодом и PIN.',
      e_exists: 'Такая семья уже есть: нажмите «Подключить».', e_off: 'Нет интернета. Попробуйте позже.', e_x: 'Что-то пошло не так. Попробуйте ещё раз.', wait: 'Подключаю…' },
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // A block for the game's settings screen. Its buttons are handled here (one listener for the whole page),
  // so the game only puts F.panelHTML(lang) into its settings.
  F.panelHTML = (lang) => {
    const t = TX[lang] || TX.en;
    const on = !!findFamily();
    const box = 'margin:18px 0 6px;padding:12px 14px;border-radius:16px;background:rgba(0,0,0,.05);text-align:left;font-size:16px';
    const inp = 'width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:10px 12px;margin:4px 0 8px;border-radius:12px;border:2px solid #ccc';
    const btn = 'font:inherit;font-size:17px;font-weight:700;padding:10px 16px;border-radius:14px;border:0;cursor:pointer';
    if (on) return '<div class="fam-panel" data-lang="' + (TX[lang] ? lang : 'en') + '" style="' + box + '"><b>☁️ ' + t.title + '</b><div style="margin:6px 0">✅ ' + t.on + '</div>' +
      '<button data-fam="off" style="' + btn + ';background:#eee;color:#555;font-size:14px">' + t.turnOff + '</button></div>';
    return '<div class="fam-panel" data-lang="' + (TX[lang] ? lang : 'en') + '" style="' + box + '"><b>☁️ ' + t.title + '</b><div style="margin:6px 0">' + t.off + '</div>' +
      '<div style="font-size:14px;opacity:.8;margin-bottom:6px">' + t.hint + '</div>' +
      '<input data-fam-code style="' + inp + '" placeholder="' + esc(t.code) + '" autocomplete="off" autocapitalize="none">' +
      '<input data-fam-pin style="' + inp + '" placeholder="' + esc(t.pin) + '" inputmode="numeric" autocomplete="off">' +
      '<div data-fam-msg style="font-size:14px;color:#c33;min-height:1em;margin-bottom:6px"></div>' +
      '<button data-fam="join" style="' + btn + ';background:#33c26f;color:#fff">' + t.join + '</button> ' +
      '<button data-fam="create" style="' + btn + ';background:#eee;color:#555;font-size:13px;display:none">' + t.create + '</button></div>';
  };
  let busy = false;
  async function onTap(btn) {
    const p = btn.closest('.fam-panel'), t = TX[p.dataset.lang] || TX.en, what = btn.dataset.fam;
    if (what === 'off') { F.disconnect(); location.reload(); return; }
    if (busy) return;
    const msg = p.querySelector('[data-fam-msg]');
    msg.style.color = '#555'; msg.textContent = t.wait; busy = true;
    try {
      await F.connect(p.querySelector('[data-fam-code]').value, p.querySelector('[data-fam-pin]').value, what === 'create');
      location.reload();
    } catch (e) {
      const c = e && e.code;
      msg.style.color = '#c33';
      msg.textContent = c === 'short-code' ? t.e_short : c === 'bad-pin' ? t.e_pin : c === 'not-found' ? t.e_nf : c === 'exists' ? t.e_exists : c === 'offline' ? t.e_off : t.e_x;
      if (c === 'not-found') p.querySelector('[data-fam="create"]').style.display = '';
    }
    busy = false;
  }
  // Keep the game's own tap and key handlers away from the panel, so typing and buttons work normally.
  if (typeof window !== 'undefined') {
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'keydown', 'keyup', 'click'].forEach((type) =>
      window.addEventListener(type, (e) => {
        const p = e.target && e.target.closest && e.target.closest('.fam-panel');
        if (!p) return;
        e.stopPropagation();
        if (type === 'click') { const b = e.target.closest('[data-fam]'); if (b) { e.preventDefault(); onTap(b); } }
      }, true));
  }

  globalThis.FamilySync = F;
})();
