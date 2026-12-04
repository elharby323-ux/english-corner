(function () {
  const $app = document.getElementById('app');
  const K = { course: 'ec.course', hw: n => 'ec.hw.' + n };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sz = b => (b >= 1048576 ? (Math.round(b / 104857.6) / 10) + ' ميجابايت' : Math.max(1, Math.round(b / 1024)) + ' كيلوبايت');
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
  const logoMark = `<img class="logo" src="data:image/png;base64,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" alt="">`;

  async function sha256(s) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
  }
  const accRaw = () => { try { return JSON.parse(store.get('ec.access') || 'null'); } catch (e) { return null; } };
  const course = () => COURSES[store.get(K.course)] || (() => { const a = accRaw(); return a && a.hash === store.get(K.course) ? { id: 'custom', name: '', sub: '', lessons: true } : null; })();
  let deferredInstall = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; const pl = document.querySelector('audio,video'); if (!pl || pl.paused) render(); });

  function loginView() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    $app.innerHTML = `<main class="login"><div class="card login-card">${logoMark}<h1>The English Corner</h1><p class="muted">مع Mr. Ali Hamdan</p>
      <form id="f"><label for="code">اكتب كود الكورس</label><input id="code" autocomplete="off" autocapitalize="characters" dir="ltr" placeholder="XXXX-0000" required>
      <p id="err" class="err" role="alert"></p><button class="btn" type="submit">دخول</button></form>
      <p class="muted small">الكود وصلك من مستر علي. لو معاكش كود كلمه على واتساب.</p>
      ${ios ? '<p class="muted small">لإضافة التطبيق على الآيفون: زر المشاركة ثم "إضافة إلى الشاشة الرئيسية".</p>' : ''}
      <a class="link" href="${LINKS.whatsapp}" target="_blank" rel="noopener">واتساب مستر علي</a></div></main>`;
    document.getElementById('code').addEventListener('input', () => { const er = document.getElementById('err'); if (er && er.textContent) er.textContent = ''; });
    document.getElementById('f').onsubmit = async e => {
      e.preventDefault();
      const el = document.getElementById('err');
      const v = document.getElementById('code').value.toUpperCase().replace(/\s+/g, '');
      el.textContent = 'بنتحقق…';
      const r = await checkCode(v);
      if (r.ok) { store.set(K.course, r.hash); saveAccess({ hash: r.hash, sections: r.sections, premium: r.premium }); el.textContent = ''; location.hash = '#/home'; render(); }
      else el.textContent = codeErr(r);
    };
  }

  function shell(tab, title, body, back) {
    const c = course(), S = SEC();
    const base = [];
    if (c.lessons && S.lessons) base.push(['lessons', 'الدروس', '🎧']);
    if (c.lessons && S.quizzes) base.push(['quizzes', 'الكويزات', '✅']);
    if (c.lessons && S.homework) base.push(['homework', 'الواجبات', '📝']);
    if (S.articles) base.push(['feed', 'المقالات', '📰']);
    base.push(['tips', 'نصائح', '💡']);
    if (S.reels) base.push(['reels', 'ريلز', '🎬']);
    const tabA = t => `<a href="#/${t[0]}" class="${t[0] === tab ? 'on' : ''}"><i>${t[2]}</i>${t[1]}</a>`;
    let tabsHtml;
    if (S.timeline) {
      const mid = Math.ceil(base.length / 2), TL = base.slice(0, mid), TR = base.slice(mid);
      const homeA = `<a href="#/home" class="hm${tab === 'home' ? ' on' : ''}"><i>🏠</i>الرئيسية</a>`;
      tabsHtml = TL.map(tabA).join('') + homeA + TR.map(tabA).join('');
    } else tabsHtml = base.map(tabA).join('');
    $app.innerHTML = `<header class="top">${back ? `<a class="back" href="${back}" aria-label="رجوع">‹</a>` : logoMark}<div class="ttl"><b>${esc(title)}</b><span>${esc(c.name)}</span></div>
      <a class="ghost qb" href="#/quiz" aria-label="اختبار المستوى" title="اختبار المستوى">🎯</a>${ADM && ADM.currentUser ? `<button class="ghost admb" id="admb" aria-label="لوحة المشرف" title="لوحة المشرف"><i>⚙</i><span class="dot${CFG && CFG.studentsCanPost ? ' on' : ''}"></span></button>` : ''}<button class="ghost" id="more" aria-label="القائمة">⋮</button></header>
      ${ADM && ADM.currentUser ? adminPanel() : ''}
      <main class="page">${installBar(tab)}${body}</main>
      <nav class="tabs">${tabsHtml}</nav>
      <div id="menu" class="menu" hidden>${deferredInstall ? '<button class="btn small" id="inst">تثبيت التطبيق</button>' : ''}<a class="btn small alt" href="${LINKS.telegram}" target="_blank" rel="noopener">قناة التليجرام</a>${ADM && ADM.currentUser ? '<span class="muted small pad">مسجل كمشرف ✓</span>' : '<button class="btn small alt" data-admlogin="1">دخول المشرف</button>'}${ADM && ADM.currentUser ? '<button class="btn small alt" id="codesbtn">إدارة الأكواد</button>' : ''}${ADM && ADM.currentUser ? '<button class="btn small alt" id="resbtn">نتائج الطلبة</button>' : ''}<button class="btn small alt" id="out">تسجيل الخروج</button></div>`;
    document.getElementById('more').onclick = () => { const m = document.getElementById('menu'); m.hidden = !m.hidden; };
    const ab = document.getElementById('admb');
    if (ab) {
      const pop = document.getElementById('admpop');
      if (ADMPOP) pop.hidden = false;
      ab.onclick = () => { pop.hidden = !pop.hidden; ADMPOP = !pop.hidden; };
      wireAdmin();
      if (!CFG) loadCfg().then(() => { const d = document.querySelector('#admb .dot'); if (d) d.classList.toggle('on', !!(CFG && CFG.studentsCanPost)); }).catch(() => {});
    }
    document.getElementById('out').onclick = () => { store.del(K.course); store.del('ec.access'); location.hash = ''; render(); };
    const cb = document.getElementById('codesbtn'); if (cb) cb.onclick = () => { document.getElementById('menu').hidden = true; codesOverlay(); };
    const rb = document.getElementById('resbtn'); if (rb) rb.onclick = () => { document.getElementById('menu').hidden = true; resultsOverlay(); };
    const i = document.getElementById('inst'); if (i) i.onclick = async () => { deferredInstall.prompt(); deferredInstall = null; render(); };
    const i2 = document.getElementById('inst2'); if (i2) i2.onclick = async () => { deferredInstall.prompt(); deferredInstall = null; render(); };
    window.scrollTo(0, 0);
  }

  const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  function installBar(tab) {
    if ((tab !== 'lessons' && tab !== 'home') || standalone()) return '';
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const st = 'style="background:#f4b400;color:#14213d;border-radius:14px;padding:10px 14px;margin:0 0 12px;font-weight:700;display:flex;gap:10px;align-items:center;justify-content:space-between"';
    if (deferredInstall) return `<div ${st}><span>📲 ثبّت التطبيق على موبايلك</span><button class="btn small" id="inst2" style="background:#14213d;color:#fff">ثبّت التطبيق</button></div>`;
    return `<div ${st}><span>📲 ثبّت التطبيق: ${ios ? "من سفاري دوس زر المشاركة ثم 'إضافة إلى الشاشة الرئيسية'" : "من قائمة المتصفح ⋮ اختار 'تثبيت التطبيق' أو 'إضافة إلى الشاشة الرئيسية'"}</span></div>`;
  }
  const FBP = 'projects/english-corner-comments/databases/(default)/documents', FB = 'https://firestore.googleapis.com/v1/' + FBP;
  const safe = k => String(k).replace(/[^A-Za-z0-9]/g, '_');
  const liked = k => store.get('ec.like.' + k) === '1';
  let LC = null, ADM = null, paintT = 0, ADMPOP = false, lastRoute = '';
  async function fq(q, tok) { const r = await fetch(FB + ':runQuery', { method: 'POST', headers: tok ? { Authorization: 'Bearer ' + tok } : {}, body: JSON.stringify({ structuredQuery: q }) }); if (!r.ok) throw new Error(r.status); return (await r.json()).filter(x => x.document).map(x => x.document); }
  async function loadLikes(force) { if (LC && !force) return LC; const d = await fq({ from: [{ collectionId: 'likes' }], limit: 500 }); LC = {}; d.forEach(x => { LC[x.name.split('/').pop()] = +(x.fields.n.integerValue || 0); }); return LC; }
  function paintLikes() { document.querySelectorAll('.soc').forEach(s => { const n = LC && LC[s.dataset.k]; const b = s.querySelector('.lc'); if (b) b.textContent = n > 0 ? n : ''; }); }
  function likeBtn(k) { k = safe(k); clearTimeout(paintT); paintT = setTimeout(() => { loadLikes().then(paintLikes).catch(() => {}); }, 60);
    return `<div class="soc" data-k="${k}"><button type="button" class="likebtn${liked(k) ? ' on' : ''}" data-like="${k}" aria-pressed="${liked(k)}">${liked(k) ? '❤️' : '🤍'} <span>${liked(k) ? 'عجبني' : 'أعجبني'}</span> <b class="lc"></b></button><button type="button" class="likebtn cmbtn" data-cm="${k}">💬 تعليقات</button><div class="cbox" hidden></div></div>`; }
  async function adminInit(popup) {
    if (ADM) return ADM;
    const cfg = { apiKey: 'AIzaSyBl9FIU0NfLdx9jMWUrCjCvlOzTm8dpVl0', authDomain: 'english-corner-comments.firebaseapp.com', projectId: 'english-corner-comments', appId: '1:251725873911:web:2b7e6f43897c55472ec9f2' };
    const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
    const [A, Au] = await Promise.all([import(V + 'firebase-app.js'), import(V + 'firebase-auth.js')]);
    const auth = Au.getAuth(A.initializeApp(cfg));
    const first = await new Promise(res => { let done = false; const un = Au.onAuthStateChanged(auth, u => { if (done) return; done = true; un(); res(u); }); setTimeout(() => { if (!done) { done = true; res(auth.currentUser); } }, 3000); });
    if (!first && popup) await Au.signInWithPopup(auth, new Au.GoogleAuthProvider());
    if (!auth.currentUser) { Au.onAuthStateChanged(auth, u => { if (u && !ADM) { ADM = auth; store.set('ec.admin', '1'); render(); } }); return null; }
    ADM = auth; store.set('ec.admin', '1'); return ADM;
  }
  async function loadComments(box) {
    const k = box.parentNode.dataset.k; let d;
    try { d = await fq({ from: [{ collectionId: 'comments' }], where: { compositeFilter: { op: 'AND', filters: [{ fieldFilter: { field: { fieldPath: 'item' }, op: 'GREATER_THAN_OR_EQUAL', value: { stringValue: k } } }, { fieldFilter: { field: { fieldPath: 'item' }, op: 'LESS_THAN_OR_EQUAL', value: { stringValue: k + '￿' } } }] } }, limit: 500 }); } catch (e) { box.querySelector('.clist').innerHTML = '<p class="muted">مش قادر أحمّل التعليقات دلوقتي.</p>'; return; }
    const adm = ADM && ADM.currentUser, cid = x => x.name.split('/').pop();
    const reps = {}, tops = d.filter(x => x.fields.item.stringValue === k);
    d.forEach(x => { const it = x.fields.item.stringValue; if (it.startsWith(k + '/')) (reps[it.slice(k.length + 1)] = reps[it.slice(k.length + 1)] || []).push(x); });
    const srt = (a, b) => (a.fields.ts.timestampValue > b.fields.ts.timestampValue ? 1 : -1); tops.sort(srt); Object.values(reps).forEach(a => a.sort(srt));
    const one = (x, rep) => { const i = cid(x), lk = 'cm' + i; return `<div class="cm${rep ? ' rpl' : ''}"><b>${esc(x.fields.name.stringValue)}</b> <small>${new Date(x.fields.ts.timestampValue).toLocaleDateString('ar-EG')}</small>${adm ? `<button type="button" class="kebab cmk" data-kb="1" aria-label="خيارات التعليق">⋮</button><div class="kmenu" hidden><button type="button" class="kmi" data-del="${i}">مسح</button></div>` : ''}<p>${esc(x.fields.text.stringValue)}</p><button type="button" class="clike${liked(lk) ? ' on' : ''}" data-clike="${i}" aria-pressed="${liked(lk)}">${liked(lk) ? '❤️' : '🤍'} <b class="clc"></b></button> ${rep ? '' : `<a class="link rrep" data-rep="${i}">رد</a>`}${(reps[i] || []).map(r => one(r, true)).join('')}</div>`; };
    box.querySelector('.clist').innerHTML = tops.length ? tops.map(x => one(x, false)).join('') : '<p class="muted">لسه مفيش تعليقات. كن أول واحد 🌻</p>';
    loadLikes().then(() => { box.querySelectorAll('.clike').forEach(b => { const n = LC && LC['cm' + b.dataset.clike]; const c = b.querySelector('.clc'); if (c) c.textContent = n > 0 ? n : ''; }); }).catch(() => {});
    const b = box.parentNode.querySelector('.cmbtn'); if (b) b.textContent = '💬 تعليقات' + (d.length ? ' (' + d.length + ')' : '');
  }
  document.addEventListener('click', async e => {
    const t = e.target, lb = t.closest && t.closest('[data-like]'), cb = t.closest && t.closest('[data-cm]'), sd = t.closest && t.closest('[data-send]'), dl = t.closest && t.closest('[data-del]'), ad = t.closest && t.closest('[data-admin]'), rp = t.closest && t.closest('[data-rep]'), rs = t.closest && t.closest('[data-rsend]'), cl = t.closest && t.closest('[data-clike]'), pd = t.closest && t.closest('[data-pdel]'), op = t.closest && t.closest('[data-open]'), al = t.closest && t.closest('[data-admlogin]');
    const kb = t.closest && t.closest('[data-kb]');
    if (kb) { const m = kb.parentNode.querySelector('.kmenu'); if (m) { document.querySelectorAll('.kmenu').forEach(x => { if (x !== m) x.hidden = true; }); m.hidden = !m.hidden; } return; }
    if (op) { openMedia(op.dataset.open, op.dataset.kind, +op.dataset.n || 0, op.dataset.name || ''); return; }
    if (pd) { if (!confirm('تمسح البوست ده؟')) return; try { const tok = await ADM.currentUser.getIdToken(); const r = await fetch(FB + '/posts/' + pd.dataset.pdel, { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } }); if (!r.ok) throw 0; paintPosts(); } catch (x) { alert('ماتمسحش'); } return; }
    if (al) { try { await adminInit(true); render(); } catch (x) { alert('تسجيل المشرف ماكملش'); } return; }
    if (lb) { const k = lb.dataset.like, on = !liked(k); store.set('ec.like.' + k, on ? '1' : '0'); lb.classList.toggle('on', on); lb.setAttribute('aria-pressed', on);
      LC = LC || {}; LC[k] = Math.max(0, (LC[k] || 0) + (on ? 1 : -1)); lb.innerHTML = (on ? '❤️' : '🤍') + ' <span>' + (on ? 'عجبني' : 'أعجبني') + '</span> <b class="lc">' + (LC[k] > 0 ? LC[k] : '') + '</b>';
      fetch('https://firestore.googleapis.com/v1/projects/english-corner-comments/databases/(default)/documents:commit', { method: 'POST', body: JSON.stringify({ writes: [{ transform: { document: FBP + '/likes/' + k, fieldTransforms: [{ fieldPath: 'n', increment: { integerValue: on ? 1 : -1 } }] } }] }) }).then(r => { if (!r.ok) throw 0; }).catch(() => {}); return; }
    if (cb) { const box = cb.parentNode.querySelector('.cbox'); if (!box.hidden) { box.hidden = true; return; } box.hidden = false;
      if (!box.dataset.ready) { box.dataset.ready = 1; box.innerHTML = `<div class="clist"><p class="muted">بحمّل…</p></div><input class="cname" maxlength="40" placeholder="اسمك" value="${esc(store.get('ec.name') || '')}"><textarea class="ctext" maxlength="500" rows="2" placeholder="اكتب تعليقك…"></textarea><button type="button" class="likebtn" data-send="1">إرسال</button> <a class="link adm" data-admin="1">مشرف</a>`; if (store.get('ec.admin') === '1') { try { await adminInit(false); } catch (x) {} } }
      loadComments(box); return; }
    if (sd) { const box = sd.closest('.cbox'), k = box.parentNode.dataset.k, nm = box.querySelector('.cname').value.trim(), tx = box.querySelector('.ctext').value.trim(); if (!nm || !tx) { alert('اكتب اسمك وتعليقك'); return; }
      if (Date.now() - (+store.get('ec.lastc') || 0) < 10000) { alert('استنى ثواني قبل التعليق الجاي'); return; }
      sd.disabled = true; store.set('ec.name', nm);
      try { const r = await fetch(FB + '/comments', { method: 'POST', body: JSON.stringify({ fields: { item: { stringValue: k }, name: { stringValue: nm }, text: { stringValue: tx }, ts: { timestampValue: new Date().toISOString() } } }) }); if (!r.ok) throw 0; store.set('ec.lastc', Date.now()); box.querySelector('.ctext').value = ''; await loadComments(box); } catch (x) { alert('التعليق ماتبعتش، جرب تاني'); }
      sd.disabled = false; return; }
    if (rp) { const cm = rp.closest('.cm'), old = cm.querySelector(':scope > .rbox'); if (old) { old.remove(); return; }
      const nm = (rp.closest('.cbox').querySelector('.cname') || {}).value || '';
      const rb = document.createElement('div'); rb.className = 'rbox';
      rb.innerHTML = `<input class="rname" maxlength="40" placeholder="اسمك" value="${esc(nm)}"><textarea class="rtext" maxlength="500" rows="2" placeholder="ردك…"></textarea><button type="button" class="likebtn" data-rsend="${rp.dataset.rep}">إرسال الرد</button>`;
      cm.appendChild(rb); rb.querySelector('.rtext').focus(); return; }
    if (rs) { const box = rs.closest('.cbox'), k = box.parentNode.dataset.k, rb = rs.closest('.rbox'), nm = rb.querySelector('.rname').value.trim(), tx = rb.querySelector('.rtext').value.trim();
      if (!nm || !tx) { alert('اكتب اسمك وردك'); return; }
      if (Date.now() - (+store.get('ec.lastc') || 0) < 10000) { alert('استنى ثواني قبل التعليق الجاي'); return; }
      rs.disabled = true; store.set('ec.name', nm);
      try { const r = await fetch(FB + '/comments', { method: 'POST', body: JSON.stringify({ fields: { item: { stringValue: k + '/' + rs.dataset.rsend }, name: { stringValue: nm }, text: { stringValue: tx }, ts: { timestampValue: new Date().toISOString() } } }) }); if (!r.ok) throw 0; store.set('ec.lastc', Date.now()); await loadComments(box); } catch (x) { alert('الرد ماتبعتش، جرب تاني'); }
      rs.disabled = false; return; }
    if (cl) { const k = 'cm' + cl.dataset.clike, on = !liked(k); store.set('ec.like.' + k, on ? '1' : '0'); cl.classList.toggle('on', on); cl.setAttribute('aria-pressed', on);
      LC = LC || {}; LC[k] = Math.max(0, (LC[k] || 0) + (on ? 1 : -1));
      cl.innerHTML = (on ? '❤️' : '🤍') + ' <b class="clc">' + (LC[k] > 0 ? LC[k] : '') + '</b>';
      fetch('https://firestore.googleapis.com/v1/projects/english-corner-comments/databases/(default)/documents:commit', { method: 'POST', body: JSON.stringify({ writes: [{ transform: { document: FBP + '/likes/' + k, fieldTransforms: [{ fieldPath: 'n', increment: { integerValue: on ? 1 : -1 } }] } }] }) }).then(r => { if (!r.ok) throw 0; }).catch(() => {}); return; }
    if (dl) { if (!confirm('تمسح التعليق ده؟')) return; try { const tok = await ADM.currentUser.getIdToken(); const r = await fetch(FB + '/comments/' + dl.dataset.del, { method: 'DELETE', headers: { Authorization: 'Bearer ' + tok } }); if (!r.ok) throw 0; loadComments(dl.closest('.cbox')); } catch (x) { alert('ماتمسحش'); } return; }
    if (ad) { try { await adminInit(true); loadComments(ad.closest('.cbox')); } catch (x) { alert('تسجيل المشرف ماكملش'); } }
  });
  const qscore = n => { const s = store.get('ec.qz.' + n); return s === null ? null : +s; };
  const score = n => { const s = store.get(K.hw(n)); return s === null ? null : +s; };

  function lessonsView() {
    if (!course().lessons) return shell('lessons', 'الدروس', `<div class="card empty">${logoMark}<h2>الدروس قريبًا</h2><p>دروس كورس STEP هتتضاف هنا. في الوقت ده تقدر تتابع المقالات من تبويب "المقالات".</p></div>`);
    shell('lessons', 'الدروس', LESSONS.map(l => `<a class="card row" href="#/lesson/${l.id}"><span class="num">${l.id}</span><span class="grow"><b dir="ltr" class="en">${esc(l.t)}</b><small>${esc(l.ar)}</small></span>${score(l.id) !== null ? '<span class="badge">✓</span>' : ''}<span class="chev">›</span></a>`).join(''));
  }

  function lessonView(id) {
    const l = LESSONS.find(x => x.id === +id); if (!l) return lessonsView();
    const q = l.quiz.map(i => QUIZZES[i]);
    const body = `<div class="card"><h2 dir="ltr" class="en">${esc(l.t)}</h2><p class="muted">${esc(l.ar)}</p>${likeBtn('lesson' + l.id)}</div>
      ${l.audios ? l.audios.map(x => `<div class="card player"><div class="phead">${logoMark}<div><b>الدرس الصوتي ${esc(x[0])}</b><small>The English Corner</small></div></div><audio controls preload="auto" src="${x[1]}"></audio><div class="abuf" hidden></div><div class="speed" role="group" aria-label="السرعة">${[1, 1.25, 1.5].map(s => `<button type="button" class="sp${s === 1 ? ' on' : ''}" data-s="${s}">${s}x</button>`).join('')}</div></div>`).join('') : '<div class="card"><h3>🎧 الدرس الصوتي</h3><p class="muted">قريبًا.</p></div>'}
      ${l.videos.map(v => `<div class="card"><h3>🎬 ${esc(v[0])}</h3><div class="vid"><video controls playsinline preload="metadata" src="${v[1]}" title="${esc(v[0])}"></video></div></div>`).join('')}
      <a class="card row" href="#/pdf/${l.id}"><span class="num">📄</span><span class="grow"><b>ملخص الدرس (PDF)</b><small>للمذاكرة والمراجعة</small></span><span class="chev">›</span></a>
      <a class="card row" href="#/hw/${l.id}"><span class="num">📝</span><span class="grow"><b>واجب الدرس</b><small>${esc(l.hwTitle)}${score(l.id) !== null ? ' • أفضل نتيجة ' + score(l.id) + '/' + l.hw.length : ''}</small></span><span class="chev">›</span></a>
      ${q.map(z => `<a class="card row" href="#/qz/${QUIZZES.indexOf(z) + 1}"><span class="num">✅</span><span class="grow"><b>${esc(z.t)}</b><small>جاوب وشوف نتيجتك</small></span><span class="chev">›</span></a>`).join('')}`;
    shell('lessons', l.t, body, '#/lessons');
    document.querySelectorAll('.player').forEach(p => {
      const au = p.querySelector('audio'), bf = p.querySelector('.abuf'); if (!au || !bf) return;
      const show = m => { bf.hidden = !m; bf.textContent = m || ''; };
      let t = null;
      const retry = () => { const at = au.currentTime, pl = !au.paused; au.src = au.getAttribute('src'); au.load(); au.addEventListener('loadedmetadata', function f() { au.removeEventListener('loadedmetadata', f); try { au.currentTime = at; } catch (e) {} if (pl) au.play().catch(() => {}); }); };
      au.addEventListener('waiting', () => { show('⏳ جاري التحميل... النت بطيء شوية'); clearTimeout(t); t = setTimeout(() => { if (au.readyState < 3 && !au.paused) retry(); }, 15000); });
      ['playing', 'canplay', 'pause', 'ended'].forEach(ev => au.addEventListener(ev, () => { clearTimeout(t); if (ev === 'playing' || ev === 'canplay' || ev === 'ended') show(''); }));
      au.addEventListener('error', () => { show('تعذّر التشغيل. جاري المحاولة تاني...'); setTimeout(retry, 2000); });
    });
    document.querySelectorAll('.player').forEach(p => { const au = p.querySelector('audio'); p.querySelectorAll('.sp').forEach(b => b.onclick = () => { au.playbackRate = +b.dataset.s; p.querySelectorAll('.sp').forEach(x => x.classList.toggle('on', x === b)); }); });
  }

  const LEVELS = [['1', '🎯', 'اختبار تحديد المستوى', '٢٥ سؤال · اعرف مستواك'], ['2', '📘', 'اختبار المستوى المتوسط', '٢٥ سؤال · مستوى أعلى شوية'], ['3', '📕', 'اختبار المستوى المتقدم', '٢٥ سؤال · أصعب مستوى']];
  const quizListHtml = () => LEVELS.map(x => `<a class="card row" href="#/quiz/${x[0]}"><span class="num">${x[1]}</span><span class="grow"><b>${x[2]}</b><small>${x[3]}</small></span><span class="chev">›</span></a>`).join('');
  function quizPickView() {
    shell('quiz', 'الاختبارات', `<p class="muted pad">اختار الاختبار اللي يناسبك. كل اختبار ٢٥ سؤال، والنتيجة تظهر في الآخر.</p>` + quizListHtml(), '#/home');
  }
  function quizzesView() {
    shell('quizzes', 'الكويزات', `<p class="muted pad">جاوب وشوف نتيجتك فورًا. بتتحفظ أفضل نتيجة.</p>` + quizListHtml() + QUIZZES.map((z, n) => `<a class="card row" href="#/qz/${n + 1}"><span class="num">✅</span><span class="grow"><b>${esc(z.t)}</b></span>${qscore(n + 1) !== null ? `<span class="badge">${qscore(n + 1)}/5</span>` : ''}<span class="chev">›</span></a>`).join(''));
  }

  function homeworkView() {
    shell('homework', 'الواجبات', LESSONS.map(l => `<a class="card row" href="#/hw/${l.id}"><span class="num">${l.id}</span><span class="grow"><b>${esc(l.hwTitle)}</b><small dir="ltr" class="en">${esc(l.t)}</small></span>${score(l.id) !== null ? `<span class="badge">${score(l.id)}/${l.hw.length}</span>` : ''}<span class="chev">›</span></a>`).join(''));
  }

  function testView(id, kind) {
    const l0 = LESSONS.find(x => x.id === +id); if (!l0) return kind === 'qz' ? quizzesView() : homeworkView();
    const isQ = kind === 'qz'; const items = isQ ? QUIZQ[id - 1] : l0.hw; const sk = isQ ? ('ec.qz.' + id) : K.hw(id);
    const l = { id: l0.id, hw: items, hwTitle: isQ ? QUIZZES[id - 1].t : l0.hwTitle, hwNote: isQ ? 'اختار إجابة لكل سؤال وبعدين دوس "شوف النتيجة".' : l0.hwNote };
    const ans = {};
    const body = `<div class="card"><p>${esc(l.hwNote)}</p></div>` + l.hw.map((q, i) => `<div class="card q" data-i="${i}"><p class="qp" dir="auto">${i + 1}. ${esc(q[0])}</p><div class="opts" dir="auto">${q[1].map((o, j) => `<button type="button" class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div></div>`).join('') +
      `<button class="btn" id="chk">شوف النتيجة</button><div id="res"></div>`;
    shell(isQ ? 'quizzes' : 'homework', l.hwTitle, body + '', isQ ? '#/quizzes' : '#/lesson/' + l.id);
    document.querySelectorAll('.q').forEach(el => el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      el.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); ans[el.dataset.i] = +b.dataset.j;
    }));
    document.getElementById('chk').onclick = () => {
      let s = 0;
      document.querySelectorAll('.q').forEach(el => {
        const i = +el.dataset.i, q = l.hw[i];
        el.querySelectorAll('.opt').forEach((b, j) => { b.classList.remove('ok', 'bad'); if (j === q[2]) b.classList.add('ok'); else if (ans[i] === j) b.classList.add('bad'); });
        if (ans[i] === q[2]) s++;
      });
      const prev = store.get(sk); const best = Math.max(s, prev === null ? 0 : +prev); store.set(sk, best);
      const msg = s === l.hw.length ? 'ممتاز! كله صح 🌻' : s >= l.hw.length / 2 ? 'كويس! راجع الغلط وجرب تاني.' : 'راجع الدرس وجرب تاني.';
      document.getElementById('res').innerHTML = `<div class="card result"><b>${s} / ${l.hw.length}</b><p>${msg}</p><a class="btn alt" href="#/${isQ ? 'qz' : 'hw'}/${l.id}" onclick="setTimeout(()=>location.reload(),0)">حاول تاني</a></div>`;
      document.getElementById('res').scrollIntoView({ behavior: 'smooth' });
    };
  }

  function hwView(id) { testView(id, 'hw'); }
  function qzView(id) { testView(id, 'qz'); }

  function feedView() {
    shell('feed', 'المقالات', ARTICLES.map((a, k) => `<article class="card post"><div class="meta"><span class="chip">${esc(a.n)}</span><time>${esc(a.date)}</time></div><h2>${esc(a.t)}</h2>
      <div class="imgs">${a.imgs.map(i => `<img loading="lazy" src="${i}" alt="${esc(a.t)}">`).join('')}</div>
      <details class="atext"><summary class="link">اقرأ المقال كنص</summary><div class="artxt">${esc(a.text).replace(/\n/g, '<br>')}</div></details>${likeBtn('art' + k)}</article>`).join('') +
      `<a class="card row" href="${LINKS.telegram}" target="_blank" rel="noopener"><span class="num">✈️</span><span class="grow"><b>تابع قناة التليجرام</b><small>دروس ونصائح وكويزات جديدة</small></span><span class="chev">›</span></a>`);
  }

  function pdfView(id) {
    const l = LESSONS.find(x => x.id === +id); if (!l) return lessonsView();
    const n = PDFPAGES[id - 1];
    const body = Array.from({ length: n }, (_, i) => `<img class="pdfp" loading="lazy" src="s${id}-${i + 1}.jpg" alt="ملخص ${esc(l.t)} صفحة ${i + 1}">`).join('');
    shell('lessons', 'ملخص: ' + l.t, `<p class="muted pad">كبّر الصفحة بصباعين للقراءة.</p>` + body, '#/lesson/' + l.id);
  }

  function tipsView() {
    shell('tips', 'نصائح سريعة', `<p class="muted pad">كروت نصائح سريعة. اضغط على الصورة لتكبيرها.</p><div class="imgs">` + TIPS.map(t => `<div class="card"><h3 dir="ltr" class="en">💡 ${esc(t[0])}</h3><a href="${t[1]}" target="_blank" rel="noopener"><img loading="lazy" src="${t[1]}" alt="${esc(t[0])}"></a>${likeBtn('tip:' + t[1])}</div>`).join('') + `</div>`);
  }
  function reelsView() {
    shell('reels', 'ريلز وفيديوهات قصيرة', `<p class="muted pad">فيديوهات قصيرة بتشرح قاعدة في دقيقة.</p>` + REELS.map(v => `<div class="card"><h3>🎬 ${esc(v[0])}</h3><div class="vid shortv"><video controls playsinline preload="metadata" src="${v[1]}" title="${esc(v[0])}"></video></div>${likeBtn('reel:' + v[1])}</div>`).join(''));
  }


  // ================= timeline (home) =================
  let CFG = null, PEND = null;
  const fmtDate = ts => { try { const d = new Date(ts); return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
  const linkify = s => esc(s).replace(/(https?:\/\/[^\s<]+)/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`).replace(/\n/g, '<br>');
  const unb64 = s => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };
  const b64 = buf => { const u = new Uint8Array(buf); let s = ''; const CH = 0x8000; for (let i = 0; i < u.length; i += CH) s += String.fromCharCode.apply(null, u.subarray(i, i + CH)); return btoa(s); };
  const canPost = () => !!(ADM && ADM.currentUser) || !!(CFG && CFG.studentsCanPost);
  async function loadCfg(force) {
    if (CFG && !force) return CFG;
    try { const r = await fetch(FB + '/config/app', { cache: 'no-store' }); if (r.ok) { const d = await r.json(); CFG = { studentsCanPost: !!(d.fields && d.fields.studentsCanPost && d.fields.studentsCanPost.booleanValue) }; } } catch (e) {}
    CFG = CFG || { studentsCanPost: false }; return CFG;
  }
  async function setFlag(v) {
    const tok = await ADM.currentUser.getIdToken();
    const r = await fetch(FB + '/config/app?updateMask.fieldPaths=studentsCanPost', { method: 'PATCH', headers: { Authorization: 'Bearer ' + tok }, body: JSON.stringify({ fields: { studentsCanPost: { booleanValue: v } } }) });
    if (!r.ok) throw new Error('flag ' + r.status);
    CFG = { studentsCanPost: v };
  }
  function adminPanel() {
    return `<div class="admpop" id="admpop" hidden><div class="admph"><b>لوحة المشرف</b><span class="muted small">${CFG && CFG.studentsCanPost ? 'الطلبة بينشروا' : 'النشر للطلبة مقفول'}</span></div>
      <button type="button" class="pbtn${CFG && CFG.studentsCanPost ? '' : ' pub'}" id="flagbtn">${CFG && CFG.studentsCanPost ? 'اقفل نشر الطلبة' : 'افتح نشر الطلبة'}</button></div>`;
  }
  function wireAdmin() {
    const b = document.getElementById('flagbtn'); if (!b) return;
    b.onclick = async () => {
      b.disabled = true; const was = !!(CFG && CFG.studentsCanPost); b.textContent = 'بلح…';
      try { await setFlag(!was); render(); } catch (e) { b.disabled = false; alert('الزرار مامشيش، جرّب تاني'); }
    };
  }
  function composer() {
    const adm = !!(ADM && ADM.currentUser);
    return `<div class="card comp" id="comp">${adm ? '' : `<input id="pname" class="pname" maxlength="40" placeholder="اسمك" value="${esc(store.get('ec.name') || '')}">`}<textarea id="ptext" rows="3" maxlength="2000" placeholder="${adm ? 'اكتب حاجة لطلابك…' : 'اكتب حاجة…'}"></textarea>
      <div class="prow"><button type="button" class="pbtn" id="patt" aria-expanded="false" aria-controls="pattmenu">📎 إرفاق</button><button type="button" class="pbtn pub" id="ppub">نشر</button></div>
      <div id="pattmenu" class="attmenu" hidden>
        <button type="button" data-att="image">📷 صورة</button><button type="button" data-att="video">🎬 فيديو</button><button type="button" data-att="file">📎 ملف</button><button type="button" data-att="link">🔗 لينك</button>
      </div>
      <div id="plinkbox" hidden><input id="purl" dir="ltr" inputmode="url" placeholder="https://…"><input id="ptitle" maxlength="90" placeholder="عنوان اللينك (اختياري)"></div>
      <div id="pprev"></div><div id="pstat" class="muted small"></div>
      <input type="file" id="fimg" accept="image/*" hidden><input type="file" id="fvid" accept="video/*" hidden><input type="file" id="ffile" hidden></div>`;
  }
  function paintPend() {
    const box = document.getElementById('pprev'); if (!box) return;
    box.innerHTML = !PEND ? '' : (PEND.type === 'file'
      ? `<div class="prev fileprev"><span>📎 ${esc(PEND.name)}</span><small>${sz(PEND.size)}</small><button type="button" id="pclear" aria-label="شيل">✕</button></div>`
      : `<div class="prev"><img src="${PEND.thumb}" alt=""><button type="button" id="pclear" aria-label="شيل">✕</button></div>`);
    const c = document.getElementById('pclear'); if (c) c.onclick = () => { PEND = null; paintPend(); const s = document.getElementById('pstat'); if (s) s.textContent = ''; };
  }
  async function prepImage(file) {
    const bmp = await createImageBitmap(file);
    const mk = (max, q) => { const sc = Math.min(1, max / Math.max(bmp.width, bmp.height)); const c = document.createElement('canvas'); c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', q); };
    const full = mk(1280, 0.72);
    return { thumb: mk(520, 0.6), full, w: bmp.width, h: bmp.height, kb: Math.round(full.length / 1365) };
  }
  async function prepVideo(file) {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video'); v.src = url; v.muted = true; v.playsInline = true; v.preload = 'auto';
    await new Promise((res, rej) => { v.onloadeddata = res; v.onerror = rej; setTimeout(res, 6000); });
    try { v.currentTime = Math.min(0.15, (v.duration || 1) / 3); } catch (e) {}
    await new Promise(res => { v.onseeked = res; setTimeout(res, 1500); });
    const sc = Math.min(1, 520 / Math.max(v.videoWidth || 720, v.videoHeight || 720));
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round((v.videoWidth || 720) * sc)); c.height = Math.max(1, Math.round((v.videoHeight || 720) * sc));
    try { c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); } catch (e) {}
    const thumb = c.toDataURL('image/jpeg', 0.6);
    try { URL.revokeObjectURL(url); } catch (e) {}
    return { thumb, dur: Math.round(v.duration || 0), mb: Math.round(file.size / 1048576) };
  }
  async function uploadChunks(id, file, tok) {
    const CHUNK = 600 * 1024; let i = 0;
    for (let off = 0; off < file.size; off += CHUNK, i++) {
      const buf = await file.slice(off, off + CHUNK).arrayBuffer();
      const r = await fetch(FB + '/posts/' + id + '/media/c' + i + '?updateMask.fieldPaths=data', { method: 'PATCH', headers: tok ? { Authorization: 'Bearer ' + tok } : {}, body: JSON.stringify({ fields: { data: { stringValue: b64(buf) } } }) });
      if (!r.ok) throw new Error('chunk ' + r.status);
    }
    return i;
  }
  async function publish() {
    const st = m => { const s = document.getElementById('pstat'); if (s) s.textContent = m; };
    const btn = document.getElementById('ppub'); if (btn) btn.disabled = true;
    const fail = m => { st(m); if (btn) btn.disabled = false; };
    try {
      const adm = ADM && ADM.currentUser;
      const nmEl = document.getElementById('pname');
      const nm = adm ? 'Mr. Ali Hamdan' : ((nmEl && nmEl.value) || '').trim();
      if (!adm && !nm) return fail('اكتب اسمك الأول');
      const tok = adm ? await adm.getIdToken() : '';
      const H = tok ? { Authorization: 'Bearer ' + tok } : {};
      if (!adm) store.set('ec.name', nm);
      const text = (document.getElementById('ptext').value || '').trim();
      const lb = document.getElementById('plinkbox');
      const url = lb && !lb.hidden ? (document.getElementById('purl').value || '').trim() : '';
      if (url && !/^https?:\/\/\S+$/i.test(url)) return fail('اللينك لازم يبدأ بـ http');
      let type = 'text', extra = {};
      if (PEND && PEND.type === 'image') { type = 'image'; extra = { thumb: { stringValue: PEND.thumb }, w: { integerValue: PEND.w }, h: { integerValue: PEND.h } }; }
      else if (PEND && PEND.type === 'video') { type = 'video'; extra = { thumb: { stringValue: PEND.thumb }, chunks: { integerValue: 0 }, dur: { integerValue: PEND.dur || 0 } }; }
      else if (PEND && PEND.type === 'file') { type = 'file'; extra = { fname: { stringValue: PEND.name }, fsize: { integerValue: PEND.size }, chunks: { integerValue: 0 } }; }
      else if (url) { const ttl = (document.getElementById('ptitle').value || '').trim(); type = 'link'; extra = { link: { mapValue: { fields: { url: { stringValue: url }, title: { stringValue: ttl } } } } }; }
      if (!text && type === 'text') return fail('اكتب حاجة الأول');
      st('بنشر…');
      const fields = Object.assign({ type: { stringValue: type }, text: { stringValue: text }, author: { stringValue: nm }, ts: { timestampValue: new Date().toISOString() } }, extra);
      const r = await fetch(FB + '/posts', { method: 'POST', headers: H, body: JSON.stringify({ fields }) });
      if (!r.ok) throw new Error('post ' + r.status);
      const id = (await r.json()).name.split('/').pop();
      if (type === 'image') {
        const w = await fetch(FB + '/posts/' + id + '/media/full?updateMask.fieldPaths=data', { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { data: { stringValue: PEND.full } } }) });
        if (!w.ok) throw new Error('media ' + w.status);
      }
      if (type === 'file') {
        const n = await uploadChunks(id, PEND.file, tok);
        const u = await fetch(FB + '/posts/' + id + '?updateMask.fieldPaths=chunks', { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { chunks: { integerValue: n } } }) });
        if (!u.ok) throw new Error('chunks ' + u.status);
      }
      if (type === 'video') {
        const n = await uploadChunks(id, PEND.file, tok);
        const u = await fetch(FB + '/posts/' + id + '?updateMask.fieldPaths=chunks', { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { chunks: { integerValue: n } } }) });
        if (!u.ok) throw new Error('chunks ' + u.status);
      }
      PEND = null; st(''); render();
    } catch (e) { fail('النشر مامشيش، جرّب تاني'); }
  }
  function wireComp() {
    const t = document.getElementById('ptext'); if (!t) return;
    const st = m => { const s = document.getElementById('pstat'); if (s) s.textContent = m; };
    const fi = document.getElementById('fimg'), fv = document.getElementById('fvid'), ff = document.getElementById('ffile');
    const menu = document.getElementById('pattmenu'), att = document.getElementById('patt'), linkbox = document.getElementById('plinkbox');
    const shut = () => { menu.hidden = true; att.setAttribute('aria-expanded', 'false'); };
    att.onclick = () => { menu.hidden = !menu.hidden; att.setAttribute('aria-expanded', menu.hidden ? 'false' : 'true'); };
    menu.querySelectorAll('[data-att]').forEach(b => { b.onclick = () => {
      const k = b.dataset.att; shut();
      if (k === 'image') { linkbox.hidden = true; fi.click(); }
      else if (k === 'video') { linkbox.hidden = true; fv.click(); }
      else if (k === 'file') { linkbox.hidden = true; ff.click(); }
      else if (!linkbox.hidden) { linkbox.hidden = true; }
      else { linkbox.hidden = false; document.getElementById('purl').focus(); }
    }; });
    fi.onchange = async () => { const f = fi.files[0]; if (!f) return; st('بجهّز الصورة…'); try { PEND = Object.assign({ type: 'image' }, await prepImage(f)); st('الصورة جاهزة ✓'); paintPend(); } catch (e) { st('الصورة مش راضية تتحمّل'); } fi.value = ''; };
    fv.onchange = async () => { const f = fv.files[0]; if (!f) return; if (f.size > 14 * 1048576) { st('الفيديو كبير، خليه أقل من ١٤ ميجا'); fv.value = ''; return; } st('بجهّز الفيديو…'); try { PEND = Object.assign({ type: 'video', file: f }, await prepVideo(f)); st('الفيديو جاهز ✓ (' + Math.round(f.size / 1048576) + ' ميجا)'); paintPend(); } catch (e) { st('الفيديو مش راضي يتحمّل'); } fv.value = ''; };
    ff.onchange = async () => { const f = ff.files[0]; if (!f) return; if (f.size > 14 * 1048576) { st('الملف كبير، خليه أقل من ١٤ ميجا'); ff.value = ''; return; } PEND = { type: 'file', file: f, name: f.name || 'ملف', size: f.size }; linkbox.hidden = true; st('الملف جاهز ✓ (' + sz(f.size) + ')'); paintPend(); ff.value = ''; };
    document.getElementById('ppub').onclick = publish;
    paintPend();
  }
  function postCard(x) {
    const f = x.fields || {}, id = x.name.split('/').pop();
    const type = (f.type && f.type.stringValue) || 'text';
    const text = (f.text && f.text.stringValue) || '';
    const author = (f.author && f.author.stringValue) || 'Mr. Ali Hamdan';
    const ts = f.ts && f.ts.timestampValue;
    const thumb = (f.thumb && f.thumb.stringValue) || '';
    const chunks = f.chunks ? +(f.chunks.integerValue || 0) : 0;
    const lk = f.link && f.link.mapValue ? f.link.mapValue.fields : null;
    const adm = !!(ADM && ADM.currentUser);
    let media = '';
    if (type === 'image' && thumb) media = `<button type="button" class="pmedia" data-open="${id}" data-kind="image"><img loading="lazy" src="${thumb}" alt=""></button>`;
    else if (type === 'video') media = `<button type="button" class="pmedia" data-open="${id}" data-kind="video" data-n="${chunks}">${thumb ? `<img loading="lazy" src="${thumb}" alt="">` : ''}<span class="play">▶</span></button>`;
    else if (type === 'file') media = `<button type="button" class="pfile" data-open="${id}" data-kind="file" data-n="${chunks}" data-name="${esc((f.fname && f.fname.stringValue) || 'file')}"><b>📎 ${esc((f.fname && f.fname.stringValue) || 'ملف')}</b><small>${f.fsize ? sz(+(f.fsize.integerValue || 0)) + ' · تحميل' : 'تحميل'}</small></button>`;
    else if (type === 'link' && lk && lk.url) media = `<a class="plink" href="${esc(lk.url.stringValue)}" target="_blank" rel="noopener"><b>🔗 ${esc((lk.title && lk.title.stringValue) || 'افتح اللينك')}</b><small>${esc(lk.url.stringValue)}</small></a>`;
    return `<article class="card pcard">${adm ? `<button type="button" class="kebab" data-kb="1" aria-label="خيارات البوست">⋮</button><div class="kmenu" hidden><button type="button" class="kmi" data-pdel="${id}">مسح</button></div>` : ''}<div class="phead"><b>${esc(author)}</b><time>${fmtDate(ts)}</time></div>${text ? `<p class="ptext">${linkify(text)}</p>` : ''}${media}${likeBtn('post_' + id)}</article>`;
  }
  async function paintPosts() {
    const box = document.getElementById('plist'); if (!box) return;
    let d;
    try { d = await fq({ from: [{ collectionId: 'posts' }], orderBy: [{ field: { fieldPath: 'ts' }, direction: 'DESCENDING' }], limit: 30 }); }
    catch (e) { box.innerHTML = '<div class="card"><p class="muted">مش قادر أحمّل التايم لاين دلوقتي. جرّب تاني بعد شوية.</p></div>'; return; }
    const again = document.getElementById('plist'); if (!again) return;
    again.innerHTML = d.length ? d.map(postCard).join('') : `<div class="card empty"><h2>لسه مفيش حاجة هنا</h2><p class="muted">${canPost() ? 'اكتب أول بوست من فوق 🌻' : 'أول ما مستر علي ينزل حاجة هتلاقيها هنا 🌻'}</p></div>`;
  }
  async function openMedia(id, kind, n, name) {
    const ov = document.createElement('div'); ov.className = 'ovl';
    ov.innerHTML = '<div class="ovin"><button type="button" class="ovx" aria-label="قفل">✕</button><p class="muted">بحمّل…</p></div>';
    document.body.appendChild(ov);
    ov.onclick = e => { if (e.target === ov || (e.target.classList && e.target.classList.contains('ovx'))) ov.remove(); };
    const inBox = ov.querySelector('.ovin');
    try {
      if (kind === 'image') {
        const r = await fetch(FB + '/posts/' + id + '/media/full'); if (!r.ok) throw 0;
        const d = await r.json();
        inBox.innerHTML = `<button type="button" class="ovx" aria-label="قفل">✕</button><img class="ovimg" src="${d.fields.data.stringValue}" alt="">`;
      } else if (kind === 'file') {
        const parts = [];
        for (let i = 0; i < (n || 1); i++) { const r = await fetch(FB + '/posts/' + id + '/media/c' + i); if (!r.ok) throw 0; const d = await r.json(); parts.push(unb64(d.fields.data.stringValue)); }
        const blob = new Blob(parts, { type: 'application/octet-stream' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name || 'file'; document.body.appendChild(a); a.click(); a.remove();
        ov.remove(); return;
      } else {
        const parts = [];
        for (let i = 0; i < (n || 1); i++) { const r = await fetch(FB + '/posts/' + id + '/media/c' + i); if (!r.ok) throw 0; const d = await r.json(); parts.push(unb64(d.fields.data.stringValue)); }
        const url = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
        inBox.innerHTML = `<button type="button" class="ovx" aria-label="قفل">✕</button><video class="ovvid" controls playsinline autoplay src="${url}"></video>`;
      }
    } catch (e) { inBox.innerHTML = '<button type="button" class="ovx" aria-label="قفل">✕</button><p class="muted">الميديا مش راضية تتحمّل.</p>'; }
  }
  async function homeView() {
    if (!SEC().timeline) { location.hash = '#/' + firstAllowed(); return; }
    await loadCfg(true);
    const adm = !!(ADM && ADM.currentUser);
    const top = canPost() ? composer() : (CFG && !CFG.studentsCanPost ? '<div class="card"><p class="muted small" style="margin:0">النشر مقفول دلوقتي. تقدر تقرا وتعمل لايك وتعلّق عادي 🌻</p></div>' : '');
    shell('home', 'الرئيسية', `<div id="pwrap">${top}</div><div id="plist"><div class="card"><p class="muted">بحمّل…</p></div></div><button type="button" class="fab" id="fab" aria-label="المحادثات"><span>💬</span><b class="badge" id="fabb" hidden></b></button>`);
    wireComp(); paintPosts(); wireChat();
  }

  function render() {
    if (!course()) return loginView();
    const S = SEC();
    const [, r, id] = (location.hash || '#/home').split('/');
    const okRoute = { home: S.timeline, lessons: S.lessons, lesson: S.lessons, quizzes: S.quizzes, homework: S.homework, hw: S.homework, feed: S.articles, reels: S.reels, pdf: S.lessons, tips: true, quiz: true };
    if (r && okRoute[r] === false) { location.hash = '#/' + (S.timeline ? 'home' : firstAllowed()); return; }
    if (r === 'quiz') { const raw = parseInt(id, 10);
      if (!raw) { lastRoute = r; return quizPickView(); }
      const want = Math.min(QSETS.length, Math.max(1, raw));
      if (lastRoute !== 'quiz' || want !== QID) quizStart(want); }
    lastRoute = r;
    ({ home: homeView, quiz: quizView, lessons: lessonsView, lesson: () => lessonView(id), quizzes: () => course().lessons ? quizzesView() : lessonsView(), homework: () => course().lessons ? homeworkView() : lessonsView(), hw: () => course().lessons ? hwView(id) : lessonsView(), qz: () => course().lessons ? qzView(id) : lessonsView(), feed: feedView, tips: tipsView, reels: reelsView, pdf: () => course().lessons ? pdfView(id) : lessonsView() }[r] || homeView)();
  }

  /* ---------- placement quiz ---------- */
  const QZ = [
    { q: 'I ___ a teacher.', o: ['am', 'is', 'are', 'be'], a: 0 },
    { q: 'She ___ to school every day.', o: ['go', 'goes', 'going', 'gone'], a: 1 },
    { q: '___ you like coffee?', o: ['Do', 'Does', 'Is', 'Are'], a: 0 },
    { q: 'There ___ two books on the table.', o: ['is', 'are', 'be', 'am'], a: 1 },
    { q: 'This is ___ apple.', o: ['a', 'an', 'the', 'no article'], a: 1 },
    { q: 'He ___ TV now.', o: ['watch', 'watches', 'is watching', 'watched'], a: 2 },
    { q: 'Yesterday I ___ to the market.', o: ['go', 'goes', 'went', 'gone'], a: 2 },
    { q: 'I have ___ in Cairo for five years.', o: ['live', 'lived', 'living', 'lives'], a: 1 },
    { q: 'She is ___ than her sister.', o: ['tall', 'taller', 'tallest', 'more tall'], a: 1 },
    { q: 'This is ___ book I told you about.', o: ['a', 'an', 'the', 'no article'], a: 2 },
    { q: 'If it ___ tomorrow, we will stay at home.', o: ['rain', 'rains', 'will rain', 'rained'], a: 1 },
    { q: 'He has ___ finished his homework.', o: ['yet', 'already', 'still', 'ever'], a: 1 },
    { q: 'I look forward to ___ you.', o: ['see', 'seeing', 'saw', 'seen'], a: 1 },
    { q: 'The film ___ by millions of people.', o: ['watched', 'was watched', 'is watching', 'watches'], a: 1 },
    { q: 'She said she ___ tired.', o: ['is', 'was', 'were', 'be'], a: 1 },
    { q: '___ hard, and you will succeed.', o: ['Work', 'Working', 'Worked', 'To work'], a: 0 },
    { q: "Choose the word closest in meaning to 'happy'.", o: ['sad', 'glad', 'angry', 'tired'], a: 1 },
    { q: "Choose the opposite of 'expensive'.", o: ['cheap', 'rich', 'costly', 'valuable'], a: 0 },
    { q: 'I need to ___ a decision.', o: ['do', 'make', 'take', 'give'], a: 1 },
    { q: 'He is good ___ maths.', o: ['in', 'at', 'on', 'for'], a: 1 },
    { q: 'We arrived ___ the airport at six.', o: ['to', 'at', 'in', 'on'], a: 1 },
    { q: 'Choose the correct question.', o: ['Where you are from?', 'Where are you from?', 'From where you are?', 'Where from you are?'], a: 1 },
    { q: 'Sara gets up at six. She has breakfast, then walks to school with her brother. School starts at eight. How does Sara go to school?', o: ['by bus', 'on foot', 'by car', 'by train'], a: 1 },
    { q: 'Ahmed works in a small shop. He opens it at nine and closes at seven. On Fridays he stays at home. When is the shop closed?', o: ['Friday', 'at nine', 'at seven', 'Sunday'], a: 0 },
    { q: 'By the time we arrived, the film ___.', o: ['started', 'had started', 'has started', 'starts'], a: 1 }
  ];
  const QZ2 = [
    { q: 'I ___ in Cairo since 2019.', o: ['live', 'lived', 'have lived', 'am living'], a: 2 },
    { q: "She ___ her homework yet.", o: ["didn't finish", "hasn't finished", "doesn't finish", "isn't finishing"], a: 1 },
    { q: 'We ___ dinner when the phone rang.', o: ['had', 'were having', 'have had', 'have'], a: 1 },
    { q: 'He is the ___ student in the class.', o: ['clever', 'cleverer', 'cleverest', 'most clever'], a: 2 },
    { q: 'This book is ___ than that one.', o: ['interesting', 'more interesting', 'most interesting', 'interestinger'], a: 1 },
    { q: 'You ___ see a doctor. You look ill.', o: ['should', 'could', 'might', 'would'], a: 0 },
    { q: 'If you study hard, you ___ the exam.', o: ['pass', 'will pass', 'would pass', 'passed'], a: 1 },
    { q: 'If I ___ rich, I would travel the world.', o: ['am', 'was', 'were', 'will be'], a: 2 },
    { q: 'The letter ___ yesterday.', o: ['sent', 'was sent', 'is sent', 'sends'], a: 1 },
    { q: 'English ___ in many countries.', o: ['speaks', 'is spoken', 'spoke', 'is speaking'], a: 1 },
    { q: 'The man ___ car was stolen called the police.', o: ['who', 'which', 'whose', 'whom'], a: 2 },
    { q: 'I enjoy ___ to music.', o: ['listen', 'to listen', 'listening', 'listened'], a: 2 },
    { q: 'She decided ___ a new job.', o: ['apply for', 'applying for', 'to apply for', 'applied for'], a: 2 },
    { q: 'He is interested ___ learning Spanish.', o: ['on', 'in', 'at', 'for'], a: 1 },
    { q: 'We depend ___ our parents when we are young.', o: ['on', 'in', 'at', 'of'], a: 0 },
    { q: 'Please ___ off the light before you leave.', o: ['turn', 'take', 'put', 'get'], a: 0 },
    { q: 'I ___ play football when I was young.', o: ['use to', 'used to', 'am used to', 'used'], a: 1 },
    { q: "Choose the word closest in meaning to 'difficult'.", o: ['easy', 'hard', 'simple', 'light'], a: 1 },
    { q: "Choose the opposite of 'borrow'.", o: ['lend', 'take', 'keep', 'buy'], a: 0 },
    { q: 'I need to ___ a photo of this.', o: ['do', 'take', 'make', 'give'], a: 1 },
    { q: 'Choose the correct sentence.', o: ["He don't like fish.", "He doesn't likes fish.", "He doesn't like fish.", 'He not like fish.'], a: 2 },
    { q: 'Nour studies medicine. She gets up at five, studies until noon, then works in the hospital until eight in the evening. She goes to bed at ten. How long does she work in the hospital?', o: ['four hours', 'six hours', 'eight hours', 'ten hours'], a: 2 },
    { q: 'The museum opens at nine and closes at five every day except Monday. Tickets cost 50 pounds, but students pay half. How much does a student pay?', o: ['25 pounds', '50 pounds', '75 pounds', '100 pounds'], a: 0 },
    { q: 'By next year, she ___ here for ten years.', o: ['will work', 'will have worked', 'works', 'has worked'], a: 1 },
    { q: 'He asked me where I ___.', o: ['live', 'lived', 'do live', 'living'], a: 1 }
  ];
  const QZ3 = [
    { q: 'Had I known about the traffic, I ___ earlier.', o: ['would leave', 'would have left', 'had left', 'will leave'], a: 1 },
    { q: 'Not only ___ late, but he also forgot the documents.', o: ['he was', 'was he', 'he is', 'is he'], a: 1 },
    { q: 'The committee recommended that the report ___ immediately.', o: ['is submitted', 'be submitted', 'was submitted', 'submits'], a: 1 },
    { q: "She ___ have missed the train; she left home two hours ago.", o: ["mustn't", "can't", "shouldn't", "needn't"], a: 1 },
    { q: 'The bridge ___ by the time the storm hit.', o: ['had been built', 'has been built', 'was building', 'builds'], a: 0 },
    { q: '___ in a hurry, he forgot his keys.', o: ['Being', 'Been', 'Be', 'To be'], a: 0 },
    { q: 'Having ___ the report, she sent it to her manager.', o: ['finish', 'finished', 'finishing', 'finishes'], a: 1 },
    { q: 'He denied ___ the money.', o: ['to take', 'taking', 'take', 'took'], a: 1 },
    { q: "I'd rather you ___ tell anyone.", o: ["don't", "didn't", "won't", "haven't"], a: 1 },
    { q: 'It is essential that every student ___ a copy.', o: ['has', 'have', 'had', 'having'], a: 1 },
    { q: 'The proposal is worth ___.', o: ['consider', 'considering', 'to consider', 'considered'], a: 1 },
    { q: 'He was ___ to admit his mistake.', o: ['reluctant', 'reluctance', 'reluctantly', 'relucted'], a: 0 },
    { q: "Choose the word closest in meaning to 'inevitable'.", o: ['avoidable', 'unavoidable', 'uncertain', 'unlikely'], a: 1 },
    { q: "Choose the opposite of 'scarce'.", o: ['rare', 'abundant', 'limited', 'expensive'], a: 1 },
    { q: 'The new policy will come ___ effect next month.', o: ['in', 'into', 'on', 'to'], a: 0 },
    { q: 'She takes ___ her mother; they look identical.', o: ['after', 'on', 'up', 'in'], a: 0 },
    { q: 'We need to ___ up with a solution quickly.', o: ['come', 'take', 'put', 'get'], a: 0 },
    { q: 'The company was ___ over by a larger rival.', o: ['taken', 'made', 'put', 'set'], a: 0 },
    { q: 'Choose the correct sentence.', o: ['Hardly had I sat down when the phone rang.', 'Hardly I had sat down when the phone rang.', 'Hardly had I sat down than the phone rang.', 'Hardly I sat down when the phone rang.'], a: 0 },
    { q: 'Were it not for her help, we ___ failed.', o: ['would', 'would have', 'had', 'will have'], a: 1 },
    { q: 'She said, "I will call you tomorrow." She said she ___ call me the next day.', o: ['will', 'would', 'shall', 'is'], a: 1 },
    { q: 'Although the company reported record sales, its profits fell for the third year running. Rising material costs and a costly expansion absorbed most of the revenue. What can be inferred?', o: ['The company is close to bankruptcy.', 'Higher revenue did not translate into higher profit.', 'Sales fell sharply last year.', 'Material costs are no longer a concern.'], a: 1 },
    { q: 'A study found that participants who slept fewer than six hours performed worse on memory tests than those who slept eight, regardless of age or education. Which conclusion is best supported?', o: ['Sleep quality is unrelated to memory.', 'Age is the main factor in memory loss.', 'Short sleep is associated with weaker memory performance.', 'Educated people need less sleep.'], a: 2 },
    { q: 'The manuscript, ___ was discovered in 1998, is now in the museum.', o: ['that', 'which', 'who', 'whose'], a: 1 },
    { q: 'Choose the sentence with correct word order.', o: ['Never I have seen such a sight.', 'Never have I seen such a sight.', 'Never seen have I such a sight.', 'Have I never seen such a sight.'], a: 1 }
  ];
  const QSETS = [
    { t: 'اختبار تحديد المستوى', q: QZ, bands: [
      [8, 'تأسيس', 'ابدأ من أول الكورس: الضمائر، فعل to be، والزمن الحاضر البسيط.'],
      [14, 'مبتدئ', 'إنت عارف الأساسيات. ركّز على الأزمنة والمفردات اليومية.'],
      [20, 'متوسط', 'مستوى كويس. شغّل على الأزمنة المركبة وحروف الجر والتعبيرات الشائعة.'],
      [25, 'متوسط متقدم', 'مستوى قوي. ركّز على القواعد الدقيقة والقراءة والمحادثة.']] },
    { t: 'اختبار المستوى المتوسط', q: QZ2, bands: [
      [8, 'لسه محتاج تأسيس', 'ابدأ من اختبار تحديد المستوى والدروس الأولى قبل ده.'],
      [14, 'مبتدئ', 'الأساسيات موجودة. ركّز على الأزمنة والمفردات اليومية.'],
      [20, 'متوسط', 'مستوى كويس. كمّل على الأزمنة المركبة وحروف الجر والتعبيرات.'],
      [25, 'متقدم', 'مستوى قوي. جرّب اختبار المستوى المتقدم.']] },
    { t: 'اختبار المستوى المتقدم', q: QZ3, bands: [
      [8, 'متوسط', 'لسه محتاج شغل على القواعد الدقيقة. ارجع لاختبار المستوى المتوسط.'],
      [14, 'متوسط متقدم', 'أساسك حلو. ركّز على التراكيب المتقدمة والتعبيرات الأصلية.'],
      [20, 'متقدم', 'مستوى قوي. شغّل على القراءة والتعبيرات الدقيقة.'],
      [25, 'متقدم جدًا', 'مستوى ممتاز. ركّز على القراءة والمحادثة والتعبيرات الأصلية.']] }
  ];
  let QI = 0, QS = 0, QID = 1;
  const QSET = () => QSETS[(QID || 1) - 1] || QSETS[0];
  function quizStart(id) { QID = Math.min(QSETS.length, Math.max(1, +id || 1)); QI = 0; QS = 0; }
  function quizView() {
    const set = QSET(), QZ = set.q;
    if (QI >= QZ.length) return quizResult();
    const it = QZ[QI];
    shell('quiz', set.t, `<div class="card qz"><div class="qzbar"><span>سؤال ${QI + 1} من ${QZ.length}</span><span class="muted small">${'▮'.repeat(QI + 1)}${'▯'.repeat(QZ.length - QI - 1)}</span></div>
      <p class="qq">${esc(it.q)}</p>
      <div class="opts">${it.o.map((o, i) => `<button type="button" class="opt" data-qz="${i}">${esc(o)}</button>`).join('')}</div>
      <p class="muted small" style="margin:10px 0 0">اختار إجابة واحدة. النتيجة تظهر في الآخر.</p></div>`, '#/quiz');
    document.querySelectorAll('[data-qz]').forEach(b => b.onclick = () => { if (+b.dataset.qz === it.a) QS++; QI++; render(); });
  }
  function quizResult() {
    const set = QSET(), QZ = set.q;
    const n = QS, pct = Math.round(n / QZ.length * 100);
    let lvl = '', line = '';
    for (const [max, l, ln] of set.bands) { if (n <= max) { lvl = l; line = ln; break; } }
    const ar = v => String(v).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
    const nm = (store.get('ec.name') || '').trim();
    const nmBox = nm
      ? `<p class="muted small" id="resstat">اتسجلت نتيجتك باسم ${esc(nm)} ✓</p>`
      : `<div class="resname"><label for="resname">اسمك، عشان النتيجة توصل لمستر علي</label><input id="resname" maxlength="40" placeholder="اسمك"><button type="button" class="btn small" id="ressave">احفظ نتيجتي</button><p class="muted small" id="resstat"></p></div>`;
    shell('quiz', 'نتيجة الاختبار', `<div class="card result"><b>${ar(n)} من ${ar(QZ.length)}</b>
      <p class="muted">${ar(pct)}٪ صح</p>
      <h2>مستواك: ${lvl}</h2>
      <p>${line}</p>
      ${nmBox}
      <div class="prow" style="justify-content:center"><a class="btn" href="#/lessons">ابدأ من الدروس</a><button type="button" class="btn small alt" id="qagain">أعد الاختبار</button></div></div>`, '#/quiz');
    const a = document.getElementById('qagain'); if (a) a.onclick = () => { quizStart(QID); render(); };
    if (nm) saveResult(QID, set.t, n, QZ.length);
    const rs = document.getElementById('ressave');
    if (rs) rs.onclick = () => {
      const v = (document.getElementById('resname').value || '').trim();
      const stt = document.getElementById('resstat');
      if (!v) { stt.textContent = 'اكتب اسمك الأول'; return; }
      store.set('ec.name', v);
      saveResult(QID, set.t, n, QZ.length);
      if (stt) stt.textContent = 'اتسجلت ✓';
    };
  }

  /* ---------- one-to-one chat ---------- */
  const CID = () => { let v = store.get('ec.cid'); if (!v) { v = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); store.set('ec.cid', v); } return v; };
  const seenKey = () => 'ec.cseen.' + CID();
  let CHAT = { tid: null, timer: null, bg: null };
  function chatThreads() { return fq({ from: [{ collectionId: 'chats' }], orderBy: [{ field: { fieldPath: 'lastTs' }, direction: 'DESCENDING' }], limit: 50 }).then(d => d.map(x => ({ id: x.name.split('/').pop(), f: x.fields || {} }))); }
  function chatMsgs(tid) { return fetch(FB + '/chats/' + tid + ':runQuery', { method: 'POST', body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'msgs' }], orderBy: [{ field: { fieldPath: 'ts' }, direction: 'ASCENDING' }], limit: 200 } }) }).then(r => r.ok ? r.json() : Promise.reject(new Error('q' + r.status))).then(a => a.filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), f: x.document.fields || {} }))); }
  async function chatSend(tid, from, text, name) {
    const ts = new Date().toISOString(), cut = text.slice(0, 500);
    const first = { fields: { name: { stringValue: name || 'طالب' }, last: { stringValue: cut.slice(0, 120) }, lastTs: { timestampValue: ts }, unread: { integerValue: 0 }, ts: { timestampValue: ts } } };
    await fetch(FB + '/chats/' + tid, { method: 'PATCH', body: JSON.stringify(first) });
    await fetch(FB + '/chats/' + tid + '/msgs', { method: 'POST', body: JSON.stringify({ fields: { from: { stringValue: from }, text: { stringValue: cut }, ts: { timestampValue: ts } } }) });
    await fetch(FB + '/chats/' + tid + '?updateMask.fieldPaths=last&updateMask.fieldPaths=lastTs', { method: 'PATCH', body: JSON.stringify({ fields: { last: { stringValue: cut.slice(0, 120) }, lastTs: { timestampValue: ts } } }) });
    if (from === 's') await fetch(FB + ':commit', { method: 'POST', body: JSON.stringify({ writes: [{ transform: { document: FBP + '/chats/' + tid, fieldTransforms: [{ fieldPath: 'unread', increment: { integerValue: 1 } }] } }] }) });
  }
  async function refreshBadge() {
    const b = document.getElementById('fabb'); if (!b) return;
    let n = 0;
    try {
      if (ADM && ADM.currentUser) { const l = await chatThreads(); n = l.reduce((s, x) => s + (+((x.f.unread && x.f.unread.integerValue) || 0)), 0); }
      else { const m = await chatMsgs(CID()); const seen = +(store.get(seenKey()) || 0); n = m.filter(x => (x.f.from || {}).stringValue === 'a' && new Date(((x.f.ts || {}).timestampValue) || 0).getTime() > seen).length; }
    } catch (e) {}
    b.hidden = !n; b.textContent = n > 9 ? '9+' : String(n);
  }
  function closeChat() {
    const ov = document.getElementById('chatov'); if (ov) ov.remove();
    clearInterval(CHAT.timer); CHAT.timer = null; CHAT.tid = null;
    const vv = window.visualViewport;
    if (vv && CHAT.fit) { vv.removeEventListener('resize', CHAT.fit); vv.removeEventListener('scroll', CHAT.fit); CHAT.fit = null; }
  }
  async function openChat() {
    closeChat();
    const ov = document.createElement('div'); ov.className = 'ovl chatov'; ov.id = 'chatov';
    ov.innerHTML = `<div class="chatw"><div class="chathead"><b id="chatt">المحادثات</b><button type="button" class="chatx" id="chatx" aria-label="قفل">✕</button></div>
      <div class="chatbody" id="chatbody"><p class="muted">بحمّل…</p></div>
      <div class="chatfoot" id="chatfoot" hidden><input id="chatname" class="pname" maxlength="40" placeholder="اسمك" hidden><div class="cfrow"><input id="chattext" maxlength="500" placeholder="اكتب رسالتك…" enterkeyhint="send"><button type="button" class="sendbtn" id="chatsend" aria-label="إرسال">إرسال <span aria-hidden="true">➤</span></button></div></div></div>`;
    document.body.appendChild(ov);
    ov.onclick = e => { if (e.target === ov) closeChat(); };
    document.getElementById('chatx').onclick = closeChat;
    document.getElementById('chatsend').onclick = chatDoSend;
    const ct = document.getElementById('chattext');
    if (ct) ct.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); chatDoSend(); } });
    const vv = window.visualViewport;
    if (vv) {
      CHAT.fit = () => { const o = document.getElementById('chatov'); if (!o) return; o.style.height = vv.height + 'px'; o.style.top = vv.offsetTop + 'px'; o.style.bottom = 'auto'; };
      vv.addEventListener('resize', CHAT.fit); vv.addEventListener('scroll', CHAT.fit); CHAT.fit();
    }
    if (ADM && ADM.currentUser) await chatList(); else await chatStudent(false);
    CHAT.timer = setInterval(() => { if (!document.getElementById('chatov')) return; if (ADM && ADM.currentUser) { if (CHAT.tid) chatThread(CHAT.tid, true); } else chatStudent(true); }, 6000);
  }
  const RXEMO = ['❤️', '👍', '😂', '😮', '😢', '🙏'];
  const rxActor = () => (ADM && ADM.currentUser ? 'a' : CID());
  function rxMapOf(x) {
    const rf = (x.f.react && x.f.react.mapValue && x.f.react.mapValue.fields) || {};
    const out = {};
    Object.keys(rf).forEach(k => { const e = rf[k] && rf[k].stringValue; if (e) out[k] = e; });
    return out;
  }
  function msgHtml(m) {
    return m.map(x => {
      const mine = rxMapOf(x), counts = {};
      Object.keys(mine).forEach(k => { counts[mine[k]] = (counts[mine[k]] || 0) + 1; });
      const chips = Object.keys(counts).map(e => `<span class="rx">${e}${counts[e] > 1 ? ' <b>' + counts[e] + '</b>' : ''}</span>`).join('');
      return `<div class="msg ${(x.f.from || {}).stringValue === 'a' ? 'a' : 's'}" data-mid="${x.id}"><span>${esc((x.f.text || {}).stringValue || '')}</span><time>${fmtDate((x.f.ts || {}).timestampValue)}</time>${chips ? `<div class="rxs">${chips}</div>` : ''}</div>`;
    }).join('');
  }
  let rxTimer = null;
  function openRxPicker(el) {
    document.querySelectorAll('.rxpick').forEach(x => x.remove());
    const mid = el && el.dataset.mid; if (!mid) return;
    const p = document.createElement('div'); p.className = 'rxpick';
    p.innerHTML = RXEMO.map(e => `<button type="button" data-rx="${e}" aria-label="${e}">${e}</button>`).join('');
    el.appendChild(p);
    p.querySelectorAll('[data-rx]').forEach(b => b.onclick = ev => { ev.stopPropagation(); const e = b.dataset.rx; p.remove(); setReact(mid, e); });
  }
  async function setReact(mid, emoji) {
    const tid = CHAT.tid || CID();
    if (!tid || !mid) return;
    const key = rxActor();
    const cur = (CHAT.rx && CHAT.rx[mid]) || null;
    const val = cur === emoji ? null : emoji;
    const inner = {}; inner[key] = val ? { stringValue: val } : { nullValue: null };
    try {
      await fetch(FB + '/chats/' + tid + '/msgs/' + mid + '?updateMask.fieldPaths=react.' + encodeURIComponent(key),
        { method: 'PATCH', body: JSON.stringify({ fields: { react: { mapValue: { fields: inner } } } }) });
    } catch (e) {}
    const cb = document.getElementById('chatbody'); if (cb) { cb.dataset.n = ''; cb.dataset.sig = ''; }
    if (ADM && ADM.currentUser && CHAT.tid) chatThread(CHAT.tid, true); else chatStudent(true);
  }
  function wireRx() {
    const body = document.getElementById('chatbody'); if (!body || body.dataset.rxw) return;
    body.dataset.rxw = '1';
    const start = e => { const el = e.target.closest && e.target.closest('[data-mid]'); if (!el) return; clearTimeout(rxTimer); rxTimer = setTimeout(() => openRxPicker(el), 450); };
    const stop = () => clearTimeout(rxTimer);
    body.addEventListener('pointerdown', start);
    body.addEventListener('pointerup', stop);
    body.addEventListener('pointercancel', stop);
    body.addEventListener('pointermove', stop);
    body.addEventListener('contextmenu', e => { const el = e.target.closest && e.target.closest('[data-mid]'); if (el) { e.preventDefault(); openRxPicker(el); } });
    body.addEventListener('click', e => { if (!e.target.closest || !e.target.closest('.rxpick')) document.querySelectorAll('.rxpick').forEach(x => x.remove()); });
  }
  async function chatStudent(silent) {
    const body = document.getElementById('chatbody'); if (!body) return;
    let m = [];
    try { m = await chatMsgs(CID()); } catch (e) { if (!silent) body.innerHTML = '<p class="muted">مش قادر أحمّل المحادثة دلوقتي.</p>'; return; }
    if (!silent) document.getElementById('chatt').textContent = 'كلم مستر علي';
    if (body.dataset.n !== String(m.length)) {
      body.innerHTML = m.length ? msgHtml(m) : '<p class="muted">اكتب رسالتك لمستر علي وهيرد عليك في أقرب وقت 🌻</p>';
      body.dataset.n = String(m.length);
      body.scrollTop = body.scrollHeight;
    }
    wireRx();
    const foot = document.getElementById('chatfoot'); foot.hidden = false;
    const nmEl = document.getElementById('chatname');
    if (nmEl) nmEl.hidden = !!store.get('ec.name');
    store.set(seenKey(), String(Date.now()));
    refreshBadge();
  }
  async function chatList() {
    const body = document.getElementById('chatbody'); if (!body) return;
    CHAT.tid = null;
    document.getElementById('chatt').textContent = 'المحادثات';
    document.getElementById('chatfoot').hidden = true;
    let l = [];
    try { l = await chatThreads(); } catch (e) { body.innerHTML = '<p class="muted">مش قادر أحمّل المحادثات.</p>'; return; }
    body.innerHTML = l.length ? l.map(x => `<button type="button" class="crow" data-th="${x.id}"><b>${esc((x.f.name || {}).stringValue || 'طالب')}</b><small>${esc((x.f.last || {}).stringValue || '')}</small><span class="crowfoot"><time>${fmtDate((x.f.lastTs || {}).timestampValue)}</time>${(+((x.f.unread || {}).integerValue) || 0) ? `<i class="un">${(x.f.unread || {}).integerValue}</i>` : ''}</span></button>`).join('') : '<p class="muted">لسه مفيش محادثات.</p>';
    body.querySelectorAll('[data-th]').forEach(b => b.onclick = () => chatThread(b.dataset.th, false));
    body.scrollTop = 0;
    refreshBadge();
  }
  async function chatThread(tid, silent) {
    CHAT.tid = tid;
    const body = document.getElementById('chatbody'); if (!body) return;
    if (!silent) document.getElementById('chatt').innerHTML = '<button type="button" class="chatback" id="chatback" aria-label="رجوع">‹</button> المحادثة';
    const bk = document.getElementById('chatback'); if (bk) bk.onclick = () => chatList();
    let m = [];
    try { m = await chatMsgs(tid); } catch (e) { if (!silent) body.innerHTML = '<p class="muted">مش قادر أحمّل المحادثة.</p>'; return; }
    CHAT.rx = {};
    m.forEach(x => { const r = rxMapOf(x), k = rxActor(); if (r[k]) CHAT.rx[x.id] = r[k]; });
    const sig = m.map(x => x.id + ':' + Object.keys(rxMapOf(x)).map(k => k + '=' + rxMapOf(x)[k]).join(',')).join('|');
    if (body.dataset.sig !== sig) {
      body.innerHTML = m.length ? msgHtml(m) : '<p class="muted">مفيش رسايل لسه.</p>';
      body.dataset.sig = sig; body.dataset.n = String(m.length);
      body.scrollTop = body.scrollHeight;
    }
    wireRx();
    document.getElementById('chatfoot').hidden = false;
    if (!silent) { await fetch(FB + '/chats/' + tid + '?updateMask.fieldPaths=unread', { method: 'PATCH', body: JSON.stringify({ fields: { unread: { integerValue: 0 } } }) }).catch(() => {}); refreshBadge(); }
  }
  async function chatDoSend() {
    const t = document.getElementById('chattext'); if (!t) return;
    const txt = (t.value || '').trim(); if (!txt) return;
    t.disabled = true;
    try {
      if (ADM && ADM.currentUser) {
        if (!CHAT.tid) return;
        await chatSend(CHAT.tid, 'a', txt, '');
        t.value = ''; document.getElementById('chatbody').dataset.n = '';
        await chatThread(CHAT.tid, false);
      } else {
        const nmEl = document.getElementById('chatname');
        const nm = (store.get('ec.name') || (nmEl && nmEl.value.trim()) || '').trim();
        if (!nm) { if (nmEl) { nmEl.hidden = false; nmEl.focus(); } return; }
        store.set('ec.name', nm);
        await chatSend(CID(), 's', txt, nm);
        t.value = ''; document.getElementById('chatbody').dataset.n = '';
        await chatStudent(false);
      }
    } catch (e) {}
    t.disabled = false;
    t.focus();
  }
  function wireChat() {
    const f = document.getElementById('fab'); if (!f) return;
    f.onclick = () => openChat();
    refreshBadge();
    clearInterval(CHAT.bg); CHAT.bg = setInterval(refreshBadge, 25000);
  }


  /* ---------- access codes ---------- */
  const SECKEYS = ['lessons', 'quizzes', 'homework', 'articles', 'reels', 'timeline'];
  const SECALL = () => ({ lessons: true, quizzes: true, homework: true, articles: true, reels: true, timeline: true });
  let ACCESS = null;
  try { ACCESS = JSON.parse(store.get('ec.access') || 'null'); } catch (e) { ACCESS = null; }
  const SEC = () => (ACCESS && ACCESS.sections) || SECALL();
  const firstAllowed = () => { const S = SEC(), c = course(); if (c && c.lessons && S.lessons) return 'lessons'; if (c && c.lessons && S.quizzes) return 'quizzes'; if (S.articles) return 'feed'; if (S.reels) return 'reels'; return 'tips'; };
  function saveAccess(a) { ACCESS = a; store.set('ec.access', JSON.stringify(a)); }
  async function checkCode(v) {
    let h = ''; try { h = await sha256(v); } catch (e) {}
    let d = null;
    try { const r = await fetch(FB + '/codes/' + h, { cache: 'no-store' }); if (r.ok) d = await r.json(); } catch (e) {}
    if (!d) return COURSES[h] ? { ok: true, hash: h, sections: SECALL(), premium: true } : { err: 'wrong' };
    const f = d.fields || {};
    const now = Date.now();
    const from = f.from && f.from.timestampValue ? Date.parse(f.from.timestampValue) : 0;
    const until = f.until && f.until.timestampValue ? Date.parse(f.until.timestampValue) : 0;
    if (from && now < from) return { err: 'notyet', from: from };
    if (until && now > until) return { err: 'expired', until: until };
    const max = f.max ? +(f.max.integerValue || 0) : 0;
    const used = f.used ? +(f.used.integerValue || 0) : 0;
    const mine = store.get('ec.used.' + h) === '1';
    if (max > 0 && used >= max && !mine) return { err: 'full' };
    const sec = {};
    const sf = (f.sections && f.sections.mapValue && f.sections.mapValue.fields) || {};
    SECKEYS.forEach(k => { sec[k] = !!(sf[k] && sf[k].booleanValue); });
    if (max > 0 && !mine) {
      store.set('ec.used.' + h, '1');
      fetch(FB + ':commit', { method: 'POST', body: JSON.stringify({ writes: [{ transform: { document: FBP + '/codes/' + h, fieldTransforms: [{ fieldPath: 'used', increment: { integerValue: 1 } }] } }] }) }).catch(() => {});
    }
    return { ok: true, hash: h, sections: sec, premium: !!(f.premium && f.premium.booleanValue) };
  }
  const codeErr = r => {
    if (r.err === 'wrong') return 'الكود غلط، راجع الكود وجرب تاني.';
    if (r.err === 'expired') return 'الكود ده انتهت صلاحيته. كلم مستر علي على واتساب.';
    if (r.err === 'notyet') return 'الكود ده لسه مش مفعّل. هيشتغل من ' + new Date(r.from).toLocaleDateString('ar-EG');
    if (r.err === 'full') return 'الكود ده وصل لآخر عدد طلبة مسموح. كلم مستر علي.';
    return 'مش قادر أتحقق من الكود دلوقتي، جرّب تاني.';
  };

  /* ---------- student results log ---------- */
  async function saveResult(qid, quiz, score, total) {
    const nm = (store.get('ec.name') || '').trim();
    if (!nm) return;
    const k = 'ec.rlog.' + qid;
    if (store.get(k) === String(score)) return;
    try {
      const r = await fetch(FB + '/results', { method: 'POST', body: JSON.stringify({ fields: {
        name: { stringValue: nm.slice(0, 40) },
        quiz: { stringValue: String(quiz).slice(0, 80) },
        score: { integerValue: Math.max(0, Math.min(100, +score || 0)) },
        total: { integerValue: Math.max(1, Math.min(100, +total || 1)) },
        ts: { timestampValue: new Date().toISOString() }
      } }) });
      if (r.ok) store.set(k, String(score));
    } catch (e) {}
  }
  let RESULTS = [];
  function resultsOverlay() {
    const ov = document.createElement('div'); ov.className = 'ovl codesov'; ov.id = 'resov';
    ov.innerHTML = `<div class="codesw"><div class="chathead"><b>نتائج الطلبة</b><button type="button" class="chatx" id="resx" aria-label="قفل">✕</button></div>
      <div class="codesbody" id="resbody"><p class="muted">بحمّل…</p></div></div>`;
    document.body.appendChild(ov);
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    document.getElementById('resx').onclick = () => ov.remove();
    loadResults();
  }
  async function loadResults() {
    const box = document.getElementById('resbody'); if (!box) return;
    let docs = [];
    try { const tk = ADM && ADM.currentUser ? await ADM.currentUser.getIdToken() : ''; docs = await fq({ from: [{ collectionId: 'results' }], orderBy: [{ field: { fieldPath: 'ts' }, direction: 'DESCENDING' }], limit: 200 }, tk); } catch (e) {}
    RESULTS = docs.map(d => ({ id: d.name.split('/').pop(), f: d.fields || {} }));
    if (!RESULTS.length) { box.innerHTML = '<p class="muted">لسه مفيش نتايج متسجلة.</p>'; return; }
    box.innerHTML = RESULTS.map((r, i) => {
      const nm = (r.f.name || {}).stringValue || 'طالب';
      const qz = (r.f.quiz || {}).stringValue || '';
      const sc = +((r.f.score || {}).integerValue || 0), tt = +((r.f.total || {}).integerValue || 0);
      const d = r.f.ts && r.f.ts.timestampValue ? new Date(r.f.ts.timestampValue) : null;
      const ds = d ? d.toLocaleDateString('ar-EG') + ' · ' + d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) : '';
      return `<div class="resrow"><span class="grow"><b>${esc(nm)}</b><small>${esc(qz)} · ${sc} من ${tt}</small><time>${esc(ds)}</time></span><button type="button" class="resdel" data-rdel="${i}" aria-label="حذف النتيجة">🗑</button></div>`;
    }).join('');
    box.querySelectorAll('[data-rdel]').forEach(b => b.onclick = () => delResult(RESULTS[+b.dataset.rdel], b));
  }
  async function delResult(r, btn) {
    if (!r || !ADM || !ADM.currentUser) return;
    const nm = (r.f.name || {}).stringValue || 'طالب';
    if (!confirm('تحذف نتيجة ' + nm + '؟')) return;
    if (btn) btn.disabled = true;
    try {
      const tk = await ADM.currentUser.getIdToken();
      const res = await fetch(FB + '/results/' + r.id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + tk } });
      if (!res.ok) throw new Error(res.status);
      loadResults();
    } catch (e) { if (btn) btn.disabled = false; alert('الحذف مامشيش، جرّب تاني.'); }
  }

  /* ---------- admin: codes screen ---------- */
  let CODES = [];
  function codesOverlay() {
    const ov = document.createElement('div'); ov.className = 'ovl codesov'; ov.id = 'codesov';
    ov.innerHTML = `<div class="codesw"><div class="chathead"><b>إدارة الأكواد</b><button type="button" class="chatx" id="codesx" aria-label="قفل">✕</button></div>
      <div class="codesbody" id="codesbody"><p class="muted">بحمّل…</p></div></div>`;
    document.body.appendChild(ov);
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    document.getElementById('codesx').onclick = () => ov.remove();
    loadCodes();
  }
  function secSummary(sec) {
    const L = [['lessons', 'دروس'], ['quizzes', 'كويزات'], ['homework', 'واجبات'], ['articles', 'مقالات'], ['reels', 'ريلز'], ['timeline', 'تايم لاين']];
    return L.filter(x => sec && sec[x[0]]).map(x => x[1]).join(' · ') || 'مفيش أقسام';
  }
  async function loadCodes() {
    const box = document.getElementById('codesbody'); if (!box) return;
    let metas = [];
    try { const tk = ADM && ADM.currentUser ? await ADM.currentUser.getIdToken() : ''; metas = await fq({ from: [{ collectionId: 'codesMeta' }], orderBy: [{ field: { fieldPath: 'ts' }, direction: 'DESCENDING' }], limit: 100 }, tk); } catch (e) {}
    const rows = [];
    for (const m of metas) {
      const id = m.name.split('/').pop(), f = m.fields || {};
      let live = null;
      try { const r = await fetch(FB + '/codes/' + id, { cache: 'no-store' }); if (r.ok) live = (await r.json()).fields || {}; } catch (e) {}
      const used = live && live.used ? +(live.used.integerValue || 0) : 0;
      const max = live && live.max ? +(live.max.integerValue || 0) : 0;
      const until = live && live.until && live.until.timestampValue ? new Date(live.until.timestampValue).toLocaleDateString('ar-EG') : 'مفتوح';
      const secf = (live && live.sections && live.sections.mapValue && live.sections.mapValue.fields) || {};
      const sec = {}; SECKEYS.forEach(k => { sec[k] = !!(secf[k] && secf[k].booleanValue); });
      const fromRaw = live && live.from && live.from.timestampValue ? new Date(live.from.timestampValue).toISOString().slice(0, 10) : '';
      const untilRaw = live && live.until && live.until.timestampValue ? new Date(live.until.timestampValue).toISOString().slice(0, 10) : '';
      rows.push({ id: id, code: (f.code || {}).stringValue || '', used: used, max: max, until: until, fromRaw: fromRaw, untilRaw: untilRaw, sec: sec });
    }
    CODES = rows;
    box.innerHTML = `<button type="button" class="pbtn pub" id="newcode" style="margin:0 0 12px">+ كود جديد</button>` +
      (rows.length ? rows.map((r, i) => `<button type="button" class="coderow" data-code="${i}"><b dir="ltr">${esc(r.code)}</b><small>${secSummary(r.sec)}</small><span class="crowfoot"><time>${r.used}${r.max ? ' / ' + r.max : ''} طالب · لحد ${esc(r.until)}</time></span></button>`).join('') : '<p class="muted">لسه مفيش أكواد غير الأكواد الأساسية.</p>');
    document.getElementById('newcode').onclick = () => codeForm(null);
    box.querySelectorAll('[data-code]').forEach(b => b.onclick = () => codeForm(CODES[+b.dataset.code]));
  }
  function codeForm(row) {
    const box = document.getElementById('codesbody'); if (!box) return;
    const sec = row ? row.sec : SECALL();
    const d = v => v && v !== 'مفتوح' ? v : '';
    box.innerHTML = `<div class="codeform">
      <label>الكود</label><input id="cinput" dir="ltr" maxlength="40" placeholder="ZERO-2026" value="${row ? esc(row.code) : ''}" ${row ? 'readonly' : ''}>
      <label>الأقسام اللي الكود بيفتحها</label>
      <div class="seclist">${[['lessons', 'الدروس'], ['quizzes', 'الكويزات'], ['homework', 'الواجبات'], ['articles', 'المقالات'], ['reels', 'ريلز'], ['timeline', 'التايم لاين']].map(x => `<label class="secck"><input type="checkbox" data-sec="${x[0]}" ${sec[x[0]] ? 'checked' : ''}> ${x[1]}</label>`).join('')}</div>
      <label>يبدأ من (اختياري)</label><input type="date" id="cfrom" value="${row && row.fromRaw ? row.fromRaw : ''}">
      <label>لحد تاريخ (اختياري)</label><input type="date" id="cuntil" value="${row && row.untilRaw ? row.untilRaw : ''}">
      <label>أقصى عدد طلبة (0 = مفتوح)</label><input type="number" id="cmax" min="0" step="1" value="${row ? row.max : 0}">
      <div class="prow"><button type="button" class="pbtn pub" id="csave">حفظ</button><button type="button" class="pbtn" id="cback">رجوع</button></div>
      <p class="muted small" id="cstat"></p></div>`;
    document.getElementById('cback').onclick = () => loadCodes();
    document.getElementById('csave').onclick = () => saveCode(row);
  }
  async function saveCode(row) {
    const st = m => { const s = document.getElementById('cstat'); if (s) s.textContent = m; };
    const code = (document.getElementById('cinput').value || '').toUpperCase().replace(/\s+/g, '');
    if (!code) return st('اكتب الكود الأول');
    const sec = {}; SECKEYS.forEach(k => { sec[k] = !!document.querySelector('[data-sec=' + k + ']').checked; });
    if (!SECKEYS.some(k => sec[k])) return st('اختار قسم واحد على الأقل');
    const fromV = document.getElementById('cfrom').value, untilV = document.getElementById('cuntil').value;
    const maxV = Math.max(0, parseInt(document.getElementById('cmax').value || '0', 10) || 0);
    if (fromV && untilV && untilV < fromV) return st('تاريخ النهاية قبل البداية');
    const tok = await ADM.currentUser.getIdToken();
    const H = { Authorization: 'Bearer ' + tok };
    const h = await sha256(code);
    const fields = { sections: { mapValue: { fields: SECKEYS.reduce((o, k) => { o[k] = { booleanValue: sec[k] }; return o; }, {}) } }, premium: { booleanValue: false }, max: { integerValue: maxV }, used: { integerValue: row ? row.used : 0 } };
    if (fromV) fields.from = { timestampValue: new Date(fromV + 'T00:00:00').toISOString() };
    if (untilV) fields.until = { timestampValue: new Date(untilV + 'T23:59:59').toISOString() };
    st('بحفظ…');
    const a = await fetch(FB + '/codes/' + h, { method: 'PATCH', headers: H, body: JSON.stringify({ fields: fields }) });
    const b = await fetch(FB + '/codesMeta/' + h, { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { code: { stringValue: code }, ts: { timestampValue: new Date().toISOString() } } }) });
    if (!a.ok || !b.ok) return st('الحفظ مامشيش (' + a.status + '/' + b.status + ')');
    st('اتحفظ ✓'); setTimeout(loadCodes, 600);
  }

  document.addEventListener('click', ev => {
    if (!(ev.target.closest && ev.target.closest('[data-kb]'))) document.querySelectorAll('.kmenu').forEach(x => { x.hidden = true; });
    const pop = document.getElementById('admpop'); if (!pop || pop.hidden) return;
    const ab = document.getElementById('admb');
    if (pop.contains(ev.target) || (ab && ab.contains(ev.target))) return;
    pop.hidden = true; ADMPOP = false;
  });
  window.addEventListener('hashchange', render);
  (async () => { if (store.get('ec.admin') === '1') { try { await adminInit(false); } catch (e) {} } render(); })();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
