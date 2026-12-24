// Inabadilisha chrome.* ya extension ili kurasa zifanye kazi kwenye browser ya kawaida.
(() => {
  const P = 'gc:', subs = [];
  const read = (k) => { const v = localStorage.getItem(P + k); return v === null ? undefined : JSON.parse(v); };
  const emit = (ch) => { if (Object.keys(ch).length) subs.forEach((f) => f(ch, 'local')); };
  const done = (cb, v) => { const p = Promise.resolve(v); if (cb) p.then(cb); return p; };
  const local = {
    get(keys, cb) {
      if (typeof keys === 'function') { cb = keys; keys = null; }
      const out = {}, def = keys && typeof keys === 'object' && !Array.isArray(keys);
      const list = keys == null ? Object.keys(localStorage).filter((k) => k.startsWith(P)).map((k) => k.slice(P.length)) : def ? Object.keys(keys) : [].concat(keys);
      list.forEach((k) => { const v = read(k); if (v !== undefined) out[k] = v; else if (def) out[k] = keys[k]; });
      return done(cb, out);
    },
    set(o, cb) {
      const ch = {};
      Object.entries(o).forEach(([k, v]) => { ch[k] = { oldValue: read(k), newValue: v }; localStorage.setItem(P + k, JSON.stringify(v)); });
      setTimeout(() => emit(ch)); return done(cb);
    },
    remove(keys, cb) {
      const ch = {};
      [].concat(keys).forEach((k) => { const old = read(k); if (old !== undefined) ch[k] = { oldValue: old }; localStorage.removeItem(P + k); });
      setTimeout(() => emit(ch)); return done(cb);
    }
  };
  addEventListener('storage', (e) => {
    if (!e.key || !e.key.startsWith(P)) return;
    const j = (v) => (v === null ? undefined : JSON.parse(v));
    emit({ [e.key.slice(P.length)]: { oldValue: j(e.oldValue), newValue: j(e.newValue) } });
  });
  window.chrome = window.chrome || {};
  window.chrome.storage = { local, onChanged: { addListener: (f) => subs.push(f) } };
  window.chrome.runtime = { getURL: (p) => new URL(p, location.href).href, getManifest: () => ({ version: 'web' }), lastError: undefined };
})();
