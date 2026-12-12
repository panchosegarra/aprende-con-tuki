/* Aprende con Tuki: motor de la app. */
'use strict';
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var IC = ART.IC, esc = K.esc, LEVELS = K.LEVELS, COURSES = K.COURSES;
  var KEY = 'tuki-aprende-v1';
  var COLORS = { jaguar: ['#ff8a00', '#c96a00'], colibri: ['#e5197a', '#a90f58'], tortuga: ['#1f9d55', '#147a40'], oso: ['#2f6bff', '#1f4fd0'] };
  var UCOL = ['#2f6bff', '#e5197a', '#0ea5a0', '#ff8a00', '#8b5cf6', '#ef4444', '#0b84d6'];
  var STK = ['🦁', '🐼', '🦄', '🐬', '🦋', '🐙', '🦒', '🐧', '🐨', '🦊', '🐝', '🐞', '🦩', '🐳', '🐯', '🦓', '🐰', '🦜', '🐢', '🐘', '🌈', '⭐', '🌻', '🍉', '🚀', '🎈', '🧁', '🍭', '🎠', '🌙', '🦖', '🐿️', '🦚', '🦦', '🪐'];
  var PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Genial!', '¡Increíble!', '¡Perfecto!', '¡Bravo!', '¡Así se hace!'];

  /* ---------------- Estado ---------------- */
  var S;
  function blank() { return { xp: 0, gems: 20, hearts: 5, heartsAt: 0, hpDay: '', streak: 0, best: 0, lastDay: '', days: {}, done: {}, chests: {}, ach: [], owned: [], wear: '', stickers: 0, lessons: 0, perfect: 0, goals: 0, goalDay: '', early: false, course: '' }; }
  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { d = null; }
    d = d && typeof d === 'object' ? d : {};
    d.kids = Array.isArray(d.kids) ? d.kids : [];
    d.set = d.set || { sound: true, voice: true };
    d.kids.forEach(function (k) { var b = blank(); for (var x in b) if (k.st == null || k.st[x] == null) { k.st = k.st || {}; k.st[x] = b[x]; } });
    return d;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  S = load();
  var cur = null; // perfil activo
  var KID = function () { return S.kids.filter(function (k) { return k.id === cur; })[0]; };
  var LV = function (k) { return LEVELS[(k || KID()).lv]; };

  var pad2 = function (n) { return String(n).padStart(2, '0'); };
  var dstr = function (d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
  var today = function () { return dstr(new Date()); };
  var pday = function (s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var diff = function (a, b) { return Math.round((pday(b) - pday(a)) / 864e5); };
  function streakNow(st) { if (!st.lastDay) return 0; return diff(st.lastDay, today()) <= 1 ? st.streak : 0; }
  function hearts(k) {
    var lv = LV(k), st = k.st, max = lv.hearts;
    if (!max) return Infinity;
    if (st.hpDay !== today()) { st.hpDay = today(); st.hearts = max; st.heartsAt = Date.now(); }
    if (st.hearts < max) {
      var per = lv.regen * 60000, g = Math.floor((Date.now() - st.heartsAt) / per);
      if (g > 0) { st.hearts = Math.min(max, st.hearts + g); st.heartsAt += g * per; }
    }
    return st.hearts;
  }
  function nextHeartMin(k) { var lv = LV(k); var per = lv.regen * 60000; return Math.max(1, Math.ceil((k.st.heartsAt + per - Date.now()) / 60000)); }
  var dayXp = function (st, d) { return st.days[d || today()] || 0; };
  function setColors(k) {
    var c = COLORS[k.av] || COLORS.oso, r = document.documentElement.style;
    r.setProperty('--c', c[0]); r.setProperty('--cd', c[1]); r.setProperty('--kb', ART.AV[k.av].bg);
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = c[0];
  }
  function resetColors() { var r = document.documentElement.style; r.setProperty('--c', '#0f8fd6'); r.setProperty('--cd', '#0a6aa3'); var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = '#0f8fd6'; }
  function shade(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; var t = function (x) { return Math.round(x * (1 - f)); }; return '#' + ((1 << 24) + (t(r) << 16) + (t(g) << 8) + t(b)).toString(16).slice(1); }

  /* ---------------- Sonido y voz ---------------- */
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume().catch(function () { }); return AC; }
  function tone(f, t0, d, type, v) {
    if (!S.set.sound) return; var a = ac(); if (!a) return;
    try {
      var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || .16, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .05);
    } catch (e) { }
  }
  var SFX = {
    ok: function () { tone(660, 0, .16, 'triangle', .2); tone(988, .09, .32, 'triangle', .2); },
    bad: function () { tone(240, 0, .22, 'square', .05); tone(180, .13, .3, 'square', .05); },
    tap: function () { tone(600, 0, .05, 'triangle', .07); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .11, .35, 'triangle', .18); }); tone(1319, .5, .7, 'triangle', .14); },
    coin: function () { tone(988, 0, .09, 'square', .07); tone(1319, .08, .3, 'square', .07); },
    pop: function () { tone(440, 0, .08, 'sine', .14); tone(880, .05, .14, 'sine', .1); }
  };
  var VOICES = [];
  function loadVoices() { try { VOICES = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { VOICES = []; } }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice(lang) {
    var pref = lang === 'en' ? ['en-US', 'en-GB', 'en'] : ['es-EC', 'es-MX', 'es-US', 'es-419', 'es-CO', 'es-ES', 'es'];
    for (var i = 0; i < pref.length; i++) {
      var good = VOICES.filter(function (v) { return v.lang && v.lang.replace('_', '-').toLowerCase().indexOf(pref[i].toLowerCase()) === 0; });
      if (good.length) { var nice = good.filter(function (v) { return /google|natural|premium|enhanced|paulina|mónica|monica|samantha|siri/i.test(v.name); }); return (nice[0] || good[0]); }
    }
    return null;
  }
  function say(text, lang, rate) {
    if (!S.set.voice || !window.speechSynthesis || !text) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text), v = pickVoice(lang || 'es');
      u.lang = v ? v.lang : (lang === 'en' ? 'en-US' : 'es-MX'); if (v) u.voice = v;
      u.rate = rate || (lang === 'en' ? .88 : (LV() && LV().tiny ? .9 : .95)); u.pitch = 1.08;
      speechSynthesis.speak(u);
    } catch (e) { }
  }
  function shush() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } }

  /* ---------------- Utilidades de interfaz ---------------- */
  function show(id) { $$('.scr').forEach(function (s) { s.classList.toggle('on', s.id === id); }); window.scrollTo(0, 0); }
  function modal(html) { $('#mbox').innerHTML = html; $('#modal').classList.add('on'); var f = $('#mbox [autofocus]'); if (f) setTimeout(function () { f.focus(); }, 60); }
  function closeModal() { $('#modal').classList.remove('on'); $('#mbox').innerHTML = ''; }
  $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') closeModal(); });
  var toastQ = [], toastOn = false;
  function toast(ic, title, sub) { toastQ.push([ic, title, sub]); if (!toastOn) nextToast(); }
  function nextToast() {
    var t = toastQ.shift(); if (!t) { toastOn = false; return; } toastOn = true;
    var el = $('#toast'); el.innerHTML = '<div class="bd">' + t[0] + '</div><div><b>' + esc(t[1]) + '</b><small>' + esc(t[2] || '') + '</small></div>';
    el.classList.add('on'); SFX.coin();
    setTimeout(function () { el.classList.remove('on'); setTimeout(nextToast, 400); }, 2600);
  }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti() {
    if (reduce) return;
    var cv = $('#fx'), cx = cv.getContext && cv.getContext('2d'); if (!cx) return; var W = cv.width = innerWidth * devicePixelRatio, H = cv.height = innerHeight * devicePixelRatio, cols = ['#ff8a00', '#e5197a', '#2f6bff', '#1fae5b', '#ffc23a', '#8b5cf6', '#38c4ff'];
    var P = []; for (var i = 0; i < 140; i++) P.push({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 26 * devicePixelRatio, vy: (-Math.random() * 22 - 8) * devicePixelRatio, r: (5 + Math.random() * 7) * devicePixelRatio, c: cols[i % cols.length], a: Math.random() * 6, s: (Math.random() - .5) * .4 });
    var t0 = performance.now();
    (function fr(t) {
      cx.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.vy += .7 * devicePixelRatio; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.s; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); });
      if (t - t0 < 2800) requestAnimationFrame(fr); else cx.clearRect(0, 0, W, H);
    })(t0);
  }

  /* ---------------- Logros y tienda ---------------- */
  var ACH = [
    { id: 'primera', n: 'Primer paso', d: 'Termina tu primera lección', ic: 'star', c: '#ffb020', ok: function (s) { return s.lessons >= 1; } },
    { id: 'l10', n: 'Estudioso', d: 'Termina 10 lecciones', ic: 'book', c: '#2f6bff', ok: function (s) { return s.lessons >= 10; } },
    { id: 'l50', n: 'Imparable', d: 'Termina 50 lecciones', ic: 'trophy', c: '#8b5cf6', ok: function (s) { return s.lessons >= 50; } },
    { id: 'r3', n: 'En llamas', d: 'Racha de 3 días', ic: 'flame', c: '#ff8a1f', ok: function (s) { return s.best >= 3; } },
    { id: 'r7', n: 'Semana de fuego', d: 'Racha de 7 días', ic: 'flame', c: '#f0435a', ok: function (s) { return s.best >= 7; } },
    { id: 'r30', n: 'Leyenda', d: 'Racha de 30 días', ic: 'crown', c: '#d99a00', ok: function (s) { return s.best >= 30; } },
    { id: 'x100', n: '100 XP', d: 'Gana 100 puntos de experiencia', ic: 'bolt', c: '#ffb020', ok: function (s) { return s.xp >= 100; } },
    { id: 'x500', n: '500 XP', d: 'Gana 500 puntos de experiencia', ic: 'bolt', c: '#ff8a00', ok: function (s) { return s.xp >= 500; } },
    { id: 'x1000', n: '1000 XP', d: 'Gana 1000 puntos de experiencia', ic: 'bolt', c: '#e5197a', ok: function (s) { return s.xp >= 1000; } },
    { id: 'p1', n: 'Sin errores', d: 'Termina una lección perfecta', ic: 'target', c: '#1fae5b', ok: function (s) { return s.perfect >= 1; } },
    { id: 'p10', n: 'Puntería perfecta', d: '10 lecciones perfectas', ic: 'target', c: '#0ea5a0', ok: function (s) { return s.perfect >= 10; } },
    { id: 'u1', n: 'Tesoro', d: 'Abre tu primer cofre', ic: 'chestOpen', c: '#c2711b', ok: function (s) { return Object.keys(s.chests).length >= 1; } },
    { id: 'meta', n: 'Meta cumplida', d: 'Cumple tu meta del día', ic: 'target', c: '#2f6bff', ok: function (s) { return s.goals >= 1; } },
    { id: 'early', n: 'Madrugador', d: 'Aprende antes de las 9 de la mañana', ic: 'sun', c: '#ffb020', ok: function (s) { return s.early; } },
    { id: 'shop', n: 'A la moda', d: 'Consigue un premio en la tienda', ic: 'gift', c: '#e5197a', ok: function (s) { return s.owned.length >= 1; } }
  ];
  function checkAch(k) {
    var nw = [];
    ACH.forEach(function (a) { if (k.st.ach.indexOf(a.id) < 0 && a.ok(k.st)) { k.st.ach.push(a.id); k.st.gems += 10; nw.push(a); } });
    return nw;
  }

  /* ---------------- Perfiles ---------------- */
  function renderPick() {
    resetColors(); shush();
    $('#heroTuki').innerHTML = ART.TUKI();
    $('#btnSound').innerHTML = S.set.sound ? IC.sound : IC.mute;
    $('#btnSound').setAttribute('aria-label', S.set.sound ? 'Silenciar sonidos' : 'Activar sonidos');
    var none = !S.kids.length;
    $('#pickH').textContent = none ? 'Crea el primer perfil para empezar' : '¿Quién va a aprender hoy?';
    $('#kids').innerHTML = S.kids.map(function (k) {
      var c = COLORS[k.av] || COLORS.oso;
      return '<button class="kid" data-id="' + esc(k.id) + '" style="--kc:' + c[0] + ';--kd:' + c[1] + ';--kb:' + ART.AV[k.av].bg + '"><span class="avw">' + ART.avatar(k.av, k.st.wear) + '</span><span><h3>' + esc(k.name) + '</h3><span class="lv">' + LEVELS[k.lv].n + ' · ' + LEVELS[k.lv].ages + '</span><span class="st"><span>' + IC.flame + streakNow(k.st) + '</span><span>' + IC.bolt + k.st.xp + '</span></span></span></button>';
    }).join('') + (S.kids.length < 8 ? '<button class="kid add" id="addKid">' + IC.plus + ' Agregar perfil</button>' : '');
    $('#btnInstall').style.display = isStandalone() ? 'none' : '';
  }
  $('#kids').addEventListener('click', function (e) {
    var b = e.target.closest('.kid'); if (!b) return; ac();
    if (b.id === 'addKid') return editKid(null);
    openKid(b.getAttribute('data-id'));
  });
  $('#btnSound').addEventListener('click', function () { S.set.sound = !S.set.sound; save(); renderPick(); SFX.tap(); });
  $('#btnParents').addEventListener('click', parents);
  $('#btnInstall').addEventListener('click', installHelp);

  function editKid(id) {
    var k = id ? S.kids.filter(function (x) { return x.id === id; })[0] : null;
    var f = { name: k ? k.name : '', lv: k ? k.lv : 'grandes', av: k ? k.av : 'jaguar' };
    function draw() {
      modal('<h2>' + (k ? 'Editar perfil' : 'Nuevo perfil') + '</h2><p>Solo pedimos el nombre o apodo. No se guarda nada fuera de este equipo.</p>' +
        '<label class="fld" for="fName">Nombre</label><input class="inp" id="fName" maxlength="14" autocomplete="off" value="' + esc(f.name) + '" placeholder="Ej.: Sofi"' + (k ? '' : ' autofocus') + '>' +
        '<span class="fld">Edad</span><div class="choose lv">' + Object.keys(LEVELS).map(function (l) { var L = LEVELS[l]; var d = { peques: 'Colores, formas, animales y contar, con voz y dibujos grandes.', explo: 'Leer sílabas y palabras, contar, sumar y restar.', grandes: 'Inglés y matemáticas: fracciones, ecuaciones, geometría…' }[l]; return '<button class="ch' + (f.lv === l ? ' on' : '') + '" data-lv="' + l + '"><b>' + L.ages + ' · ' + L.n + '</b><small>' + d + '</small></button>'; }).join('') + '</div>' +
        '<span class="fld">Personaje</span><div class="choose avs">' + Object.keys(ART.AV).map(function (a) { return '<button class="ch' + (f.av === a ? ' on' : '') + '" data-av="' + a + '" style="--ab:' + ART.AV[a].bg + '" aria-label="' + ART.AV[a].n + '">' + ART.avatar(a) + '</button>'; }).join('') + '</div>' +
        '<div class="mrow"><button class="btn wide" id="fSave">' + (k ? 'Guardar' : 'Crear perfil') + '</button><button class="btn ghost wide" id="fCancel">Cancelar</button></div>');
      var inp = $('#fName');
      inp.addEventListener('input', function () { f.name = inp.value; });
      $$('#mbox [data-lv]').forEach(function (b) { b.onclick = function () { f.lv = b.getAttribute('data-lv'); f.name = inp.value; SFX.tap(); draw(); }; });
      $$('#mbox [data-av]').forEach(function (b) { b.onclick = function () { f.av = b.getAttribute('data-av'); f.name = inp.value; SFX.tap(); draw(); }; });
      $('#fCancel').onclick = closeModal;
      $('#fSave').onclick = function () {
        var nm = inp.value.trim().slice(0, 14);
        if (!nm) { inp.focus(); inp.style.borderColor = 'var(--bad)'; return; }
        if (k) { var lvChanged = k.lv !== f.lv; k.name = nm; k.av = f.av; k.lv = f.lv; if (lvChanged) k.st.course = ''; }
        else S.kids.push({ id: 'k' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name: nm, lv: f.lv, av: f.av, st: blank() });
        save(); closeModal(); SFX.pop(); renderPick();
      };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#fSave').click(); });
    }
    draw();
  }

  function parents() {
    var t = today();
    var days = []; for (var i = 6; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
    var DN = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
    modal('<h2>Para papás y mamás</h2><p>Así va cada perfil en este equipo. Las lecciones duran de 3 a 5 minutos; con una al día basta para avanzar.</p>' +
      (S.kids.length ? S.kids.map(function (k) {
        var c = COLORS[k.av] || COLORS.oso, mx = Math.max.apply(null, days.map(function (d) { return dayXp(k.st, dstr(d)); }).concat([LEVELS[k.lv].goal]));
        var units = LEVELS[k.lv].courses.map(function (cid) { var C = COURSES[cid], n = 0; C.units.forEach(function (u, ui) { var all = true; for (var l = 0; l < 5; l++) if (!k.st.done[cid + ':' + ui + ':' + l]) all = false; if (all) n++; }); return C.n + ': <b>' + n + ' de ' + C.units.length + '</b> unidades'; }).join(' · ');
        return '<div class="pp" style="--kc:' + c[0] + ';--kb:' + ART.AV[k.av].bg + '"><div class="pp-h"><span class="avw">' + ART.avatar(k.av, k.st.wear) + '</span><span><b>' + esc(k.name) + '</b><small>' + LEVELS[k.lv].n + ' · ' + LEVELS[k.lv].ages + '</small></span></div>' +
          '<div class="bars">' + days.map(function (d) { var x = dayXp(k.st, dstr(d)); return '<div><i style="height:' + Math.round(x / mx * 70) + 'px"></i>' + DN[d.getDay()] + '</div>'; }).join('') + '</div>' +
          '<div class="pp-s"><span>Racha: <b>' + streakNow(k.st) + ' días</b></span><span>Mejor racha: <b>' + k.st.best + '</b></span><span>XP: <b>' + k.st.xp + '</b></span><span>Lecciones: <b>' + k.st.lessons + '</b></span><span>' + units + '</span></div>' +
          '<div class="pp-a"><button class="btn ghost sm" data-edit="' + esc(k.id) + '">Editar</button><button class="btn badc sm hold" data-del="' + esc(k.id) + '"><i></i>Mantén presionado para borrar</button></div></div>';
      }).join('') : '<p class="tip">Todavía no hay perfiles. Crea uno desde la pantalla de inicio.</p>') +
      '<div class="tip">El progreso se guarda en este celular o tablet. Si borran los datos del navegador, se pierde.</div>' +
      '<div class="mrow"><button class="btn ghost wide" id="pShare">' + IC.share + ' Compartir la app</button><button class="btn wide" id="pClose">Listo</button></div>');
    $('#pClose').onclick = closeModal;
    $('#pShare').onclick = shareApp;
    $$('#mbox [data-edit]').forEach(function (b) { b.onclick = function () { editKid(b.getAttribute('data-edit')); }; });
    $$('#mbox [data-del]').forEach(function (b) { holdBtn(b, 1500, function () { var id = b.getAttribute('data-del'); S.kids = S.kids.filter(function (k) { return k.id !== id; }); save(); renderPick(); parents(); }); });
  }
  function holdBtn(b, ms, done) {
    var tm = null, st = 0, bar = b.querySelector('i'), raf = null;
    var stop = function () { clearTimeout(tm); cancelAnimationFrame(raf); bar.style.width = '0'; };
    var step = function () { bar.style.width = Math.min(100, (performance.now() - st) / ms * 100) + '%'; raf = requestAnimationFrame(step); };
    var start = function (e) { e.preventDefault(); st = performance.now(); step(); tm = setTimeout(function () { stop(); done(); }, ms); };
    b.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, stop); });
  }
  function shareApp() {
    var url = location.href.split('#')[0];
    if (navigator.share) { navigator.share({ title: 'Aprende con Tuki', text: 'Una app gratis para que los niños aprendan jugando.', url: url }).catch(function () { }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast(IC.check, 'Enlace copiado', 'Pégalo en WhatsApp para compartirlo'); }, function () { toast(IC.share, 'Comparte este enlace', url); });
    else toast(IC.share, 'Comparte este enlace', url);
  }

  /* ---------------- Instalación ---------------- */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function installHelp() {
    if (deferred) { deferred.prompt(); deferred.userChoice.finally(function () { deferred = null; renderPick(); }); return; }
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    modal('<h2>Ponla en tu pantalla de inicio</h2><p>Así se abre como una app, a pantalla completa, y funciona aunque no haya internet.</p>' +
      (ios ? '<b>En iPhone o iPad (Safari)</b><ol class="steps"><li>Toca el botón Compartir (el cuadrito con la flecha hacia arriba).</li><li>Baja y toca «Agregar a inicio».</li><li>Toca «Agregar». Listo: aparece Tuki en tu pantalla.</li></ol>'
        : '<b>En Android (Chrome)</b><ol class="steps"><li>Toca el menú de los tres puntos, arriba a la derecha.</li><li>Toca «Instalar app» o «Agregar a la pantalla principal».</li><li>Confirma con «Instalar». Listo: aparece Tuki en tu pantalla.</li></ol>') +
      '<div class="tip">' + (ios ? 'En Android: menú de tres puntos y luego «Instalar app».' : 'En iPhone: abre el enlace en Safari, toca Compartir y luego «Agregar a inicio».') + '</div>' +
      '<div class="mrow"><button class="btn wide" id="iOk">Entendido</button></div>');
    $('#iOk').onclick = closeModal;
  }

  /* ---------------- Inicio del perfil ---------------- */
  var view = 'learn';
  function openKid(id) {
    cur = id; var k = KID(); if (!k) return renderPick();
    var lv = LV(k); if (lv.courses.indexOf(k.st.course) < 0) k.st.course = lv.courses[0];
    setColors(k); view = 'learn'; show('home'); renderHome();
  }
  function renderTop() {
    var k = KID(), lv = LV(k), st = k.st, h = hearts(k), s = streakNow(st);
    $('#who').innerHTML = ART.avatar(k.av, st.wear);
    $('#tabs').innerHTML = lv.courses.length > 1 ? lv.courses.map(function (c) { return '<button role="tab" data-c="' + c + '" class="' + (c === st.course ? 'on' : '') + '" aria-selected="' + (c === st.course) + '">' + COURSES[c].n + '</button>'; }).join('') : '<button class="on" tabindex="-1">' + COURSES[lv.courses[0]].n + '</button>';
    $('#chips').innerHTML = '<span class="chip' + (s ? '' : ' off') + '" title="Racha">' + (s ? IC.flame : IC.flameOff) + s + '</span><span class="chip" title="Gemas">' + IC.gem + st.gems + '</span>' + (lv.hearts ? '<button class="chip" id="hpChip" title="Corazones">' + IC.heart + h + '</button>' : '');
    var hc = $('#hpChip'); if (hc) hc.onclick = heartInfo;
    $('#biLearn').innerHTML = IC.book; $('#biPrize').innerHTML = IC.trophy;
    $$('#bnav button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === view); });
  }
  $('#who').addEventListener('click', function () { SFX.tap(); cur = null; show('pick'); renderPick(); });
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (!b) return; KID().st.course = b.getAttribute('data-c'); save(); SFX.tap(); renderHome(); });
  $('#bnav').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; view = b.getAttribute('data-v'); SFX.tap(); renderHome(); window.scrollTo(0, 0); });

  function renderSide() {
    var k = KID(), st = k.st, g = LV(k).goal, x = dayXp(st), p = Math.min(1, x / g), C = 2 * Math.PI * 30;
    var wk = ''; var DN = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
    for (var i = 6; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); var on = dayXp(st, dstr(d)) > 0; wk += '<div class="' + (i === 0 ? 'today' : '') + '">' + DN[d.getDay()] + (on ? IC.flame : IC.flameOff) + '</div>'; }
    $('#side').innerHTML = '<div class="card goal"><svg class="ring" viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" stroke="var(--soft)"/><circle cx="36" cy="36" r="30" stroke="' + (p >= 1 ? 'var(--gold)' : 'var(--c)') + '" stroke-linecap="round" stroke-dasharray="' + (C * p) + ' ' + C + '" transform="rotate(-90 36 36)"/><text x="36" y="42" text-anchor="middle" style="font:800 17px var(--f1);fill:var(--ink)">' + Math.min(x, 999) + '</text></svg><div><h3>' + (p >= 1 ? '¡Meta del día cumplida!' : 'Meta del día') + '</h3><p>' + (p >= 1 ? 'Ganaste ' + x + ' XP hoy. ¡Sigue así!' : x + ' de ' + g + ' XP. ' + (x ? '¡Ya casi!' : 'Haz una lección para empezar.')) + '</p></div></div>' +
      '<div class="card wk"><h3 style="font-size:20px">Racha: ' + streakNow(st) + ' ' + (streakNow(st) === 1 ? 'día' : 'días') + '</h3><div class="week">' + wk + '</div></div>';
  }

  function unlocked(st, c, u, l) { if (u === 0 && l === 0) return true; var pu = l === 0 ? u - 1 : u, pl = l === 0 ? 4 : l - 1; return !!st.done[c + ':' + pu + ':' + pl]; }
  function renderPath() {
    var k = KID(), st = k.st, c = st.course, C = COURSES[c], X = [0, 52, 78, 52, 0, -52, -78, -52], h = '', found = false, step = 0;
    C.units.forEach(function (U, ui) {
      var col = UCOL[(ui + (c === 'ma' || c === 'su' ? 3 : 0)) % UCOL.length], dk = shade(col, .25), dn = 0;
      for (var q = 0; q < 5; q++) if (st.done[c + ':' + ui + ':' + q]) dn++;
      h += '<div class="unit" style="--u:' + col + ';--ud:' + dk + '"><div><span class="un">Unidad ' + (ui + 1) + '</span><h3>' + esc(U.t) + '</h3><p>' + esc(U.d) + '</p></div><span class="pc">' + dn + '/5</span></div>';
      for (var l = 0; l <= 5; l++) {
        var x = X[step % X.length]; step++;
        var style = 'style="--x:' + x + ';--u:' + col + ';--ud:' + dk + '"';
        if (l === 5) {
          var open = !!st.chests[c + ':' + ui], can = dn === 5;
          h += '<div class="nrow" ' + style + '><button class="node chest' + (can ? '' : ' lock') + '" data-chest="' + ui + '" aria-label="Cofre de la unidad ' + (ui + 1) + '">' + (open ? IC.chestOpen : IC.chest) + '</button></div>';
          continue;
        }
        var key = c + ':' + ui + ':' + l, done = st.done[key], un = unlocked(st, c, ui, l), isCur = un && !done && !found;
        if (isCur) found = true;
        var cls = done ? 'done' : (isCur ? 'cur' : (un ? '' : 'lock'));
        var stars = done ? '<span class="stars">' + [1, 2, 3].map(function (n) { return '<span class="' + (n <= done ? 'y' : '') + '">' + IC.star + '</span>'; }).join('') + '</span>' : '';
        var buddy = isCur ? '<span class="buddy" style="' + (x >= 0 ? 'right:calc(100% + 26px)' : 'left:calc(100% + 26px)') + '">' + (step % 2 ? ART.TUKI() : ART.avatar(k.av, st.wear)) + '</span>' : '';
        h += '<div class="nrow" ' + style + '>' + buddy + '<button class="node ' + cls + '" data-u="' + ui + '" data-l="' + l + '" aria-label="Unidad ' + (ui + 1) + ', lección ' + (l + 1) + (done ? ', completada' : (un ? '' : ', bloqueada')) + '">' + (done ? IC.check : (un ? IC.star : IC.lock)) + stars + (isCur ? '<span class="bubble">' + (st.lessons ? '¡Sigue aquí!' : '¡Empieza!') + '</span>' : '') + '</button></div>';
      }
    });
    if (!found) h += '<div class="endp"><h3>¡Completaste todo el camino!</h3><p>Puedes repetir cualquier lección para practicar.</p></div>';
    return '<div class="path">' + h + '</div>';
  }

  function renderHome() {
    var k = KID(); if (!k) return renderPick();
    renderTop();
    if (view === 'learn') {
      renderSide(); $('#side').style.display = '';
      $('#main').innerHTML = renderPath();
      var cn = $('#main .node.cur'); if (cn && cn.scrollIntoView && !renderHome.did) { renderHome.did = true; setTimeout(function () { cn.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); }, 120); }
    } else { $('#side').style.display = 'none'; $('#main').innerHTML = renderPrizes(); bindPrizes(); }
  }
  $('#main').addEventListener('click', function (e) {
    var ch = e.target.closest('[data-chest]'); if (ch) return chest(+ch.getAttribute('data-chest'));
    var n = e.target.closest('.node[data-u]'); if (!n) return;
    var u = +n.getAttribute('data-u'), l = +n.getAttribute('data-l'), k = KID();
    if (!unlocked(k.st, k.st.course, u, l)) { SFX.bad(); n.animate && n.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 }); toast(IC.lock, 'Lección bloqueada', 'Termina la anterior para abrirla'); return; }
    ac(); startLesson(k.st.course, u, l, false);
  });
  function chest(ui) {
    var k = KID(), c = k.st.course, key = c + ':' + ui; var dn = 0;
    for (var q = 0; q < 5; q++) if (k.st.done[c + ':' + ui + ':' + q]) dn++;
    if (dn < 5) { SFX.bad(); toast(IC.chest, 'Cofre cerrado', 'Termina las 5 lecciones de la unidad'); return; }
    if (k.st.chests[key]) { toast(IC.chestOpen, 'Ya abriste este cofre', '¡Sigue con la próxima unidad!'); return; }
    k.st.chests[key] = 1; k.st.gems += 25; var nw = checkAch(k); save(); SFX.win(); confetti();
    modal('<div style="text-align:center"><div style="font-size:120px;line-height:1">' + IC.chestOpen + '</div><h2>¡Abriste el cofre!</h2><p style="font:800 22px var(--f1);margin:10px 0 18px">' + IC.gem + ' +25 gemas</p><button class="btn wide" id="cOk">¡Genial!</button></div>');
    if (LV(k).voice) say('¡Abriste el cofre! Ganaste veinticinco gemas.');
    $('#cOk').onclick = function () { closeModal(); renderHome(); nw.forEach(function (a) { toast(IC[a.ic], '¡Logro: ' + a.n + '!', a.d); }); };
  }
  function heartInfo() {
    var k = KID(), h = hearts(k), lv = LV(k);
    modal('<h2>' + IC.heart + ' ' + h + ' de ' + lv.hearts + ' corazones</h2><p>' + (h >= lv.hearts ? 'Tienes todos tus corazones. Cada error en una lección quita uno.' : 'Recuperas un corazón cada ' + lv.regen + ' minutos (el próximo en ' + nextHeartMin(k) + ' min). Mañana se llenan todos.') + '</p>' +
      (h < lv.hearts ? '<div class="mrow"><button class="btn wide" id="hPr">Practicar para ganar 1 corazón</button><button class="btn gold wide" id="hBuy"' + (k.st.gems < 15 ? ' disabled' : '') + '>Llenar corazones · ' + IC.gem + ' 15</button><button class="btn ghost wide" id="hX">Cerrar</button></div>' : '<div class="mrow"><button class="btn wide" id="hX">Entendido</button></div>'));
    $('#hX').onclick = closeModal;
    var pr = $('#hPr'); if (pr) pr.onclick = function () { closeModal(); startLesson(k.st.course, 0, 0, true); };
    var by = $('#hBuy'); if (by) by.onclick = function () { if (k.st.gems < 15) return; k.st.gems -= 15; k.st.hearts = lv.hearts; save(); SFX.coin(); closeModal(); renderHome(); };
  }

  /* ---------------- Premios ---------------- */
  function renderPrizes() {
    var k = KID(), st = k.st, lv = LV(k);
    var h = '<div class="card me"><span class="avw">' + ART.avatar(k.av, st.wear) + '</span><div><h3>' + esc(k.name) + '</h3><span style="color:var(--mut)">' + lv.n + ' · ' + lv.ages + '</span></div></div>' +
      '<div class="stats"><div class="stat">' + IC.flame + '<span><b>' + streakNow(st) + '</b><small>Racha actual</small></span></div><div class="stat">' + IC.bolt + '<span><b>' + st.xp + '</b><small>XP total</small></span></div><div class="stat">' + IC.gem + '<span><b>' + st.gems + '</b><small>Gemas</small></span></div><div class="stat"><span style="color:var(--gold)">' + IC.trophy + '</span><span><b>' + st.ach.length + ' / ' + ACH.length + '</b><small>Logros</small></span></div></div>';
    if (lv.tiny) {
      h += '<h2 class="ph2">Mis stickers</h2><div class="stk">' + STK.map(function (e, i) { return i < st.stickers ? '<span>' + e + '</span>' : '<span class="no">?</span>'; }).join('') + '</div>';
    }
    h += '<h2 class="ph2">Tienda de premios</h2><p style="color:var(--mut);margin:-6px 0 12px">Gana gemas en cada lección y viste a tu personaje.</p><div class="shop">' + Object.keys(ART.ACC).map(function (id) {
      var a = ART.ACC[id], own = st.owned.indexOf(id) >= 0, w = st.wear === id;
      var btn = own ? '<button class="btn ' + (w ? 'ghost' : '') + '" data-wear="' + id + '">' + (w ? 'Quitar' : 'Ponerme') + '</button>' : '<button class="btn gold" data-buy="' + id + '"' + (st.gems < a.p ? ' disabled' : '') + '>' + IC.gem + ' ' + a.p + '</button>';
      return '<div class="si' + (w ? ' wearing' : '') + '"><span class="avw">' + ART.avatar(k.av, id) + '</span><b>' + a.n + '</b>' + btn + '</div>';
    }).join('') + '</div>';
    h += '<h2 class="ph2">Logros</h2><div class="ach">' + ACH.map(function (a) { var on = st.ach.indexOf(a.id) >= 0; return '<div class="ab' + (on ? '' : ' no') + '" style="--ac:' + a.c + '"><div class="bd">' + IC[a.ic] + '</div><b>' + a.n + '</b><small>' + a.d + '</small></div>'; }).join('') + '</div>';
    return '<h1 class="ph">Premios</h1>' + h;
  }
  function bindPrizes() {
    var k = KID();
    $$('#main [data-buy]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-buy'), a = ART.ACC[id]; if (k.st.gems < a.p) return; k.st.gems -= a.p; k.st.owned.push(id); k.st.wear = id; var nw = checkAch(k); save(); SFX.win(); confetti(); renderHome(); if (LV(k).voice) say('¡Qué lindo! Te pusiste ' + a.n + '.'); nw.forEach(function (x) { toast(IC[x.ic], '¡Logro: ' + x.n + '!', x.d); }); }; });
    $$('#main [data-wear]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-wear'); k.st.wear = k.st.wear === id ? '' : id; save(); SFX.pop(); renderHome(); }; });
  }

  /* ---------------- Lección ---------------- */
  var L = null;
  function practiceItems(k) {
    var lv = LV(k), pool = [];
    lv.courses.forEach(function (c) { COURSES[c].units.forEach(function (u, ui) { for (var l = 0; l < 5; l++) if (k.st.done[c + ':' + ui + ':' + l]) pool.push([c, ui, l]); }); });
    if (!pool.length) pool.push([lv.courses[0], 0, 0]);
    var items = [];
    for (var i = 0; i < 4; i++) { var p = K.pick(pool); items = items.concat(K.shuffle(COURSES[p[0]].gen(p[1], p[2])).slice(0, 2)); }
    return items.slice(0, lv.per);
  }
  function startLesson(c, u, l, practice) {
    var k = KID(), lv = LV(k);
    if (lv.hearts && !practice && hearts(k) <= 0) { heartInfo(); return; }
    var items = practice ? practiceItems(k) : COURSES[c].gen(u, l);
    L = { c: c, u: u, l: l, key: c + ':' + u + ':' + l, q: items, ok: 0, mist: 0, firstMist: 0, start: Date.now(), combo: 0, maxCombo: 0, practice: practice, ended: false, total: items.length };
    closeModal(); show('les'); $('#lx').innerHTML = IC.x; renderLesson();
  }
  function lhp() { var k = KID(), lv = LV(k); $('#lhp').innerHTML = lv.hearts ? IC.heart + hearts(k) : ''; }
  function progress() { var p = L.ok / (L.ok + L.q.length); $('#lbar').style.width = Math.max(3, p * 100) + '%'; }
  function askHtml(it, lv) {
    var sp = it.say && (it.spk || lv.voice) ? '<button class="spk" data-say aria-label="Escuchar">' + IC.spk + '</button>' : '';
    if (lv.voice) return '<div class="ask">' + ART.TUKI() + '<div class="bub">' + sp + '<span>' + esc(it.prompt) + '</span></div></div>';
    return '<h2 class="q">' + esc(it.prompt) + '</h2>';
  }
  function speakItem(it) { if (it.say) say(it.say[0], it.say[1]); }
  function renderLesson() {
    var k = KID(), lv = LV(k), it = L.q[0];
    L.sel = null; L.built = []; L.inp = ''; L.locked = false; L.tries = 0;
    lhp(); progress(); $('#sheet').className = 'sheet'; $('#sheet').innerHTML = '';
    var body = $('#lbody'), foot = $('#lfoot'), chk = $('#lcheck');
    body.className = 'lbody' + (lv.tiny ? ' tiny' : '');
    var h = askHtml(it, lv);
    if (it.bigSpk) h += '<button class="spk big" data-say aria-label="Escuchar otra vez">' + IC.spk + '</button>';
    if (it.big) h += '<div class="big">' + it.big + '</div>';
    if (it.src) h += '<div class="src">' + (it.srcLang === 'en' ? '<button class="spk" data-say aria-label="Escuchar">' + IC.spk + '</button>' : '') + '<span>' + esc(it.src) + '</span></div>';
    if (it.type === 'choice') {
      var cols = it.opts.length === 4 ? 2 : it.opts.length;
      h += '<div class="opts ' + (it.lay || 'list') + ' ' + (it.cls || '') + '" style="--cols:' + cols + '">' + it.opts.map(function (o, i) { return '<button class="opt" data-i="' + i + '">' + o.l + '</button>'; }).join('') + '</div>';
    } else if (it.type === 'build') {
      if (it.kid) body.classList.add('kid-t');
      h += '<div class="bans" id="bans"></div><div class="bank" id="bank">' + it.tiles.map(function (t, i) { return '<button class="tile" data-t="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>';
    } else if (it.type === 'num') {
      var ex = it.keys === 'neg' ? '<button data-k="-" aria-label="Menos">−</button>' : (it.keys === 'dot' ? '<button data-k=".">.</button>' : '<span></span>');
      h += '<div class="numd empty" id="numd">?</div><div class="pad' + (it.kid ? ' kidpad' : '') + '">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button data-k="' + n + '">' + n + '</button>'; }).join('') + ex + '<button data-k="0">0</button><button data-k="del" class="del" aria-label="Borrar">' + IC.back + '</button></div>';
    } else if (it.type === 'match') {
      var left = K.shuffle(it.pairs.map(function (p, i) { return [p[0], i]; })), right = K.shuffle(it.pairs.map(function (p, i) { return [p[1], i]; }));
      L.m = { a: null, b: null, left: 0 };
      h += '<div class="match' + (it.big1 ? ' b1' : '') + '"><div class="col">' + left.map(function (x) { return '<button class="opt" data-side="a" data-p="' + x[1] + '">' + esc(x[0]) + '</button>'; }).join('') + '</div><div class="col">' + right.map(function (x) { return '<button class="opt" data-side="b" data-p="' + x[1] + '">' + esc(x[0]) + '</button>'; }).join('') + '</div></div>';
    }
    body.innerHTML = h; body.scrollTop = 0;
    var instant = it.type === 'match' || (it.type === 'choice' && lv.instant);
    foot.classList.toggle('hide', instant);
    chk.disabled = true; chk.textContent = 'Comprobar'; chk.className = 'btn wide';
    if (it.auto || lv.voice) setTimeout(function () { if (L && L.q[0] === it) speakItem(it); }, 350);
  }
  $('#lbody').addEventListener('click', function (e) {
    if (!L || L.locked) return;
    var it = L.q[0], lv = LV(), t;
    if ((t = e.target.closest('[data-say]'))) { t.classList.remove('on'); void t.offsetWidth; t.classList.add('on'); speakItem(it); if (it.type === 'build' && it.srcLang === 'en') say(it.say[0], 'en'); return; }
    if (it.type === 'choice' && (t = e.target.closest('.opt'))) {
      var o = it.opts[+t.getAttribute('data-i')];
      if (t.classList.contains('gone')) return;
      if (o.say) say(o.say[0], o.say[1]); else SFX.tap();
      if (lv.instant) { pickInstant(t, o, it, lv); return; }
      $$('#lbody .opt').forEach(function (b) { b.classList.remove('sel'); }); t.classList.add('sel'); L.sel = o.v; $('#lcheck').disabled = false; return;
    }
    if (it.type === 'build' && (t = e.target.closest('.tile'))) {
      SFX.tap();
      if (t.parentNode.id === 'bank') { var i = +t.getAttribute('data-t'); L.built.push(i); t.classList.add('used'); }
      else { var j = +t.getAttribute('data-t'); L.built = L.built.filter(function (x) { return x !== j; }); var bt = $('#bank [data-t="' + j + '"]'); if (bt) bt.classList.remove('used'); }
      $('#bans').innerHTML = L.built.map(function (x) { return '<button class="tile" data-t="' + x + '">' + esc(it.tiles[x]) + '</button>'; }).join('');
      $('#lcheck').disabled = !L.built.length; return;
    }
    if (it.type === 'num' && (t = e.target.closest('[data-k]'))) { numKey(t.getAttribute('data-k')); return; }
    if (it.type === 'match' && (t = e.target.closest('.opt'))) { matchTap(t, it); }
  });
  function numKey(k) {
    var it = L.q[0]; if (!it || it.type !== 'num' || L.locked) return;
    SFX.tap();
    if (k === 'del') L.inp = L.inp.slice(0, -1);
    else if (k === '-') L.inp = L.inp.charAt(0) === '-' ? L.inp.slice(1) : '-' + L.inp;
    else if (k === '.') { if (L.inp.indexOf('.') < 0) L.inp += (L.inp === '' || L.inp === '-' ? '0.' : '.'); }
    else if (L.inp.replace(/[-.]/g, '').length < 7) L.inp += k;
    var d = $('#numd'); d.textContent = L.inp ? L.inp.replace('-', '−') : '?'; d.classList.toggle('empty', !L.inp);
    $('#lcheck').disabled = !/\d/.test(L.inp);
  }
  function matchTap(t, it) {
    if (t.classList.contains('done')) return;
    var side = t.getAttribute('data-side');
    if (side === 'b' && it.sayR) say(t.textContent, it.sayR); else SFX.tap();
    $$('#lbody .opt[data-side="' + side + '"]').forEach(function (b) { b.classList.remove('sel'); });
    t.classList.add('sel'); L.m[side] = t;
    if (L.m.a && L.m.b) {
      var a = L.m.a, b = L.m.b; L.m.a = L.m.b = null;
      if (a.getAttribute('data-p') === b.getAttribute('data-p')) {
        [a, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('ok'); });
        setTimeout(function () { a.classList.add('done'); b.classList.add('done'); }, 280);
        L.m.left++; if (it.sayR) { } else SFX.pop();
        if (L.m.left === it.pairs.length) { L.locked = true; setTimeout(function () { feedback(true); }, 520); }
      } else {
        [a, b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('no'); }); SFX.bad(); L.matchMist = (L.matchMist || 0) + 1;
        setTimeout(function () { a.classList.remove('no'); b.classList.remove('no'); }, 500);
      }
    }
  }
  function pickInstant(t, o, it, lv) {
    var ok = o.v === it.ans;
    if (lv.tiny) {
      if (ok) {
        L.locked = true; t.classList.add('ok'); SFX.ok(); if (!L.tries) L.combo++;
        $$('#lbody .opt').forEach(function (b) { if (b !== t) b.classList.add('gone'); });
        say(it.yay || K.pick(PRAISE));
        L.ok++; L.q.shift(); progress();
        setTimeout(function () { if (!L) return; L.q.length ? renderLesson() : finish(); }, 1900);
      } else {
        L.tries++; L.mist++; L.combo = 0; t.classList.add('no'); SFX.bad();
        say(K.pick(['¡Casi! Intenta otra vez.', 'Mmm, ese no es. ¡Prueba otra vez!', '¡Tú puedes! Busca otra vez.']));
        setTimeout(function () { t.classList.remove('no'); t.classList.add('gone'); speakItem(it); }, 1500);
      }
      return;
    }
    L.sel = o.v; t.classList.add('sel'); check();
  }
  function check() {
    if (!L || L.locked) return;
    var it = L.q[0], ok = false;
    if (it.type === 'choice') { if (L.sel == null) return; ok = L.sel === it.ans; $$('#lbody .opt').forEach(function (b) { var o = it.opts[+b.getAttribute('data-i')]; b.classList.remove('sel'); if (o.v === it.ans) b.classList.add('ok'); else if (o.v === L.sel) b.classList.add('no'); }); }
    else if (it.type === 'build') { var norm = function (s) { return s.toLowerCase().replace(/[¿?¡!.,']/g, '').replace(/\s+/g, ' ').trim(); }; ok = norm(L.built.map(function (i) { return it.tiles[i]; }).join(it.join)) === norm(it.ans.join(it.join)); }
    else if (it.type === 'num') { ok = Math.abs(parseFloat(L.inp) - it.ans) < 1e-9; }
    L.locked = true; feedback(ok);
  }
  $('#lcheck').addEventListener('click', function () { if (L && !L.locked) check(); });
  function feedback(ok) {
    var k = KID(), lv = LV(k), it = L.q[0], sh = $('#sheet');
    L.q.shift();
    if (ok) { L.ok++; L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo); SFX.ok(); }
    else {
      L.mist++; L.combo = 0; SFX.bad();
      var copy = JSON.parse(JSON.stringify(it)); copy.opts && (copy.opts = K.shuffle(copy.opts)); copy.tiles && (copy.tiles = K.shuffle(copy.tiles)); L.q.push(copy);
      if (lv.hearts && !L.practice) { if (k.st.hearts >= lv.hearts) k.st.heartsAt = Date.now(); k.st.hearts = Math.max(0, hearts(k) - 1); save(); lhp(); }
    }
    progress();
    var cb = $('#combo'); if (ok && L.combo >= 3) { cb.textContent = '¡' + L.combo + ' seguidas!'; cb.classList.add('on'); } else cb.classList.remove('on');
    var praise = K.pick(PRAISE);
    sh.innerHTML = '<div class="sh"><div class="shr"><span class="shi">' + (ok ? IC.check : IC.x) + '</span><div><h3>' + (ok ? praise : (lv.voice ? '¡Casi!' : 'Respuesta correcta:')) + '</h3>' + (ok ? (it.after && !lv.voice ? '<p>' + esc(it.after[0]) + '</p>' : '') : '<p class="ans">' + (lv.voice ? 'Era: ' : '') + (it.ansL || '') + '</p>') + '</div></div><button class="btn wide ' + (ok ? 'okc' : 'badc') + '" id="shGo">Continuar</button></div>';
    sh.className = 'sheet up ' + (ok ? 'ok' : 'bad');
    $('#lfoot').classList.add('hide');
    if (ok && it.after) say(it.after[0], it.after[1]); else if (lv.voice) say(ok ? praise : '¡Casi! Lo practicamos otra vez.');
    setTimeout(function () { var b = $('#shGo'); if (b) b.focus({ preventScroll: true }); }, 50);
  }
  $('#sheet').addEventListener('click', function (e) { if (e.target.closest('#shGo')) next(); });
  function next() {
    var k = KID(), lv = LV(k);
    $('#sheet').className = 'sheet';
    if (lv.hearts && !L.practice && !lv.soft && hearts(k) <= 0) return outOfHearts();
    if (!L.q.length) return finish();
    renderLesson();
  }
  function outOfHearts() {
    var k = KID(); shush(); L = null;
    show('res');
    $('#resIn').innerHTML = ART.TUKI() + '<h1>¡Uy! Sin corazones</h1><p>Respira, no pasa nada. Recuperas un corazón cada ' + LV(k).regen + ' minutos, o puedes practicar para ganar uno ahora.</p><button class="btn" id="rPr">Practicar</button><button class="btn ghost" id="rHome">Volver al camino</button>';
    $('#rPr').onclick = function () { startLesson(k.st.course, 0, 0, true); };
    $('#rHome').onclick = function () { show('home'); renderHome(); };
  }
  $('#lx').addEventListener('click', function () {
    if (!L) return;
    modal('<h2>¿Quieres salir?</h2><p>Si sales ahora, pierdes el avance de esta lección.</p><div class="mrow"><button class="btn wide" id="qStay">Seguir aprendiendo</button><button class="btn ghost wide" id="qGo">Salir</button></div>');
    $('#qStay').onclick = closeModal;
    $('#qGo').onclick = function () { closeModal(); shush(); L = null; show('home'); renderHome(); };
  });
  document.addEventListener('keydown', function (e) {
    if ($('#modal').classList.contains('on')) { if (e.key === 'Escape') closeModal(); return; }
    if (!$('#les').classList.contains('on') || !L) return;
    var sh = $('#sheet');
    if (e.key === 'Enter') { e.preventDefault(); if (sh.classList.contains('up')) next(); else if (!$('#lcheck').disabled) check(); return; }
    var it = L.q[0]; if (!it || L.locked) return;
    if (it.type === 'num') { if (/^[0-9]$/.test(e.key)) numKey(e.key); else if (e.key === 'Backspace') numKey('del'); else if (e.key === '-') numKey('-'); else if (e.key === '.' || e.key === ',') numKey('.'); }
    else if (it.type === 'choice' && /^[1-4]$/.test(e.key)) { var b = $$('#lbody .opt')[+e.key - 1]; if (b) b.click(); }
  });

  function finish() {
    var k = KID(), lv = LV(k), st = k.st, t = today(), secs = Math.round((Date.now() - L.start) / 1000);
    var perfect = L.mist === 0 && !(L.matchMist > 2), stars = L.mist === 0 ? 3 : (L.mist <= 2 ? 2 : 1);
    var xp = L.practice ? 5 : 10 + (perfect ? 5 : 0), gems = L.practice ? 2 : 5 + (perfect ? 3 : 0);
    var before = dayXp(st), wasStreak = streakNow(st), newDay = st.lastDay !== t;
    st.xp += xp; st.gems += gems; st.days[t] = before + xp; st.lessons++; if (perfect) st.perfect++;
    if (new Date().getHours() < 9) st.early = true;
    if (newDay) { st.streak = st.lastDay && diff(st.lastDay, t) === 1 ? st.streak + 1 : 1; st.lastDay = t; st.best = Math.max(st.best, st.streak); }
    if (!L.practice) { st.done[L.key] = Math.max(st.done[L.key] || 0, stars); }
    else if (lv.hearts) { hearts(k); st.hearts = Math.min(lv.hearts, st.hearts + 1); }
    var goalNow = before < lv.goal && st.days[t] >= lv.goal; if (goalNow) st.goals++;
    var sticker = null; if (lv.tiny && !L.practice) { sticker = STK[st.stickers % STK.length]; st.stickers++; }
    var ks = Object.keys(st.days).sort(); while (ks.length > 90) delete st.days[ks.shift()];
    var nw = checkAch(k); save();
    var wasPractice = L.practice; L = null; shush();
    var total = xp;
    show('res'); SFX.win(); confetti();
    var steps = [];
    steps.push(function () {
      var mins = Math.floor(secs / 60), ss = secs % 60;
      $('#resIn').innerHTML = (lv.tiny ? ART.avatar(k.av, st.wear) : ART.TUKI()) + '<h1>' + (wasPractice ? '¡Buena práctica!' : (perfect ? '¡Lección perfecta!' : '¡Lección completada!')) + '</h1>' +
        (wasPractice ? (lv.hearts ? '<p>Ganaste un corazón.</p>' : '') : '<div class="bigstars">' + [1, 2, 3].map(function (n) { return '<span class="' + (n <= stars ? 'y' : '') + '">' + IC.star + '</span>'; }).join('') + '</div>') +
        '<div class="tiles"><div class="rt" style="--tc:#ffb020"><small>XP ganados</small><b>' + IC.bolt + total + '</b></div><div class="rt" style="--tc:#1e9bea"><small>Gemas</small><b>' + IC.gem + gems + '</b></div><div class="rt" style="--tc:#1fae5b"><small>Tiempo</small><b>' + mins + ':' + pad2(ss) + '</b></div></div>' +
        '<button class="btn" id="rNext">Continuar</button>';
      if (lv.voice) say(perfect ? '¡Lección perfecta! ¡Eres increíble!' : '¡Lección completada! ¡Muy bien!');
    });
    if (sticker) steps.push(function () { $('#resIn').innerHTML = '<div class="sticker">' + sticker + '</div><h1>¡Ganaste un sticker!</h1><p>Míralo en Premios, en tu álbum.</p><button class="btn" id="rNext">¡Yupi!</button>'; SFX.pop(); say('¡Ganaste un sticker nuevo!'); });
    if (newDay) steps.push(function () { var s = st.streak; $('#resIn').innerHTML = '<div class="flame-big">' + IC.flame + '</div><div class="streakn">' + s + '</div><h1>' + (s === 1 ? '¡Empezaste tu racha!' : '¡' + s + ' días seguidos!') + '</h1><p>' + (s === 1 ? 'Vuelve mañana para que crezca tu fuego.' : (wasStreak ? 'Tu racha sigue creciendo. ¡Vuelve mañana!' : 'Vuelve mañana para no perderla.')) + '</p><button class="btn" id="rNext">¡Genial!</button>'; SFX.coin(); if (lv.voice) say(s === 1 ? '¡Empezaste tu racha! Vuelve mañana.' : '¡' + s + ' días seguidos!'); });
    if (goalNow) steps.push(function () { $('#resIn').innerHTML = '<div class="flame-big" style="color:var(--gold)">' + IC.target + '</div><h1>¡Meta del día cumplida!</h1><p>Ganaste ' + st.days[t] + ' XP hoy.</p><button class="btn" id="rNext">Continuar</button>'; SFX.coin(); if (lv.voice) say('¡Cumpliste tu meta del día!'); });
    var i = 0;
    var run = function () { if (i >= steps.length) { show('home'); renderHome.did = false; renderHome(); nw.forEach(function (a) { toast(IC[a.ic], '¡Logro: ' + a.n + '!', a.d + ' · +10 gemas'); }); return; } steps[i++](); var b = $('#rNext'); b.onclick = run; setTimeout(function () { b.focus({ preventScroll: true }); }, 60); };
    run();
  }
  $('#res').addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = $('#rNext'); if (b && document.activeElement !== b) b.click(); } });

  /* ---------------- Arranque ---------------- */
  renderPick();
  if (location.hash === '#instalar') installHelp();
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { }); });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) shush(); else if ($('#home').classList.contains('on')) renderHome(); });
})();
