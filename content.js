/* Contenido y generadores de ejercicios. Todo en español. */
'use strict';
var K = (function () {
  var R = function (n) { return Math.floor(Math.random() * n); };
  var pick = function (a) { return a[R(a.length)]; };
  var rnd = function (a, b) { return a + R(b - a + 1); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var sample = function (a, n) { return shuffle(a).slice(0, n); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : Math.abs(a); };
  var uniq = function (a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); };
  var minus = function (v) { return String(v).replace(/-/g, '−'); };

  /* ---------- constructores de ejercicios ---------- */
  function mc(prompt, ans, dis, o) {
    o = o || {};
    var vals = uniq([String(ans)].concat(dis.map(String).filter(function (v) { return v !== String(ans); }))).slice(0, o.n || 4);
    var lab = o.lab || function (v) { return esc(minus(v)); };
    var it = { type: 'choice', prompt: prompt, ans: String(ans), opts: shuffle(vals).map(function (v) { return { v: v, l: lab(v), say: o.sayOpt ? o.sayOpt(v) : null }; }) };
    for (var k in o) if (k !== 'lab' && k !== 'n' && k !== 'sayOpt') it[k] = o[k];
    it.ansL = lab(String(ans));
    return it;
  }
  function num(prompt, ans, o) {
    o = o || {};
    var it = { type: 'num', prompt: prompt, ans: ans, ansL: esc(minus(ans)) };
    for (var k in o) it[k] = o[k];
    return it;
  }
  function build(prompt, answerTokens, extra, o) {
    o = o || {};
    var tiles = shuffle(answerTokens.concat(extra || []));
    var it = { type: 'build', prompt: prompt, ans: answerTokens, tiles: tiles, join: o.join == null ? ' ' : o.join, ansL: esc(answerTokens.join(o.join == null ? ' ' : o.join)) };
    for (var k in o) if (k !== 'join') it[k] = o[k];
    return it;
  }
  function match(prompt, pairs, o) {
    var it = { type: 'match', prompt: prompt, pairs: pairs };
    o = o || {};
    for (var k in o) it[k] = o[k];
    return it;
  }
  var eqh = function (h) { return '<div class="eq">' + h + '</div>'; };
  var FR = function (n, d) { return '<span class="frac"><b>' + n + '</b><b>' + d + '</b></span>'; };
  var frl = function (v) { var p = String(v).split('/'); return FR(p[0], p[1]); };
  var emo = function (e, cls) { return '<div class="emo ' + (cls || '') + '">' + e + '</div>'; };
  var tokens = function (s) { return s.replace(/[¿?¡!.,]/g, '').split(/\s+/).filter(Boolean); };
  var near = function (n, lo, hi, k) {
    k = k || 2; var out = [], d = 1, tries = 0;
    while (out.length < k && tries < 50) { tries++; var c = n + (R(2) ? d : -d); if (c >= lo && c <= hi && c !== n && out.indexOf(c) < 0) out.push(c); if (tries % 2 === 0) d++; }
    while (out.length < k) { var x = rnd(lo, hi); if (x !== n && out.indexOf(x) < 0) out.push(x); }
    return out;
  };
  var cop = function (d) { var n; do { n = rnd(1, d - 1); } while (gcd(n, d) !== 1); return n; };

  /* ===================== NIVEL GRANDES (8 a 12) ===================== */
  var EN = [
    { t: 'Saludos', d: 'Presentarte y saludar',
      w: [['hola', 'hello'], ['adiós', 'goodbye'], ['por favor', 'please'], ['gracias', 'thank you'], ['buenos días', 'good morning'], ['buenas noches', 'good night'], ['amigo', 'friend'], ['nombre', 'name'], ['perdón', 'sorry'], ['sí', 'yes'], ['maestra', 'teacher'], ['escuela', 'school']],
      s: [['Me llamo Leo', 'My name is Leo'], ['Mucho gusto', 'Nice to meet you'], ['¿Cómo estás?', 'How are you?'], ['Estoy bien, gracias', 'I am fine, thank you'], ['¿De dónde eres?', 'Where are you from?'], ['Soy de Ecuador', 'I am from Ecuador'], ['Hasta luego', 'See you later'], ['Ella es mi amiga', 'She is my friend']] },
    { t: 'Familia y casa', d: 'Tu familia y tu hogar',
      w: [['mamá', 'mother'], ['papá', 'father'], ['hermano', 'brother'], ['hermana', 'sister'], ['abuela', 'grandmother'], ['abuelo', 'grandfather'], ['casa', 'house'], ['cocina', 'kitchen'], ['dormitorio', 'bedroom'], ['perro', 'dog'], ['gato', 'cat'], ['bebé', 'baby']],
      s: [['Tengo una hermana', 'I have a sister'], ['Mi papá es alto', 'My father is tall'], ['El gato está en la cocina', 'The cat is in the kitchen'], ['Esta es mi casa', 'This is my house'], ['Mi hermano juega fútbol', 'My brother plays soccer'], ['Vivimos en una casa grande', 'We live in a big house'], ['Mi abuela cocina muy bien', 'My grandmother cooks very well'], ['El perro duerme', 'The dog sleeps']] },
    { t: 'Comida', d: 'Pedir y hablar de comida',
      w: [['manzana', 'apple'], ['pan', 'bread'], ['agua', 'water'], ['leche', 'milk'], ['arroz', 'rice'], ['pollo', 'chicken'], ['pescado', 'fish'], ['queso', 'cheese'], ['jugo', 'juice'], ['desayuno', 'breakfast'], ['almuerzo', 'lunch'], ['huevo', 'egg']],
      s: [['Como arroz y pollo', 'I eat rice and chicken'], ['Ella toma jugo de naranja', 'She drinks orange juice'], ['Quiero agua, por favor', 'I want water, please'], ['El desayuno está listo', 'Breakfast is ready'], ['Me gusta el queso', 'I like cheese'], ['Tengo hambre', 'I am hungry'], ['La sopa está caliente', 'The soup is hot'], ['Comemos pescado los viernes', 'We eat fish on Fridays']] },
    { t: 'Rutina diaria', d: 'Lo que haces cada día',
      w: [['despertarse', 'wake up'], ['leer', 'read'], ['correr', 'run'], ['nadar', 'swim'], ['jugar', 'play'], ['dormir', 'sleep'], ['tarea', 'homework'], ['siempre', 'always'], ['nunca', 'never'], ['todos los días', 'every day'], ['mañana (la)', 'morning'], ['noche', 'night']],
      s: [['Me despierto a las siete', 'I wake up at seven'], ['Él va a la escuela en bus', 'He goes to school by bus'], ['Hago mi tarea todos los días', 'I do my homework every day'], ['Ellos nunca duermen tarde', 'They never sleep late'], ['Ella lee un libro', 'She reads a book'], ['Jugamos después de la escuela', 'We play after school'], ['Siempre me lavo los dientes', 'I always brush my teeth'], ['Corro en el parque', 'I run in the park']] },
    { t: 'Ciudad y viajes', d: 'Moverte por la ciudad',
      w: [['calle', 'street'], ['parque', 'park'], ['playa', 'beach'], ['aeropuerto', 'airport'], ['hospital', 'hospital'], ['tienda', 'store'], ['izquierda', 'left'], ['derecha', 'right'], ['boleto', 'ticket'], ['mapa', 'map'], ['cerca', 'near'], ['lejos', 'far']],
      s: [['La playa está cerca', 'The beach is near'], ['Gira a la izquierda en el parque', 'Turn left at the park'], ['¿Dónde está el aeropuerto?', 'Where is the airport?'], ['Necesito un boleto', 'I need a ticket'], ['La tienda está cerrada', 'The store is closed'], ['Vamos a la playa', "Let's go to the beach"], ['El hospital está lejos', 'The hospital is far'], ['Tengo un mapa', 'I have a map']] },
    { t: 'Pasado simple', d: 'Contar lo que ya pasó',
      w: [['fui', 'went'], ['comí', 'ate'], ['vi', 'saw'], ['jugué', 'played'], ['fue / era', 'was'], ['tuve', 'had'], ['ayer', 'yesterday'], ['compré', 'bought'], ['hice', 'made'], ['miré', 'watched'], ['visité', 'visited'], ['la semana pasada', 'last week']],
      s: [['Ayer jugué fútbol', 'Yesterday I played soccer'], ['Fuimos a la playa', 'We went to the beach'], ['Ella comió un sándwich', 'She ate a sandwich'], ['Vi un perro grande', 'I saw a big dog'], ['Ellos miraron una película', 'They watched a movie'], ['Fue un gran día', 'It was a great day'], ['Visité a mi abuela', 'I visited my grandmother'], ['Hice un pastel', 'I made a cake']] },
    { t: 'Planes y futuro', d: 'Hablar de lo que vendrá',
      w: [['mañana', 'tomorrow'], ['el próximo año', 'next year'], ['viajar', 'travel'], ['aprender', 'learn'], ['tal vez', 'maybe'], ['fin de semana', 'weekend'], ['plan', 'plan'], ['sueño', 'dream'], ['construir', 'build'], ['ganar', 'win'], ['pronto', 'soon'], ['futuro', 'future']],
      s: [['Viajaré mañana', 'I will travel tomorrow'], ['Vamos a jugar', 'We are going to play'], ['Tal vez lloverá', 'Maybe it will rain'], ['¿Qué harás este fin de semana?', 'What will you do this weekend?'], ['Quiero ser ingeniero', 'I want to be an engineer'], ['Aprenderé a nadar', 'I will learn to swim'], ['Ganaremos el partido', 'We will win the game'], ['Te veré pronto', 'I will see you soon']] }
  ];
  var EN_FILL = ['the', 'a', 'is', 'are', 'you', 'he', 'she', 'it', 'to', 'in', 'on', 'at', 'do', 'not', 'my', 'your', 'we', 'have', 'go'];
  var ES_FILL = ['el', 'la', 'un', 'una', 'es', 'de', 'en', 'mi', 'tu', 'muy', 'no', 'y', 'con'];

  function enLesson(u, l) {
    var U = EN[u], words = shuffle(U.w), sents = shuffle(U.s), wi = 0, si = 0;
    var W = function () { return words[(wi++) % words.length]; };
    var S = function () { return sents[(si++) % sents.length]; };
    var allEn = U.w.map(function (p) { return p[1]; });
    var allEs = U.w.map(function (p) { return p[0]; });
    var T = {
      enC: function () { var p = W(); return mc('¿Cómo se dice «' + p[0] + '» en inglés?', p[1], sample(allEn.filter(function (x) { return x !== p[1]; }), 3), { lay: 'grid', sayOpt: function (v) { return [v, 'en']; }, after: [p[1], 'en'] }); },
      esC: function () { var p = W(); return mc('¿Qué significa?', p[0], sample(allEs.filter(function (x) { return x !== p[0]; }), 3), { lay: 'grid', big: '<div class="word en">' + esc(p[1]) + '</div>', say: [p[1], 'en'], spk: true }); },
      lis: function () { var p = W(); return mc('Escucha y elige lo que oyes', p[1], sample(allEn.filter(function (x) { return x !== p[1]; }), 3), { lay: 'grid', say: [p[1], 'en'], auto: true, bigSpk: true }); },
      mat: function () { var ps = sample(U.w, 4); return match('Une cada palabra con su pareja', ps.map(function (p) { return [p[0], p[1]]; }), { sayR: 'en' }); },
      bld: function () { var s = S(); var tk = tokens(s[1]); return build('Traduce esta frase', tk, sample(EN_FILL.filter(function (x) { return tk.indexOf(x) < 0; }), 3), { src: s[0], after: [s[1], 'en'] }); },
      rev: function () { var s = S(); var tk = tokens(s[0]); return build('Traduce al español', tk, sample(ES_FILL.filter(function (x) { return tk.indexOf(x) < 0; }), 3), { src: s[1], srcLang: 'en', say: [s[1], 'en'], spk: true }); },
      lbd: function () { var s = S(); var tk = tokens(s[1]); return build('Escucha y escribe lo que oyes', tk, sample(EN_FILL.filter(function (x) { return tk.indexOf(x) < 0; }), 3), { say: [s[1], 'en'], auto: true, bigSpk: true }); }
    };
    var plans = [
      ['enC', 'enC', 'esC', 'mat', 'lis', 'enC', 'bld', 'esC'],
      ['enC', 'mat', 'lis', 'bld', 'esC', 'bld', 'enC', 'lis'],
      ['bld', 'enC', 'rev', 'mat', 'lis', 'bld', 'esC', 'lbd'],
      ['bld', 'rev', 'lbd', 'mat', 'bld', 'enC', 'rev', 'lis'],
      ['bld', 'lbd', 'mat', 'rev', 'bld', 'esC', 'lbd', 'bld']
    ];
    return plans[Math.min(l, 4)].map(function (k) { return T[k](); });
  }

  var MA = [
    { t: 'Fracciones', d: 'Simplificar, sumar y comparar', g: [
      function (l) { var D = rnd(3, 9), N = cop(D), k = rnd(2, 4 + l); return mc('Simplifica la fracción', N + '/' + D, [N * k + '/' + D, N + '/' + D * k, (N + 1) + '/' + D, N + '/' + (D + 1)], { big: eqh(FR(N * k, D * k)), lab: frl, lay: 'grid' }); },
      function (l) { var d = pick([2, 3, 4, 5, 6, 8, 10]), n = cop(d), m = rnd(2, 6 + l * 2); return num('Calcula', n * m, { big: eqh(FR(n, d) + ' de ' + d * m) }); },
      function (l) { var d = rnd(5, 12), a = rnd(1, d - 2), b = rnd(1, d - 1 - a); return mc('Suma las fracciones', (a + b) + '/' + d, [(a + b) + '/' + (d * 2), (a * b) + '/' + d, (a + b + 1) + '/' + d, (Math.abs(a - b) || 2) + '/' + d], { big: eqh(FR(a, d) + ' + ' + FR(b, d)), lab: frl, lay: 'grid' }); },
      function () { var a, b, c, d; do { b = rnd(2, 9); d = rnd(2, 9); a = rnd(1, b - 1); c = rnd(1, d - 1); } while (a * d === b * c); var x = a + '/' + b, y = c + '/' + d; return mc('¿Cuál fracción es mayor?', a * d > b * c ? x : y, [a * d > b * c ? y : x], { lab: frl, n: 2, lay: 'two' }); }
    ], p: function () { var d = pick([2, 3, 4, 5]), m = rnd(2, 6); return ['1/' + d + ' de ' + d * m, String(m)]; } },
    { t: 'Decimales y porcentajes', d: 'El día a día con números', g: [
      function (l) { var p = pick([10, 20, 25, 50, 75, 5]), b = pick([20, 40, 60, 80, 100, 120, 200]) * (l > 2 ? 2 : 1); return num('¿Cuánto es el ' + p + '% de ' + b + '?', p * b / 100); },
      function () { var a = rnd(1, 9) + pick([0.5, 0.25, 0.75, 0.2, 0.4]), b = rnd(1, 5) + pick([0.5, 0.25, 0.1, 0.3]); return num('Suma los decimales', +(a + b).toFixed(2), { big: eqh(a + ' + ' + b), keys: 'dot' }); },
      function () { var a = +(rnd(101, 999) / 100).toFixed(2), m = pick([10, 100]); return num('Multiplica', +(a * m).toFixed(2), { big: eqh(a + ' × ' + m), keys: 'dot' }); },
      function () { var q = pick([['0.5', '1/2'], ['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.1', '1/10'], ['0.4', '2/5']]); return mc('¿Qué fracción es igual a ' + q[0] + '?', q[1], ['1/2', '1/4', '3/4', '1/5', '1/10', '2/5', '1/3'].filter(function (x) { return x !== q[1]; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3), { lab: frl, lay: 'grid' }); },
      function () { var price = pick([20, 40, 50, 80]), off = pick([10, 25, 50]); return num('Unos zapatos cuestan $' + price + ' y tienen ' + off + '% de descuento. ¿Cuánto pagas?', price - price * off / 100, { keys: 'dot' }); }
    ], p: function () { var p = pick([10, 25, 50]), b = pick([20, 40, 80, 100]); return [p + '% de ' + b, String(p * b / 100)]; } },
    { t: 'Potencias y raíces', d: 'Multiplicar rápido', g: [
      function (l) { var b = rnd(2, l > 2 ? 12 : 9), e = b === 2 ? rnd(2, 6) : (b <= 5 ? rnd(2, 3) : 2); return num('Calcula la potencia', Math.pow(b, e), { big: eqh(b + '<sup>' + e + '</sup>') }); },
      function (l) { var r = rnd(2, l > 2 ? 15 : 10); return num('Calcula la raíz cuadrada', r, { big: eqh('√' + r * r) }); },
      function () { var a, b, c, d; do { a = rnd(2, 6); b = rnd(2, 4); c = rnd(2, 6); d = rnd(2, 4); } while (Math.pow(a, b) === Math.pow(c, d)); var x = a + '^' + b, y = c + '^' + d; var lab = function (v) { var q = v.split('^'); return q[0] + '<sup>' + q[1] + '</sup>'; }; return mc('¿Cuál es mayor?', Math.pow(a, b) > Math.pow(c, d) ? x : y, [Math.pow(a, b) > Math.pow(c, d) ? y : x], { lab: lab, n: 2, lay: 'two' }); },
      function () { var e = rnd(2, 5); return num('Calcula', Math.pow(10, e), { big: eqh('10<sup>' + e + '</sup>') }); }
    ], p: function () { var b = rnd(2, 12); return [b + '²', String(b * b)]; } },
    { t: 'Números enteros', d: 'Positivos y negativos', g: [
      function () { var a = rnd(-15, 15), b = rnd(-15, -1); return num('Resuelve', a + b, { big: eqh(minus(a) + ' + (' + minus(b) + ')'), keys: 'neg' }); },
      function () { var a = rnd(-10, 10), b = rnd(5, 20); return num('Resuelve', a - b, { big: eqh(minus(a) + ' − ' + b), keys: 'neg' }); },
      function () { var a = rnd(-9, 9) || 3, b = rnd(-9, 9) || -2; return num('Multiplica', a * b, { big: eqh('(' + minus(a) + ') × (' + minus(b) + ')'), keys: 'neg' }); },
      function () { var s = []; while (s.length < 4) { var x = rnd(-20, 20); if (s.indexOf(x) < 0) s.push(x); } var m = Math.min.apply(null, s); return mc('¿Cuál número es el menor?', m, s.filter(function (x) { return x !== m; }), { lay: 'grid' }); },
      function () { var t = rnd(-8, 4), d = rnd(3, 12); return num('En la mañana hacía ' + minus(t) + ' °C y subió ' + d + ' grados. ¿Qué temperatura hace ahora?', t + d, { keys: 'neg' }); }
    ], p: function () { var a = rnd(-9, -1), b = rnd(1, 9); return [minus(a) + ' + ' + b, minus(a + b)]; } },
    { t: 'Ecuaciones', d: 'Encuentra la x', g: [
      function () { var x = rnd(2, 20), a = rnd(2, 30); return num('Encuentra el valor de x', x, { big: eqh('<i>x</i> + ' + a + ' = ' + (x + a)) }); },
      function () { var x = rnd(2, 12), a = rnd(2, 9); return num('Encuentra el valor de x', x, { big: eqh(a + '<i>x</i> = ' + a * x) }); },
      function () { var x = rnd(1, 10), a = rnd(2, 6), b = rnd(1, 15); return num('Encuentra el valor de x', x, { big: eqh(a + '<i>x</i> + ' + b + ' = ' + (a * x + b)) }); },
      function () { var x = rnd(2, 10), a = rnd(2, 5), b = rnd(1, a * x - 1); return num('Encuentra el valor de x', x, { big: eqh(a + '<i>x</i> − ' + b + ' = ' + (a * x - b)) }); },
      function (l) { if (l < 2) { var x0 = rnd(3, 15), b0 = rnd(2, 9); return num('Encuentra el valor de x', x0, { big: eqh('<i>x</i> − ' + b0 + ' = ' + (x0 - b0)) }); } var x = rnd(-8, -1), a = rnd(2, 9); return num('Encuentra el valor de x', x, { big: eqh('<i>x</i> + ' + a + ' = ' + minus(x + a)), keys: 'neg' }); }
    ], p: function () { var x = rnd(2, 9), a = rnd(1, 9); return ['x + ' + a + ' = ' + (x + a), 'x = ' + x]; } },
    { t: 'Geometría', d: 'Áreas, perímetros y ángulos', g: [
      function () { var w = rnd(3, 12), h = rnd(2, 9); return num('¿Cuál es el área del rectángulo? (en cm²)', w * h, { big: rectSvg(w, h) }); },
      function () { var w = rnd(3, 15), h = rnd(2, 10); return num('¿Cuál es el perímetro del rectángulo? (en cm)', 2 * (w + h), { big: rectSvg(w, h) }); },
      function () { var b = rnd(2, 8) * 2, h = rnd(3, 10); return num('¿Cuál es el área del triángulo? (en cm²)', b * h / 2, { big: triSvg(b, h) }); },
      function () { var a = rnd(30, 90), b = rnd(20, 150 - a); return num('Los ángulos de un triángulo suman 180°. ¿Cuánto mide el que falta?', 180 - a - b, { big: angSvg(a, b) }); },
      function () { var s = rnd(2, 12); return mc('Un cuadrado mide ' + s + ' cm de lado. ¿Cuál es su área?', s * s + ' cm²', [s * 4 + ' cm²', s * 2 + ' cm²', (s * s + s) + ' cm²'], { lay: 'grid' }); }
    ], p: function () { var s = rnd(2, 9); return ['Cuadrado de lado ' + s, 'Área ' + s * s]; } },
    { t: 'Proporciones', d: 'Razonar con números', g: [
      function () { var k = rnd(2, 5), p = rnd(2, 9), m = rnd(k + 1, 10); return num(k + ' cuadernos cuestan $' + k * p + '. ¿Cuánto cuestan ' + m + '?', m * p); },
      function () { var a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 6); return pick([num('Resuelve (primero la multiplicación)', a + b * c, { big: eqh(a + ' + ' + b + ' × ' + c) }), num('Resuelve (primero el paréntesis)', (a + b) * c, { big: eqh('(' + a + ' + ' + b + ') × ' + c) })]); },
      function () { var v = pick([40, 50, 60, 80, 90]), t = rnd(2, 5); return num('Un bus va a ' + v + ' km por hora. ¿Cuántos km recorre en ' + t + ' horas?', v * t); },
      function () { var p = rnd(2, 4), q = rnd(2, 5), m = rnd(2, 5); return num('Por cada ' + p + ' niños hay ' + q + ' niñas. Si hay ' + p * m + ' niños, ¿cuántas niñas hay?', q * m); }
    ], p: function () { var a = rnd(2, 9), b = rnd(2, 5), c = rnd(2, 5); return [a + ' + ' + b + ' × ' + c, String(a + b * c)]; } }
  ];

  function rectSvg(w, h) {
    var W = 200, H = Math.max(50, Math.min(130, 200 * h / w));
    return '<svg class="fig" viewBox="0 0 280 180" role="img" aria-label="Rectángulo de ' + w + ' por ' + h + ' cm"><rect x="' + (140 - W / 2) + '" y="' + (85 - H / 2) + '" width="' + W + '" height="' + H + '" rx="6" fill="var(--c)" fill-opacity=".18" stroke="var(--c)" stroke-width="4"/><text x="140" y="' + (85 + H / 2 + 26) + '" text-anchor="middle">' + w + ' cm</text><text x="' + (140 + W / 2 + 10) + '" y="' + 92 + '">' + h + ' cm</text></svg>';
  }
  function triSvg(b, h) {
    return '<svg class="fig" viewBox="0 0 280 180" role="img" aria-label="Triángulo de base ' + b + ' y altura ' + h + ' cm"><path d="M40 150 L240 150 L110 30 Z" fill="var(--c)" fill-opacity=".18" stroke="var(--c)" stroke-width="4" stroke-linejoin="round"/><path d="M110 30 L110 150" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 6"/><text x="140" y="174" text-anchor="middle">base ' + b + ' cm</text><text x="118" y="100">altura ' + h + '</text></svg>';
  }
  function angSvg(a, b) {
    return '<svg class="fig" viewBox="0 0 280 180" role="img" aria-label="Triángulo con ángulos de ' + a + ' y ' + b + ' grados"><path d="M30 150 L250 150 L150 25 Z" fill="var(--c)" fill-opacity=".18" stroke="var(--c)" stroke-width="4" stroke-linejoin="round"/><text x="52" y="140">' + a + '°</text><text x="206" y="140">' + b + '°</text><text x="138" y="70" font-weight="800">?</text></svg>';
  }

  function mixLesson(unit, l, n, withMatch) {
    var gens = shuffle(unit.g), out = [], seen = {};
    for (var i = 0; out.length < n; i++) {
      var it = gens[i % gens.length](l), key = it.prompt + '|' + (it.big || '') + '|' + it.ans;
      if (seen[key] && i < n * 4) continue;
      seen[key] = 1; out.push(it);
    }
    if (withMatch && unit.p) {
      var ps = [], rs = {}, tries = 0;
      while (ps.length < 4 && tries++ < 40) { var q = unit.p(); if (!rs[q[1]] && !rs['L' + q[0]]) { rs[q[1]] = 1; rs['L' + q[0]] = 1; ps.push(q); } }
      if (ps.length === 4) out.splice(Math.min(3, out.length - 1), 1, match('Une cada operación con su resultado', ps));
    }
    return out;
  }

  /* ===================== NIVEL EXPLORADORES (5 a 7) ===================== */
  var VOW = { a: [['🐝', 'abeja'], ['✈️', 'avión'], ['🌳', 'árbol'], ['🕷️', 'araña']], e: [['🐘', 'elefante'], ['⭐', 'estrella'], ['🧹', 'escoba']], i: [['🦎', 'iguana'], ['🏝️', 'isla'], ['⛪', 'iglesia']], o: [['🐻', 'oso'], ['🐑', 'oveja'], ['👁️', 'ojo']], u: [['🍇', 'uvas'], ['🦄', 'unicornio'], ['1️⃣', 'uno']] };
  var VL = ['a', 'e', 'i', 'o', 'u'];
  var letL = function (v) { return '<span class="let">' + v.toUpperCase() + ' <small>' + v + '</small></span>'; };
  var WD = [
    [{ w: 'mamá', s: ['ma', 'má'], e: '👩' }, { w: 'papá', s: ['pa', 'pá'], e: '👨' }, { w: 'mapa', s: ['ma', 'pa'], e: '🗺️' }, { w: 'papa', s: ['pa', 'pa'], e: '🥔' }, { w: 'puma', s: ['pu', 'ma'], e: '🐆' }, { w: 'pipa', s: ['pi', 'pa'], e: '🌻' }],
    [{ w: 'sol', s: ['sol'], e: '☀️' }, { w: 'sapo', s: ['sa', 'po'], e: '🐸' }, { w: 'luna', s: ['lu', 'na'], e: '🌙' }, { w: 'tomate', s: ['to', 'ma', 'te'], e: '🍅' }, { w: 'pato', s: ['pa', 'to'], e: '🦆' }, { w: 'pelota', s: ['pe', 'lo', 'ta'], e: '⚽' }, { w: 'maleta', s: ['ma', 'le', 'ta'], e: '🧳' }, { w: 'moto', s: ['mo', 'to'], e: '🏍️' }, { w: 'lupa', s: ['lu', 'pa'], e: '🔍' }, { w: 'sopa', s: ['so', 'pa'], e: '🍲' }],
    [{ w: 'dado', s: ['da', 'do'], e: '🎲' }, { w: 'casa', s: ['ca', 'sa'], e: '🏠' }, { w: 'cama', s: ['ca', 'ma'], e: '🛏️' }, { w: 'gato', s: ['ga', 'to'], e: '🐱' }, { w: 'coco', s: ['co', 'co'], e: '🥥' }, { w: 'nido', s: ['ni', 'do'], e: '🪺' }, { w: 'mano', s: ['ma', 'no'], e: '✋' }, { w: 'gota', s: ['go', 'ta'], e: '💧' }, { w: 'nube', s: ['nu', 'be'], e: '☁️' }, { w: 'loro', s: ['lo', 'ro'], e: '🦜' }, { w: 'mono', s: ['mo', 'no'], e: '🐵' }, { w: 'vaca', s: ['va', 'ca'], e: '🐮' }, { w: 'foca', s: ['fo', 'ca'], e: '🦭' }, { w: 'taza', s: ['ta', 'za'], e: '☕' }]
  ];
  var SYL = [['ma', 'me', 'mi', 'mo', 'mu', 'pa', 'pe', 'pi', 'po', 'pu'], ['sa', 'se', 'si', 'so', 'su', 'la', 'le', 'li', 'lo', 'lu', 'ta', 'te', 'ti', 'to', 'tu'], ['na', 'ne', 'ni', 'no', 'nu', 'da', 'de', 'di', 'do', 'du', 'ca', 'co', 'cu', 'ga', 'go', 'gu']];
  var SENT = [['El gato duerme.', '🐱'], ['El sol brilla.', '☀️'], ['La luna sale de noche.', '🌙'], ['El pato nada.', '🦆'], ['El perro come.', '🐶'], ['La vaca da leche.', '🐮'], ['El pez vive en el agua.', '🐟'], ['La pelota rebota.', '⚽'], ['El tomate es rojo.', '🍅'], ['La casa es grande.', '🏠'], ['El loro habla.', '🦜'], ['La nube da lluvia.', '🌧️'], ['El oso come miel.', '🐻'], ['La niña toma sopa.', '🍲'], ['El tren corre rápido.', '🚂']];
  var QA = [['¿Qué vuela?', '🐦', ['🐟', '🏠']], ['¿Qué es frío?', '🧊', ['🔥', '☀️']], ['¿Qué se come?', '🍌', ['🚗', '👟']], ['¿Quién nada?', '🐟', ['🐄', '🦒']], ['¿Qué da luz?', '💡', ['🪨', '🧦']], ['¿Qué tiene ruedas?', '🚗', ['🌳', '🐟']], ['¿Con qué se escribe?', '✏️', ['🍎', '🧸']], ['¿Dónde se duerme?', '🛏️', ['🚿', '🍳']], ['¿Qué te pones en los pies?', '👟', ['🎩', '🧤']], ['¿Qué es dulce?', '🍭', ['🧂', '🌶️']], ['¿Quién hace miau?', '🐱', ['🐶', '🐮']], ['¿Qué sale de noche?', '🌙', ['☀️', '🌈']]];
  var allWords = WD[0].concat(WD[1], WD[2]);
  var pool = function (u) { var p = []; for (var i = 0; i <= Math.min(u, 2); i++) p = p.concat(WD[i]); return p; };
  var sylPool = function (u) { var p = []; for (var i = 0; i <= Math.min(u, 2); i++) p = p.concat(SYL[i]); return p; };

  var gRead = {
    hearV: function () { var v = pick(VL); return mc('Escucha y toca la letra', v, sample(VL.filter(function (x) { return x !== v; }), 2), { lab: letL, say: ['Toca la letra ' + v + '.', 'es'], auto: true, bigSpk: true, lay: 'nums', n: 3 }); },
    picV: function () { var v = pick(VL), q = pick(VOW[v]); return mc('¿Con qué letra empieza?', v, sample(VL.filter(function (x) { return x !== v; }), 2), { lab: letL, big: emo(q[0]), say: [q[1] + '. ¿Con qué letra empieza ' + q[1] + '?', 'es'], auto: true, lay: 'nums', n: 3 }); },
    caseM: function () { var vs = sample(VL, 4); return match('Une la mayúscula con la minúscula', vs.map(function (v) { return [v.toUpperCase(), v]; }), { big1: true }); },
    hearS: function (u) { var p = sylPool(u), s = pick(p); return mc('Escucha y toca la sílaba', s, sample(p.filter(function (x) { return x !== s; }), 2), { say: [s, 'es'], auto: true, bigSpk: true, lay: 'nums', n: 3 }); },
    bldW: function (u) { var w = pick(WD[Math.min(u, 2)]); var ex = sample(sylPool(u).filter(function (x) { return w.s.indexOf(x) < 0; }), w.s.length > 2 ? 1 : 2); return build('Arma la palabra', w.s, ex, { join: '', big: emo(w.e), say: [w.w, 'es'], auto: true, kid: true }); },
    readW: function (u) { var p = pool(u), w = pick(p); var o = sample(p.filter(function (x) { return x.e !== w.e; }), 2).map(function (x) { return x.e; }); return mc('Lee la palabra y toca el dibujo', w.e, o, { big: '<div class="word">' + w.w + '</div>', say: ['Lee la palabra y toca el dibujo.', 'es'], auto: true, lay: 'pics', n: 3, lab: function (v) { return '<span class="emo">' + v + '</span>'; } }); },
    picW: function (u) { var p = pool(u), w = pick(p); return mc('¿Cuál palabra es?', w.w, sample(p.filter(function (x) { return x.w !== w.w; }), 2).map(function (x) { return x.w; }), { big: emo(w.e), say: ['¿Cuál palabra es? Léelas con calma.', 'es'], auto: true, lay: 'list', n: 3, cls: 'read' }); },
    readS: function () { var s = pick(SENT); var o = sample(SENT.filter(function (x) { return x[1] !== s[1]; }), 2).map(function (x) { return x[1]; }); return mc('Lee la frase y toca el dibujo', s[1], o, { big: '<div class="sent">' + s[0] + '</div>', say: ['Lee la frase y toca el dibujo.', 'es'], auto: true, lay: 'pics', n: 3, lab: function (v) { return '<span class="emo">' + v + '</span>'; } }); },
    bldS: function () { var s = pick(SENT); var tk = tokens(s[0]); return build('Escucha y ordena la frase', tk, [], { big: emo(s[1], 'sm'), say: [s[0], 'es'], auto: true, kid: true }); },
    miss: function () { var s = pick(SENT); var tk = tokens(s[0]); var w = tk[1]; var others = uniq(SENT.map(function (x) { return tokens(x[0])[1]; }).filter(function (x) { return x !== w; })); var shown = s[0].replace(' ' + w + ' ', ' ___ '); return mc('¿Qué palabra falta?', w, sample(others, 2), { big: emo(s[1], 'sm') + '<div class="sent">' + esc(shown) + '</div>', say: ['¿Qué palabra falta? Mira el dibujo.', 'es'], auto: true, lay: 'list', n: 3, cls: 'read' }); },
    qa: function () { var q = pick(QA); return mc(q[0], q[1], q[2], { big: '<div class="sent">' + q[0] + '</div>', say: ['Lee la pregunta y toca la respuesta.', 'es'], auto: true, lay: 'pics', n: 3, lab: function (v) { return '<span class="emo">' + v + '</span>'; } }); }
  };
  var READ = [
    { t: 'Las vocales', d: 'A, E, I, O, U', g: ['hearV', 'picV', 'caseM', 'picV', 'hearV', 'picV'] },
    { t: 'Sílabas con M y P', d: 'ma, pa, mi, po…', g: ['hearS', 'bldW', 'readW', 'hearS', 'picW', 'bldW'] },
    { t: 'Sílabas con S, L y T', d: 'sa, lu, to…', g: ['bldW', 'hearS', 'readW', 'bldW', 'picW', 'readW'] },
    { t: 'Sílabas con N, D, C y G', d: 'na, do, ca, go…', g: ['bldW', 'readW', 'hearS', 'picW', 'bldW', 'readW'] },
    { t: 'Mis primeras frases', d: 'Leer frases cortas', g: ['readS', 'bldS', 'miss', 'readS', 'bldS', 'miss'] },
    { t: 'Leo y entiendo', d: 'Preguntas para pensar', g: ['qa', 'readS', 'miss', 'qa', 'bldS', 'qa'] }
  ];
  function readLesson(u, l) {
    var U = READ[u], plan = shuffle(U.g), out = [], seen = {};
    for (var i = 0; out.length < 6 && i < 40; i++) {
      var it = gRead[plan[i % plan.length]](u === 0 ? 0 : (u <= 3 ? u - 1 : 2), l);
      var key = it.type + it.prompt + JSON.stringify(it.ans) + (it.big || '');
      if (seen[key]) continue; seen[key] = 1; out.push(it);
    }
    return out;
  }

  var OBJ = ['🍎', '⭐', '🐟', '🎈', '🍓', '🐞', '🌼', '🍪', '🦋', '🧁'];
  var objs = function (e, n, cross) { var h = ''; for (var i = 0; i < n; i++) h += '<span' + (cross && i >= n - cross ? ' class="x"' : '') + '>' + e + '</span>'; return '<div class="objs">' + h + '</div>'; };
  var nums = { lay: 'nums', n: 3 };
  var SUM = [
    { t: 'Contar hasta 10', d: '¿Cuántos hay?', g: [function (l) { var n = rnd(1, Math.min(10, 4 + l * 2)), e = pick(OBJ); return mc('¿Cuántos hay?', n, near(n, 1, 10), { big: objs(e, n), say: ['¿Cuántos hay? Cuenta con tu dedito.', 'es'], auto: true, lay: 'nums', n: 3 }); }] },
    { t: 'Sumas hasta 5', d: 'Juntar cosas', g: [function () { var a = rnd(1, 3), b = rnd(1, 5 - a), e = pick(OBJ); return mc('¿Cuánto es ' + a + ' + ' + b + '?', a + b, near(a + b, 1, 9), { big: '<div class="addp">' + objs(e, a) + '<b>+</b>' + objs(e, b) + '</div>', say: [a + ' más ' + b + '. ¿Cuánto es?', 'es'], auto: true, lay: 'nums', n: 3 }); }] },
    { t: 'Sumas hasta 10', d: 'Más grandes', g: [
      function () { var a = rnd(2, 6), b = rnd(1, 10 - a), e = pick(OBJ); return mc('¿Cuánto es ' + a + ' + ' + b + '?', a + b, near(a + b, 2, 12), { big: '<div class="addp">' + objs(e, a) + '<b>+</b>' + objs(e, b) + '</div>', say: [a + ' más ' + b + '. ¿Cuánto es?', 'es'], auto: true, lay: 'nums', n: 3 }); },
      function () { var a = rnd(1, 7), b = rnd(1, 10 - a); return num('Escribe el resultado', a + b, { big: eqh(a + ' + ' + b), say: [a + ' más ' + b, 'es'], auto: true, kid: true }); }
    ] },
    { t: 'Restas hasta 10', d: 'Quitar cosas', g: [
      function () { var a = rnd(3, 9), b = rnd(1, a - 1), e = pick(OBJ); return mc('¿Cuánto es ' + a + ' − ' + b + '?', a - b, near(a - b, 0, 10), { big: objs(e, a, b), say: ['Había ' + a + ' y se fueron ' + b + '. ¿Cuántos quedan?', 'es'], auto: true, lay: 'nums', n: 3 }); },
      function () { var a = rnd(2, 10), b = rnd(1, a); return num('Escribe el resultado', a - b, { big: eqh(a + ' − ' + b), say: [a + ' menos ' + b, 'es'], auto: true, kid: true }); }
    ] },
    { t: 'Sumas hasta 20', d: 'Números de dos cifras', g: [
      function () { var a = rnd(5, 12), b = rnd(2, 20 - a); return mc('¿Cuánto es ' + a + ' + ' + b + '?', a + b, near(a + b, 5, 25), { big: eqh(a + ' + ' + b), say: [a + ' más ' + b + '. ¿Cuánto es?', 'es'], auto: true, lay: 'nums', n: 3 }); },
      function () { var a = rnd(10, 15), b = rnd(1, 5); return num('Escribe el resultado', a + b, { big: eqh(a + ' + ' + b), say: [a + ' más ' + b, 'es'], auto: true, kid: true }); },
      function () { var a = rnd(11, 20), b = rnd(1, 9); return num('Escribe el resultado', a - b, { big: eqh(a + ' − ' + b), say: [a + ' menos ' + b, 'es'], auto: true, kid: true }); }
    ] },
    { t: 'Mayor y menor', d: 'Comparar números', g: [
      function () { var a = rnd(1, 20), b; do { b = rnd(1, 20); } while (b === a); return mc('¿Cuál número es mayor?', Math.max(a, b), [Math.min(a, b)], { say: ['¿Cuál número es mayor?', 'es'], auto: true, lay: 'nums', n: 2 }); },
      function () { var a = rnd(1, 20), b; do { b = rnd(1, 20); } while (b === a); return mc('¿Cuál número es menor?', Math.min(a, b), [Math.max(a, b)], { say: ['¿Cuál número es menor?', 'es'], auto: true, lay: 'nums', n: 2 }); },
      function () { var e = pick(OBJ), a = rnd(1, 8), b; do { b = rnd(1, 8); } while (b === a); var A = objs(e, a), B = objs(e, b); return mc('¿Dónde hay más?', a > b ? 'A' : 'B', [a > b ? 'B' : 'A'], { lab: function (v) { return v === 'A' ? A : B; }, say: ['¿Dónde hay más?', 'es'], auto: true, lay: 'two', n: 2 }); }
    ] }
  ];
  function sumLesson(u, l) { return mixLesson(SUM[u], l, 6, false); }

  /* ===================== NIVEL PEQUES (3 a 4) ===================== */
  var COL = [['rojo', '#e53935'], ['azul', '#1e88e5'], ['amarillo', '#fdd835'], ['verde', '#43a047'], ['naranja', '#fb8c00'], ['morado', '#8e24aa'], ['rosado', '#f06292'], ['café', '#8d6e63']];
  var blob = function (hex) { return '<svg viewBox="0 0 100 100" class="blob" aria-hidden="true"><path d="M50 8c22 0 40 14 40 38 0 26-20 46-42 46S10 76 10 50 28 8 50 8z" fill="' + hex + '"/><ellipse cx="36" cy="30" rx="13" ry="8" fill="#fff" opacity=".45" transform="rotate(-25 36 30)"/></svg>'; };
  var COLOBJ = [['🍎', 'la manzana', 'rojo'], ['🍓', 'la frutilla', 'rojo'], ['🍌', 'el guineo', 'amarillo'], ['🐥', 'el pollito', 'amarillo'], ['🐸', 'la rana', 'verde'], ['🥦', 'el brócoli', 'verde'], ['🍊', 'la naranja', 'naranja'], ['🥕', 'la zanahoria', 'naranja'], ['🍇', 'las uvas', 'morado'], ['🐳', 'la ballena', 'azul'], ['🐷', 'el cerdito', 'rosado'], ['🐻', 'el oso', 'café']];
  var SH = { 'círculo': '<circle cx="50" cy="50" r="38"/>', 'cuadrado': '<rect x="14" y="14" width="72" height="72" rx="6"/>', 'triángulo': '<path d="M50 10 L90 86 L10 86 Z" stroke-linejoin="round"/>', 'estrella': '<path d="m50 6 12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z"/>', 'corazón': '<path d="M50 88S10 62 10 34c0-13 10-22 21-22 9 0 15 5 19 12 4-7 10-12 19-12 11 0 21 9 21 22 0 28-40 54-40 54z"/>' };
  var SHN = Object.keys(SH);
  var shape = function (n, hex) { return '<svg viewBox="0 0 100 100" class="blob" aria-hidden="true"><g fill="' + hex + '">' + SH[n] + '</g></svg>'; };
  var AN = [['🐶', 'el perro', 'guau guau', 'ladra'], ['🐱', 'el gato', 'miau', 'maúlla'], ['🐮', 'la vaca', 'muuu', 'muge'], ['🦆', 'el pato', 'cuac cuac', ''], ['🦁', 'el león', 'grrr', 'ruge'], ['🐘', 'el elefante', '', ''], ['🐵', 'el mono', 'uh uh ah ah', ''], ['🐟', 'el pez', '', ''], ['🐴', 'el caballo', 'iiijiii', 'relincha'], ['🐑', 'la oveja', 'beee', 'bala'], ['🐷', 'el cerdo', 'oinc oinc', ''], ['🐥', 'el pollito', 'pío pío', ''], ['🐢', 'la tortuga', '', ''], ['🐸', 'la rana', 'croac croac', '']];
  var FRU = [['🍎', 'la manzana'], ['🍌', 'el guineo'], ['🍇', 'las uvas'], ['🍓', 'la frutilla'], ['🍉', 'la sandía'], ['🍊', 'la naranja'], ['🍍', 'la piña'], ['🥭', 'el mango']];
  var NUMW = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco'];
  var dots = function (n) { var h = ''; for (var i = 0; i < n; i++) h += '<i></i>'; return '<span class="nd"><b>' + n + '</b><span class="dots">' + h + '</span></span>'; };
  var art = function (s) { return s.replace(/^(el|la|las|los) /, ''); };
  var tiny = function (prompt, sayTxt, ans, dis, lab, yay, o) {
    var x = { say: [sayTxt, 'es'], auto: true, lay: 'pics', n: dis.length + 1, lab: lab, yay: yay };
    if (o) for (var k in o) x[k] = o[k];
    return mc(prompt, ans, dis, x);
  };
  var nOpt = function (l) { return l < 2 ? 1 : (l < 4 ? 2 : 3); };
  var TINY = [
    { t: 'Colores', d: 'Rojo, azul, amarillo…', g: [
      function (l) { var c = pick(COL.slice(0, l < 3 ? 4 : 8)); var d = sample(COL.filter(function (x) { return x[0] !== c[0]; }), nOpt(l)); return tiny('Toca el color ' + c[0], 'Toca el color ' + c[0] + '.', c[0], d.map(function (x) { return x[0]; }), function (v) { return blob(COL.filter(function (x) { return x[0] === v; })[0][1]); }, '¡Sí! Es el ' + c[0] + '.'); },
      function (l) { var o = pick(COLOBJ); var d = sample(COL.filter(function (x) { return x[0] !== o[2]; }), nOpt(l)); return tiny('¿De qué color es ' + o[1] + '?', '¿De qué color es ' + o[1] + '?', o[2], d.map(function (x) { return x[0]; }), function (v) { return blob(COL.filter(function (x) { return x[0] === v; })[0][1]); }, '¡Muy bien! ' + o[1].charAt(0).toUpperCase() + o[1].slice(1) + ' es de color ' + o[2] + '.', { big: emo(o[0], 'sm') }); }
    ] },
    { t: 'Formas', d: 'Círculo, cuadrado, estrella…', g: [
      function (l) { var s = pick(SHN), c = pick(COL)[1]; var d = sample(SHN.filter(function (x) { return x !== s; }), nOpt(l)); return tiny('Toca el ' + s, 'Toca el ' + s + '.', s, d, function (v) { return shape(v, c); }, '¡Genial! Ese es el ' + s + '.'); },
      function (l) { var s = pick(SHN); var d = sample(SHN.filter(function (x) { return x !== s; }), nOpt(l)); return tiny('Toca el ' + s, 'Toca el ' + s + '.', s, d, function (v) { return shape(v, COL[SHN.indexOf(v) % COL.length][1]); }, '¡Bravo! Es el ' + s + '.'); }
    ] },
    { t: 'Animales', d: '¿Dónde está el perro?', g: [
      function (l) { var a = pick(AN); var d = sample(AN.filter(function (x) { return x[0] !== a[0]; }), nOpt(l)); return tiny('¿Dónde está ' + a[1] + '?', '¿Dónde está ' + a[1] + '?', a[0], d.map(function (x) { return x[0]; }), function (v) { return '<span class="emo">' + v + '</span>'; }, '¡Sí! Es ' + a[1] + '.'); }
    ] },
    { t: '¿Quién hace…?', d: 'Los sonidos de los animales', g: [
      function (l) { var cand = AN.filter(function (x) { return x[2]; }), a = pick(cand); var d = sample(AN.filter(function (x) { return x[0] !== a[0]; }), nOpt(l)); return tiny('¿Quién hace «' + a[2] + '»?', '¿Quién hace ' + a[2] + '?', a[0], d.map(function (x) { return x[0]; }), function (v) { return '<span class="emo">' + v + '</span>'; }, '¡Sí! ' + a[1].charAt(0).toUpperCase() + a[1].slice(1) + ' hace ' + a[2] + '.'); }
    ] },
    { t: 'Contar hasta 5', d: 'Uno, dos, tres…', g: [
      function (l) { var n = rnd(1, l < 2 ? 3 : 5), e = pick(['⭐', '🍎', '🎈', '🐟', '🌼']); var nm = { '⭐': ['estrellas', 'estrella'], '🍎': ['manzanas', 'manzana'], '🎈': ['globos', 'globo'], '🐟': ['peces', 'pez'], '🌼': ['flores', 'flor'] }[e]; var d = near(n, 1, 5, nOpt(l) > 1 ? 2 : 1); var masc = e === '🎈' || e === '🐟'; var w = n === 1 ? (masc ? 'un' : 'una') : NUMW[n]; return tiny('¿Cuántos hay?', '¿Cuántos ' + nm[0] + ' hay? Vamos a contar.', n, d, function (v) { return dots(+v); }, '¡Muy bien! Hay ' + w + ' ' + (n === 1 ? nm[1] : nm[0]) + '.', { big: objs(e, n), lay: 'nums' }); }
    ] },
    { t: 'Frutas', d: 'Manzana, guineo, piña…', g: [
      function (l) { var f = pick(FRU); var d = sample(FRU.filter(function (x) { return x[0] !== f[0]; }), nOpt(l)); return tiny('Toca ' + f[1], 'Toca ' + f[1] + '.', f[0], d.map(function (x) { return x[0]; }), function (v) { return '<span class="emo">' + v + '</span>'; }, '¡Rico! Es ' + f[1] + '.'); }
    ] },
    { t: 'Grande y pequeño', d: 'Comparar tamaños', g: [
      function () { var a = pick(AN.concat(FRU)); var big = Math.random() < 0.5; var lab = function (v) { return '<span class="emo ' + (v === 'g' ? 'xl' : 'xs') + '">' + a[0] + '</span>'; }; var n = art(a[1]); var g = a[1].indexOf('la') === 0 || a[1].indexOf('las') === 0 ? 'a' : 'o'; var adj = big ? 'grande' : 'pequeñ' + g; return tiny('Toca ' + a[1] + ' ' + adj, 'Toca ' + a[1] + ' ' + adj + '.', big ? 'g' : 'p', [big ? 'p' : 'g'], lab, '¡Sí! Ese es ' + (a[1].indexOf('la') === 0 ? 'la ' : 'el ') + n + ' ' + adj + '.', { lay: 'two' }); }
    ] }
  ];
  function tinyLesson(u, l) {
    var U = TINY[u], out = [], seen = {};
    for (var i = 0; out.length < 5 && i < 40; i++) { var it = U.g[i % U.g.length](l); var key = it.prompt + it.ans + (it.big || ''); if (seen[key] && i < 20) continue; seen[key] = 1; out.push(it); }
    return shuffle(out);
  }

  /* ===================== CURSOS Y NIVELES ===================== */
  var COURSES = {
    en: { n: 'Inglés', units: EN, gen: enLesson },
    ma: { n: 'Matemáticas', units: MA, gen: function (u, l) { return mixLesson(MA[u], l, 8, true); } },
    le: { n: 'Lectura', units: READ, gen: readLesson },
    su: { n: 'Números', units: SUM, gen: sumLesson },
    mu: { n: 'Mi mundo', units: TINY, gen: tinyLesson }
  };
  var LEVELS = {
    peques: { n: 'Peques', ages: '3 a 4 años', courses: ['mu'], goal: 10, hearts: 0, instant: true, voice: true, tiny: true, per: 5 },
    explo: { n: 'Exploradores', ages: '5 a 7 años', courses: ['le', 'su'], goal: 20, hearts: 5, regen: 5, instant: true, voice: true, soft: true, per: 6 },
    grandes: { n: 'Grandes', ages: '8 a 12 años', courses: ['en', 'ma'], goal: 30, hearts: 5, regen: 15, instant: false, voice: false, per: 8 }
  };

  return { COURSES: COURSES, LEVELS: LEVELS, shuffle: shuffle, pick: pick, esc: esc, R: R };
})();
