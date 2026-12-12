/* Ilustraciones en SVG: mascota, avatares, accesorios e íconos. */
'use strict';
var ART = (function () {
  var TUKI = function (cls) {
    return '<svg class="' + (cls || 'tuki') + '" viewBox="0 0 130 130" aria-hidden="true">' +
      '<ellipse cx="58" cy="122" rx="30" ry="5" fill="#000" opacity=".12"/>' +
      '<path d="M40 112 l-4 10 M50 113 l0 10 M70 113 l2 10 M80 112 l6 9" stroke="#ff9f1c" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="58" cy="76" rx="36" ry="40" fill="#1f2340"/>' +
      '<path d="M26 78 C22 100 40 116 58 116 C42 104 34 92 34 74 Z" fill="#141730"/>' +
      '<ellipse cx="56" cy="84" rx="21" ry="25" fill="#fff4cc"/>' +
      '<ellipse cx="56" cy="74" rx="15" ry="9" fill="#ffd23f" opacity=".7"/>' +
      '<circle cx="50" cy="52" r="11" fill="#38bdf8"/><circle cx="50" cy="52" r="6.5" fill="#fff"/><circle cx="51.5" cy="52" r="3.6" fill="#111"/><circle cx="53" cy="50.6" r="1.2" fill="#fff"/>' +
      '<path d="M59 43 C82 34 110 37 124 52 C112 60 86 66 61 64 Z" fill="#ff8a1f"/>' +
      '<path d="M59 43 C82 34 110 37 124 52 C104 49 82 49 61 54 Z" fill="#ffd23f"/>' +
      '<path d="M114 45 C119 47 122 50 124 52 C120 55 115 57 111 57 Z" fill="#ef4444"/>' +
      '<path d="M61 54 C82 50 104 50 124 52" stroke="#c2410c" stroke-width="1.6" fill="none" opacity=".6"/>' +
      '<path d="M40 32 q8 -14 18 -4 q4 -12 14 -2" stroke="#1f2340" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  };

  var eyes = function (y, gap, r) {
    r = r || 7;
    return '<circle cx="' + (60 - gap) + '" cy="' + y + '" r="' + r + '" fill="#fff"/><circle cx="' + (60 + gap) + '" cy="' + y + '" r="' + r + '" fill="#fff"/>' +
      '<circle cx="' + (61 - gap) + '" cy="' + (y + 1) + '" r="' + (r * .58) + '" fill="#1b1430"/><circle cx="' + (61 + gap) + '" cy="' + (y + 1) + '" r="' + (r * .58) + '" fill="#1b1430"/>' +
      '<circle cx="' + (62.5 - gap) + '" cy="' + (y - 1) + '" r="' + (r * .22) + '" fill="#fff"/><circle cx="' + (62.5 + gap) + '" cy="' + (y - 1) + '" r="' + (r * .22) + '" fill="#fff"/>';
  };
  var AV = {
    jaguar: { n: 'Jaguar', bg: '#ffe2b0', svg:
      '<circle cx="30" cy="34" r="14" fill="#f39c12"/><circle cx="90" cy="34" r="14" fill="#f39c12"/><circle cx="30" cy="34" r="7" fill="#8a4b08" opacity=".45"/><circle cx="90" cy="34" r="7" fill="#8a4b08" opacity=".45"/>' +
      '<circle cx="60" cy="64" r="40" fill="#f5a524"/><path d="M24 70 a40 40 0 0 0 72 0 a40 30 0 0 1 -72 0z" fill="#d9860f" opacity=".5"/>' +
      '<g fill="#7a3e00" opacity=".55"><circle cx="40" cy="38" r="4.5"/><circle cx="80" cy="37" r="4"/><circle cx="29" cy="60" r="3.4"/><circle cx="92" cy="62" r="3.8"/><circle cx="60" cy="31" r="3.4"/><circle cx="35" cy="78" r="2.8"/><circle cx="86" cy="79" r="3"/></g>' +
      '<ellipse cx="60" cy="82" rx="23" ry="16" fill="#fff3dd"/>' + eyes(60, 15) +
      '<path d="M53 73 h14 l-7 7z" fill="#3b2314"/><path d="M60 80 q-6 8 -12 3 M60 80 q6 8 12 3" stroke="#3b2314" stroke-width="2.6" fill="none" stroke-linecap="round"/>' },
    colibri: { n: 'Colibrí', bg: '#c9f4ee', svg:
      '<path d="M18 74 C2 60 6 40 22 46 C30 50 32 62 30 72 Z" fill="#ff3d8b"/><path d="M102 74 C118 60 114 40 98 46 C90 50 88 62 90 72 Z" fill="#ff3d8b"/>' +
      '<path d="M50 28 C46 12 56 6 62 18 C66 8 78 10 72 28 Z" fill="#ff3d8b"/>' +
      '<circle cx="60" cy="64" r="38" fill="#14b8a6"/><path d="M30 86 a38 38 0 0 0 60 0 C80 98 40 98 30 86z" fill="#e11d74"/>' +
      '<path d="M26 60 a36 36 0 0 1 68 0 a40 26 0 0 0 -68 0z" fill="#5eead4" opacity=".55"/>' + eyes(58, 14) +
      '<path d="M66 70 L114 82 L66 76 Z" fill="#1f2340"/><circle cx="40" cy="72" r="6" fill="#ff7ab0" opacity=".6"/><circle cx="80" cy="72" r="6" fill="#ff7ab0" opacity=".6"/>' },
    tortuga: { n: 'Tortuga', bg: '#dcf5c8', svg:
      '<ellipse cx="60" cy="100" rx="46" ry="22" fill="#3f8f3a"/><path d="M26 98 l14 -10 l20 6 l20 -6 l14 10 l-14 10 l-20 -4 l-20 4z" fill="#6cbf4a" opacity=".85"/>' +
      '<circle cx="60" cy="58" r="35" fill="#8bd36a"/><path d="M28 64 a34 34 0 0 0 64 0 a36 22 0 0 1 -64 0z" fill="#6fbf4f" opacity=".6"/>' + eyes(54, 13, 8) +
      '<circle cx="40" cy="68" r="6" fill="#ff8fa3" opacity=".55"/><circle cx="80" cy="68" r="6" fill="#ff8fa3" opacity=".55"/><path d="M50 70 q10 9 20 0" stroke="#2f5d23" stroke-width="3" fill="none" stroke-linecap="round"/>' },
    oso: { n: 'Oso andino', bg: '#ead9c8', svg:
      '<circle cx="28" cy="32" r="14" fill="#3b2a20"/><circle cx="92" cy="32" r="14" fill="#3b2a20"/><circle cx="28" cy="32" r="7" fill="#6b4c3a"/><circle cx="92" cy="32" r="7" fill="#6b4c3a"/>' +
      '<circle cx="60" cy="64" r="40" fill="#4a352a"/>' +
      '<path d="M34 48 q10 -6 18 6 q-2 14 -14 12 q-8 -4 -4 -18z M86 48 q-10 -6 -18 6 q2 14 14 12 q8 -4 4 -18z" fill="#f3dfb8"/>' +
      '<ellipse cx="60" cy="82" rx="20" ry="15" fill="#f3dfb8"/>' + eyes(58, 15, 6.5) +
      '<ellipse cx="60" cy="76" rx="7" ry="5" fill="#2a1d16"/><path d="M60 81 q-5 7 -10 3 M60 81 q5 7 10 3" stroke="#2a1d16" stroke-width="2.5" fill="none" stroke-linecap="round"/>' }
  };
  var ACC = {
    flor: { n: 'Flor', p: 20, svg: '<g transform="translate(92 28)"><g fill="#ff6fb1"><circle cx="0" cy="-9" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="5" cy="8" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="-9" cy="-2" r="7"/></g><circle r="5" fill="#ffd23f"/></g>' },
    mono: { n: 'Moño', p: 30, svg: '<g transform="translate(60 108)"><path d="M0 0 L-22 -11 L-22 11 Z M0 0 L22 -11 L22 11 Z" fill="#ef4444"/><circle r="5" fill="#b91c1c"/></g>' },
    gafas: { n: 'Gafas de sol', p: 50, svg: '<g><rect x="30" y="50" width="25" height="17" rx="7" fill="#111827"/><rect x="65" y="50" width="25" height="17" rx="7" fill="#111827"/><path d="M55 56 h10" stroke="#111827" stroke-width="4"/><path d="M34 54 l7 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><path d="M69 54 l7 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></g>' },
    fiesta: { n: 'Gorro de fiesta', p: 60, svg: '<g><path d="M44 28 L62 -8 L78 28 Z" fill="#8b5cf6"/><path d="M50 16 L72 16 M47 22 L75 22 M55 6 L69 6" stroke="#fde047" stroke-width="3"/><circle cx="62" cy="-8" r="6" fill="#fde047"/></g>' },
    paja: { n: 'Sombrero de paja toquilla', p: 90, svg: '<g><ellipse cx="60" cy="28" rx="50" ry="10" fill="#efd28f"/><path d="M36 28 C36 6 42 0 60 0 C78 0 84 6 84 28 Z" fill="#e5c06e"/><path d="M36 22 C50 25 70 25 84 22 L84 28 C70 31 50 31 36 28 Z" fill="#1f2340"/><path d="M42 12 C52 9 68 9 78 12" stroke="#c9a352" stroke-width="2" fill="none"/></g>' },
    corona: { n: 'Corona', p: 150, svg: '<g><path d="M34 30 L38 6 L50 20 L60 0 L70 20 L82 6 L86 30 Z" fill="#ffc23a" stroke="#d99a00" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="18" r="4" fill="#ef4444"/><circle cx="45" cy="24" r="3" fill="#3ec5ff"/><circle cx="75" cy="24" r="3" fill="#3ec5ff"/></g>' }
  };
  var avatar = function (id, wear, cls) {
    var a = AV[id] || AV.jaguar, acc = wear && ACC[wear] ? ACC[wear].svg : '';
    return '<svg class="' + (cls || 'av') + '" viewBox="0 -10 120 132" aria-hidden="true">' + a.svg + acc + '</svg>';
  };

  var IC = {
    flame: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff8a1f"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 1.5-3 .2 1 .8 1.5 1.5 1.5 0-1.5-.5-2.5 0-3.5z" fill="#ffd23f"/></svg>',
    flameOff: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="currentColor" opacity=".3"/></svg>',
    gem: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 3h12l4 6-10 12L2 9z" fill="#3ec5ff"/><path d="M2 9h20L12 21z" fill="#1e9bea"/><path d="M6 3l3 6h6l3-6z" fill="#8fe0ff"/></svg>',
    heart: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 21s-8-5-10-10C.6 7.4 3 4 6.5 4c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 4 23.4 7.4 22 11c-2 5-10 10-10 10z" fill="#ff4d5e"/><path d="M6.5 7.5c-1.2 0-2.2.8-2.6 2" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" class="ic"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#ffc23a"/></svg>',
    star: '<svg viewBox="0 0 24 24" class="ic"><path d="m12 2 3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" class="ic"><rect x="5" y="10" width="14" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>',
    check: '<svg viewBox="0 0 24 24" class="ic"><path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    spk: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" class="ic"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    del: '<svg viewBox="0 0 24 24" class="ic"><path d="M9 6h11v12H9l-6-6z" fill="currentColor" opacity=".9"/><path d="M12 9l5 6M17 9l-5 6" stroke="var(--card)" stroke-width="2" stroke-linecap="round"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" class="ic"><path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M10 13h4v4h3v3H7v-3h3z" fill="currentColor"/></svg>',
    chest: '<svg viewBox="0 0 48 48" class="ic"><path d="M6 20a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v4H6z" fill="#c2711b"/><rect x="6" y="22" width="36" height="18" rx="3" fill="#e08a2a"/><rect x="6" y="22" width="36" height="4" fill="#9a5512"/><rect x="20" y="20" width="8" height="12" rx="2" fill="#ffc23a"/><path d="M14 12v28M34 12v28" stroke="#9a5512" stroke-width="3"/></svg>',
    chestOpen: '<svg viewBox="0 0 48 48" class="ic"><path d="M8 8h32l-4 12H12z" fill="#c2711b"/><rect x="6" y="22" width="36" height="18" rx="3" fill="#e08a2a"/><path d="M10 22l4-6h20l4 6z" fill="#ffd23f"/><circle cx="18" cy="18" r="3" fill="#3ec5ff"/><circle cx="30" cy="17" r="3" fill="#3ec5ff"/><rect x="6" y="22" width="36" height="4" fill="#9a5512"/></svg>',
    target: '<svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.5" fill="none"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2.5" fill="none"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z" fill="currentColor"/><path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z" fill="currentColor" opacity=".7"/></svg>',
    crown: '<svg viewBox="0 0 24 24" class="ic"><path d="M3 18 2 7l6 4 4-7 4 7 6-4-1 11z" fill="currentColor"/></svg>',
    sun: '<svg viewBox="0 0 24 24" class="ic"><circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    gift: '<svg viewBox="0 0 24 24" class="ic"><rect x="3" y="9" width="18" height="12" rx="2" fill="currentColor"/><rect x="2" y="7" width="20" height="4" rx="1" fill="currentColor" opacity=".75"/><path d="M12 7v14" stroke="var(--card)" stroke-width="2"/><path d="M12 7c-2-4-6-4-6-1s4 1 6 1c2 0 6 2 6-1s-4-3-6 1z" fill="currentColor"/></svg>',
    gear: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 4-2.2 1 .6 2.4-2 2-2.4-.6-1 2.2h-3l-1-2.2-2.4.6-2-2 .6-2.4L3 12l0-3 2.2-1-.6-2.4 2-2 2.4.6 1-2.2h3l1 2.2 2.4-.6 2 2-.6 2.4L21 9z" fill="currentColor" fill-rule="evenodd"/></svg>',
    plus: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    sound: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
    mute: '<svg viewBox="0 0 24 24" class="ic"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" class="ic"><path d="M12 3v12M7 8l5-5 5 5" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v7h14v-7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'
  };
  return { TUKI: TUKI, AV: AV, ACC: ACC, avatar: avatar, IC: IC };
})();
