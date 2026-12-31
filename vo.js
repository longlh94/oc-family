/* Vỏ của trang ỐC FAMILY: chỉ có logo và một khung mở trang thật. Không chứa dữ liệu gia đình.
   Khoá đăng nhập của máy cất ở đây vì iPhone không giữ bộ nhớ của trang nằm trong khung. */
(() => {
  const TRANG = 'https://script.google.com/a/~/macros/s/AKfycbyqwMSxgZYmkw4fp0CVPf8_izuhuJeuXBownUZRUcefyzQgyB4cFHmb4opBiqUUDlOt9Q/exec', NGUON = new RegExp('^https://[a-z0-9-]+-script[.]googleusercontent[.]com$'), KH = 'oc-khoa', dung = k => /^[0-9a-f]{64}$/.test(k || '');
  const kho = (v, o = KH) => { try { if (v === undefined) return localStorage.getItem(o); if (v === null) localStorage.removeItem(o); else localStorage.setItem(o, v); } catch (e) {} return null; };
  const $ = i => document.getElementById(i), u = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1);
  const app = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const h = new URLSearchParams(location.hash.slice(1)), khoaLink = dung(h.get('k')) ? h.get('k') : null, muonGhim = h.has('ghim') && !app;
  // iPhone đọc manifest thì mở theo start_url và làm rơi khoá ở đuôi link, nên chỉ máy khác mới dùng manifest
  if (!ios) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json'; document.head.appendChild(l); }
  let moi = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); moi = e; });

  const f = document.createElement('iframe'); f.title = 'ỐC FAMILY'; f.allow = 'clipboard-read; clipboard-write; web-share; fullscreen; autoplay'; f.src = TRANG + '#vo';
  const cham = setTimeout(() => { $('tt').textContent = 'Mở hơi lâu. Kiểm tra mạng, hoặc mở trang trực tiếp.'; $('lui').hidden = false; f.style.pointerEvents = 'none'; }, 20000);
  $('thang').href = TRANG;
  const trongKhung = w => { try { for (let i = 0; w && i < 6; i++) { if (w === f.contentWindow) return true; if (w === w.parent) return false; w = w.parent; } } catch (e) {} return false; };
  addEventListener('message', e => {
    const d = e.data; if (!d || typeof d !== 'object' || !NGUON.test(e.origin) || !trongKhung(e.source)) return;
    if (d.oc === 'chao') {
      clearTimeout(cham); f.classList.add('xong'); f.style.pointerEvents = ''; $('lui').hidden = true;
      e.source.postMessage({ oc: 'vo', khoa: [kho(), khoaLink].filter(dung), quen: kho(undefined, 'oc-quen'), ghim: muonGhim, app }, e.origin);
    } else if (d.oc === 'khoa' && dung(d.k)) kho(d.k);
    else if (d.oc === 'quen' && dung(d.k)) kho(d.k, 'oc-quen');
    else if (d.oc === 'het') { if (kho() === d.k) kho(null); }
    else if (d.oc === 'ra') { kho(null); history.replaceState(null, '', location.pathname); }
    else if (d.oc === 'ghim') { if (dung(d.k)) history.replaceState(null, '', '#k=' + d.k); if (moi) { const m = moi; moi = null; m.prompt().catch(() => {}); } }
    else if (d.oc === 'dong') { if (!app) history.replaceState(null, '', location.pathname); }
  });
  document.body.appendChild(f);
})();
