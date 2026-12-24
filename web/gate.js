// Ukurasa wa tokens: asiye na role anapelekwa Record Management (ulinzi halisi uko kwenye database).
(async () => {
  const C = window.__gpsaCloud;
  const signed = await new Promise((r) => chrome.storage.local.get('gpsaAuth', (v) => r(!!v.gpsaAuth)));
  try {
    if (!signed || !(await C.api('rpc/has_staff', { method: 'POST', body: {} }))) location.replace('records.html');
  } catch (e) { if (e.status === 401) location.replace('records.html'); }
})();
