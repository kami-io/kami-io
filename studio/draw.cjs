// Artwork for KAMI's profile. No remote dependencies. Coordinates shared by static and animated versions.
const fs = require('node:fs'),
  path = require('node:path');
const out = path.join(__dirname, '..', 'media', 'works');
const n = (v) => Number(v.toFixed(2)),
  sin = Math.sin,
  cos = Math.cos;
const seq = (count, f) => Array.from({ length: count }, (_, i) => f(i)).join('');
let seed = 31;
function rnd() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const circle = (x, y, r, c, a = 1, attr = '') =>
  '<circle cx="' +
  n(x) +
  '" cy="' +
  n(y) +
  '" r="' +
  n(r) +
  '" fill="' +
  c +
  '" opacity="' +
  a +
  '" ' +
  attr +
  '/>';
const line = (d, c, w = 1, a = 1, attr = '') =>
  '<path d="' +
  d +
  '" stroke="' +
  c +
  '" stroke-width="' +
  w +
  '" opacity="' +
  a +
  '" fill="none" ' +
  attr +
  '/>';
const fill = (d, c, a = 1, attr = '') =>
  '<path d="' + d + '" fill="' + c + '" opacity="' + a + '" ' + attr + '/>';
const grad = (id, colors, radial = false) =>
  '<' +
  (radial ? 'radialGradient' : 'linearGradient') +
  ' id="' +
  id +
  '" ' +
  (radial ? '' : 'x2="0" y2="1"') +
  '>' +
  colors
    .map(
      ([color, alpha = 1, off], i) =>
        '<stop offset="' +
        (off ?? n(i / (colors.length - 1))) +
        '" stop-color="' +
        color +
        '" stop-opacity="' +
        alpha +
        '"/>',
    )
    .join('') +
  '</' +
  (radial ? 'radialGradient' : 'linearGradient') +
  '>';
const text = (x, y, s, size, color = '#ffeed6', opt = '') =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" font-size="' +
  size +
  '" fill="' +
  color +
  '" ' +
  opt +
  '>' +
  s +
  '</text>';
const shine = (x, y, r, color = '#ffe6b7') =>
  fill(
    'M0 -1Q.04 -.05 .75 0Q.04 .05 0 1Q-.04 .05 -.75 0Q-.04 -.05 0 -1Z',
    color,
    1,
    'transform="translate(' + x + ' ' + y + ') scale(' + r + ')"',
  );
const stars = (w, h) =>
  seq(55, (i) =>
    circle(
      rnd() * w,
      rnd() * h,
      rnd() * 0.8 + 0.25,
      '#ffe9c9',
      n(rnd() * 0.6 + 0.15),
      i % 6 === 0 ? 'class="tw"' : '',
    ),
  );
function hills(y, h, c, s = 0) {
  let d = 'M-10 280';
  for (let x = -10; x <= 370; x += 5) {
    const t = x / 360 + s;
    d +=
      ' L' +
      x +
      ' ' +
      n(y - h * (0.42 + 0.32 * cos(t * 6.28) + 0.19 * sin(t * 16) + 0.12 * sin(t * 35) + rnd() * 0.1));
  }
  return fill(d + 'V280Z', c);
}
function birds(x, y, size) {
  return (
    '<g transform="translate(' +
    x +
    ' ' +
    y +
    ') scale(' +
    size +
    ')" fill="#27171a">' +
    seq(
      3,
      (i) =>
        '<path d="M-9 -4 Q-4 -5 0 0 Q4 -5 10 -3 Q4 -3 0 2 Q-4 -3 -9 -4" transform="translate(' +
        i * 17 +
        ' ' +
        [0, -10, -6][i] +
        ') scale(' +
        [1, 0.74, 0.5][i] +
        ')"/>',
    ) +
    '</g>'
  );
}
const gold = '#f5cb8b',
  warm = '#fff0ce';
function fuji() {
  let photo =
    fill('M0 -34H360V336H0Z', 'url(#sky)') +
    circle(206, 123, 107, 'url(#halo)') +
    circle(206, 123, 38, 'url(#sun)') +
    seq(11, (i) =>
      line('M' + (204 + rnd() * 40) + ' ' + (118 + i * 3) + 'h' + n(60 * rnd() + 12), '#d24a2d', 1.3, 0.52),
    ) +
    hills(180, 30, '#a14936', 0.21) +
    hills(187, 30, '#712939', -0.1) +
    fill(
      'M0 198 L52 171 87 160 121 142 142 126 152 116 159 118 166 116 181 130 202 146 245 165 293 174 360 192V222H0Z',
      '#632335',
    ) +
    fill(
      'M19 190L84 161 118 147 142 127 154 118 149 130 143 139 168 124 163 134 193 162 226 184Z',
      '#482234',
    ) +
    fill(
      'M88 161L122 141 134 132 152 115 159 117 166 115 187 134 201 145 236 161 193 149 180 140 172 137 185 151 161 130 159 138 156 128 146 145 148 135 125 150 139 136 120 148Z',
      '#ffe3bd',
    ) +
    fill(
      'M101 155L126 139 150 118 140 134 147 131 129 148 138 137Z M148 136L154 117 154 129 146 145Z',
      '#e7a084',
    ) +
    hills(200, 40, '#36182a') +
    hills(204, 53, '#210f1d', 0.1) +
    birds(237, 116, 0.7) +
    fill('M0 191H360V334H0Z', 'url(#lake)') +
    seq(62, (i) =>
      line(
        'M' + n(rnd() * 360) + ' ' + n(191 + rnd() * 44) + 'h' + n(4 + rnd() * 55),
        gold,
        0.7,
        n(rnd() * 0.42),
      ),
    ) +
    seq(24, (i) =>
      line(
        'M' + n(202 - rnd() * 14) + ' ' + n(191 + i * 1.35) + 'h' + n(rnd() * 26 + 3),
        warm,
        1,
        n(0.7 - i * 0.021),
      ),
    );
  return (
    '<defs>' +
    grad('sky', [['#531c28'], ['#dc4637'], ['#ffb05f'], ['#691724']]) +
    grad('sun', [['#fff5b4'], ['#ffc061']]) +
    grad('lake', [['#bc593c'], ['#562235'], ['#130e18']]) +
    '<clipPath id="crop"><rect x="50" y="79" width="260" height="144" rx="2"/></clipPath></defs>' +
    '<g clip-path="url(#crop)"><rect x="48" y="78" width="265" height="145" fill="#ffefda"/><g class="fill">' +
    photo +
    '</g></g>' +
    '<rect x="50" y="79" width="260" height="144" rx="2" fill="none" stroke="#fdc597" stroke-opacity=".68" stroke-width="1"/>' +
    line('M42 95V71H65 M295 71H318V95 M318 207V231H295 M42 207V231H65', warm, 2) +
    shine(206, 84, 6)
  );
}
function graph() {
  const pts = [
    [103, 144, 26, 'A'],
    [244, 181, 26, 'a'],
    [74, 205, 5],
    [164, 91, 7],
    [178, 209, 6],
    [272, 98, 5],
    [308, 154, 4],
    [42, 119, 4],
    [221, 120, 4],
    [142, 174, 3],
  ];
  const pairs = [
    [0, 1, -29],
    [0, 2, 7],
    [0, 3, -7],
    [3, 5, 16],
    [0, 7, 9],
    [4, 2, -7],
    [9, 4, 0],
    [4, 1, 7],
    [8, 1, 6],
    [8, 5, -2],
    [6, 1, 8],
    [6, 5, -11],
    [0, 9, 3],
    [8, 3, 7],
    [1, 9, 7],
    [3, 9, 12],
    [0, 4, -17],
  ];
  const wires = pairs
    .map(([a, b, k], i) => {
      let [x, y] = pts[a],
        [u, v] = pts[b],
        d = 'M' + x + ' ' + y + 'Q' + (x + u) / 2 + ' ' + ((y + v) / 2 + k) + ' ' + u + ' ' + v;
      return (
        line(d, i === 0 ? warm : '#78dcda', i === 0 ? 2 : 1.1, i === 0 ? 0.85 : 0.58) +
        line(
          d,
          warm,
          2.4,
          0.95,
          'class="spark" stroke-linecap="round" stroke-dasharray="3 180" style="animation-delay:-' +
            i * 0.45 +
            's"',
        )
      );
    })
    .join('');
  return (
    '<g fill="none" stroke="#5fb8c8" opacity=".23">' +
    seq(
      7,
      (i) =>
        '<ellipse cx="176" cy="158" rx="' +
        (112 + i * 7) +
        '" ry="' +
        (50 + i * 3) +
        '" transform="rotate(' +
        (-21 + i * 2) +
        ' 176 158)"/>',
    ) +
    '</g>' +
    stars(360, 214) +
    wires +
    pts
      .map(([x, y, r, t], i) =>
        t
          ? circle(x, y, 62, 'url(#halo)') +
            circle(x, y, 35, 'none', 0.46, 'stroke="#94e9e9" class="ping"') +
            circle(x, y, r, 'url(#node)', 1, 'stroke="#b9ffff" stroke-width="1.6"') +
            text(x, y + 11, t, 34, '#ebffff', 'text-anchor="middle" font-family="Georgia,serif"')
          : circle(x, y, 17, 'url(#halo)') +
            circle(x, y, r, i % 2 ? warm : '#82e0eb') +
            circle(x, y, r + 5, 'none', 0.36, 'stroke="#d9fffa"'),
      )
      .join('') +
    shine(203, 87, 9) +
    shine(54, 172, 6) +
    shine(296, 205, 6)
  );
}

// Viewboxes use common coordinates so the same illustrations can be reused on narrow screens.
fs.mkdirSync(out, { recursive: true });
const projects = require('./projects.json');
const rect = (x, y, w, h, r, c, o = 1, attr = '') =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  c +
  '" opacity="' +
  o +
  '" ' +
  attr +
  '/>';
const g = (at, s) => '<g transform="' + at + '">' + s + '</g>';
const center = 'text-anchor="middle"';
const bold = 'font-weight="700"';
const white = '#fffcf6';
function canvas(id, title, w, h, body, defs, css, still = false, r = 25) {
  const edge = rect(5, 5, w - 10, h - 10, r, 'none', 1, 'stroke="url(#rim)" stroke-width="1.5"');
  const style =
    'text{font-family:Inter,"Segoe UI",Helvetica,Arial,sans-serif}.serif{font-family:Georgia,serif}' +
    (still ? '' : '@media (prefers-reduced-motion:no-preference){' + css + '}');
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    w +
    '" height="' +
    h +
    '" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" role="img" aria-labelledby="heading">\n<title id="heading">' +
    title +
    '</title>\n<defs><clipPath id="frame">' +
    rect(5, 5, w - 10, h - 10, r, 'white') +
    '</clipPath>' +
    grad('rim', [
      ['#fff', 0.37],
      ['#fff', 0.08],
      ['#fff', 0.15],
    ]) +
    defs +
    '</defs>\n<style>' +
    style +
    '</style>\n<g clip-path="url(#frame)">' +
    body +
    '</g>' +
    edge +
    '\n</svg>\n';
  fs.writeFileSync(path.join(out, id + (still ? '-still' : '') + '.svg'), svg);
}
function emblem(id, x, y, side, color) {
  const plane =
    fill('M9 29L54 11Q57 10 56 15L49 50Q48 54 44 51L30 40L23 46L22 36L46 18L18 33L10 32Q6 31 9 29', '#fff') +
    fill('M22 36L46 18L28 38L23 46Z', '#b7ddfb');
  const labels = {
    budoux:
      circle(32, 32, 31.7, '#fff') +
      line('M15.9 23.7A18.1 18.1 0 0 1 44.6 19', '#ea4335', 8.5) +
      line('M15.9 40.3A18.1 18.1 0 0 1 16.3 23', '#fbbc04', 8.5) +
      line('M43.2 46.2A18.1 18.1 0 0 1 15.6 39.6', '#34a853', 8.5) +
      fill('M32 28H53Q55 41 45.6 49.6L39.8 43Q44.4 40.3 44.9 36.3H32Z', '#4285f4'),
    vue:
      fill('M3 9H16L32 36L48 9H61L32 58Z', '#48e4ae') +
      fill('M16 9H26L32 19L38 9H48L32 36Z', '#aec4e4'),
    excel:
      rect(14, 8, 39, 49, 5, '#d6ffef') +
      rect(14, 8, 39, 14, 5, '#2eb880') +
      line('M23 32H45M23 41H45M23 50H45M34 24V52', '#14634c', 2.8) +
      rect(3, 18, 30, 30, 5, '#0f865a') +
      line('M11 25L24 41M24 25L11 41', white, 3.8),
    telegram: circle(32, 32, 31.7, 'url(#badge)') + plane,
    tweb: circle(32, 32, 31.7, 'url(#badge)') + plane,
    crop:
      fill('M16 9H38L49 20V54H16Z', white) +
      fill('M38 9V21H49', '#fdad99') +
      rect(9, 27, 42, 19, 3, '#c13427') +
      text(30, 41, 'PDF', 14, white, center + ' ' + bold),
    nodes:
      line('M16 40L27 15L48 31L16 40L35 50L48 31', '#fff', 3.3) +
      circle(27, 15, 6, white) +
      circle(16, 40, 7, white) +
      circle(35, 50, 5, white) +
      circle(48, 31, 8, white),
    planning:
      fill('M9 17H28L34 23H55V48H9Z', white) +
      fill('M9 32L47 32L55 48H17Z', '#ffdf90') +
      line('M21 21H13M21 26H13', color, 2),
    check: line('M11 22H53M22 17V47M31 17V48M40 17V41M49 17V32', white, 5) + line('M9 16H55', white, 2),
    lit:
      fill('M11 31L22 20V36L32 26V9L43 20V35L54 24V43L43 54L32 43L22 54L11 44Z', '#fff') +
      fill('M22 36L32 26V43L22 54Z', '#aadfff') +
      fill('M32 26L43 35V54L32 43Z', '#65dbff'),
    translate:
      text(22, 33, 'A', 29, white, center + ' ' + bold) + text(42, 49, '文', 26, white, center + ' ' + bold),
    hours:
      circle(32, 32, 24, '#11152c') +
      seq(12, (i) => g('rotate(' + i * 30 + ' 32 32)', line('M32 11V15', white, 2, 0.68))) +
      line('M25 20L32 32V15', '#ffdb8d', 3, 1, 'stroke-linecap="round"') +
      circle(32, 32, 2.5, white),
    avro: seq(3, (i) => fill('M11 ' + (19 + i * 11) + 'l21 -10 21 10 -21 10Z', white, 1 - i * 0.22)),
    curved:
      line('M9 49Q32 24 55 49', white, 2.5) +
      circle(9, 49, 3.5, white) +
      circle(55, 49, 3.5, white) +
      fill('M18 11H46V20H43L41 15H35V32H38V35H26V32H29V15H23L21 20H18Z', white),
  };
  return g(
    'translate(' + x + ' ' + y + ') scale(' + n(side / 64) + ')',
    (id === 'telegram' || id === 'tweb' || id === 'vue' || id === 'budoux'
      ? ''
      : rect(1, 1, 62, 62, 16, 'url(#badge)', 1, 'stroke="#ffffff" stroke-opacity=".35"')) + labels[id],
  );
}
function fields(w, h, accent) {
  let s =
    rect(0, 0, w, h, 0, '#090d14') +
    circle(0.89 * w, 0.71 * h, h * 1.24, 'url(#halo)', 0.56) +
    circle(0.07 * w, 0.23 * h, h * 0.83, 'url(#halo)', 0.6);
  const d =
    'M-10 ' +
    n(h * 0.83) +
    ' Q' +
    n(0.43 * w) +
    ' ' +
    n(h * -0.2) +
    ' ' +
    n(0.62 * w) +
    ' ' +
    n(h * 0.46) +
    ' T' +
    n(w + 28) +
    ' ' +
    n(h * 0.07);
  s +=
    line(d, accent, 35, 0.44, 'filter="url(#mist)"') +
    seq(14, (i) =>
      line(
        d,
        i % 4 === 0 ? white : accent,
        0.85,
        n(0.28 / (i * 0.25 + 1)),
        'transform="translate(0 ' + n(i * 1.5) + ')"',
      ),
    );
  return s;
}
const paints = (c) =>
  grad(
    'halo',
    [
      [c, 0.95],
      [c, 0.33],
      [c, 0],
    ],
    true,
  ) +
  grad('badge', [[c], [c, 0.54]]) +
  grad('node', [['#167f7f'], ['#034855']]) +
  '<filter id="mist" x="-60%" y="-90%" width="220%" height="300%"><feGaussianBlur stdDeviation="13"/></filter>';
function merge(x, y, scale) {
  return g(
    'translate(' + x + ' ' + y + ') scale(' + scale + ')',
    '<g stroke="#d7a7ff" stroke-width="2.4" fill="none">' +
      [
        [3, 3],
        [3, 17],
        [17, 16],
      ]
        .map(([x, y]) => circle(x, y, 2.6, 'none'))
        .join('') +
      line('M3 5V14 M4 5Q6 16 14 16', '#d7a7ff', 2.4) +
      '</g>',
  );
}
function telegram() {
  const threads = seq(21, (i) =>
    line(
      'M-3 ' + (185 + i * 2) + 'C62 ' + (100 + i * 3) + ' 263 ' + (300 - i * 5) + ' 361 ' + (99 + i * 3),
      '#66ceff',
      0.6,
      n(0.12 + i * 0.012),
    ),
  );
  const window =
    rect(36, 87, 286, 129, 20, '#081833', 0.85, 'stroke="#8fecff" stroke-opacity=".6"') +
    rect(36, 87, 286, 129, 20, 'url(#glass)', 0.91) +
    circle(62, 107, 4, '#ff815e') +
    circle(76, 107, 4, '#ffd57f') +
    circle(90, 107, 4, '#8bdac8') +
    line('M36 124H322', '#adf5ff', 0.8, 0.4) +
    rect(55, 139, 193, 32, 12, '#24629c') +
    text(69, 161, '3 seats for Kyoto', 18, '#e1f7ff', bold) +
    '<g class="msg">' +
    rect(128, 175, 174, 36, 13, '#37a4e7') +
    text(145, 199, 'Kyoto  ·  3 seats', 18, 'white', bold) +
    '</g>';
  const paper =
    '<g class="fly">' +
    g(
      'translate(241 91) rotate(-13)',
      circle(20, 25, 78, 'url(#halo)', 0.8) +
        fill('M-14 3L91 -7L23 26Z', '#fff') +
        fill('M23 26L91 -7L30 55Z', '#719ed1') +
        fill('M30 55L47 37L91 -7Z', '#e7f8ff') +
        fill('M34 30L91 -7L66 59Z', '#c6efff') +
        line('M-7 4L91 -7L67 58', '#fff', 1.8),
    ) +
    '</g>';
  return threads + window + paper + shine(63, 199, 7) + shine(275, 81, 6);
}
const motion = [
  '.tw{animation:lit 3.2s ease-in-out infinite alternate}.fill{transform-origin:180px 151px;animation:frameZoom 8s ease-in-out infinite}.ping{animation:lit 3s ease-in-out infinite alternate}.spark{animation:wire 6s linear infinite}',
  '.fly{animation:flight 4.5s ease-in-out infinite}.msg{animation:reveal 4.5s ease-in-out infinite}',
  '@keyframes flight{0%,100%{transform:translate(-3px,5px)}50%{transform:translate(6px,-9px)}}@keyframes reveal{0%,14%,100%{opacity:.86;transform:translateY(3px)}30%,88%{opacity:1;transform:translateY(0)}}',
  '@keyframes frameZoom{0%,10%,76%,100%{transform:scale(1)}34%,47%{transform:scale(.49)}}',
  '@keyframes lit{0%{opacity:.23}100%{opacity:1}}@keyframes wire{to{stroke-dashoffset:-183}}',
].join('');
// The text after the horizontal rule in google/budoux#1640 is 明日は雨です。
// Draw each phrase as a unit so the example also works without Japanese fonts.
function budoux() {
  const ink = (x, y, d) =>
    g('translate(' + x + ' ' + y + ')', line(d, '#fffdf3', 2.45, 1, 'stroke-linecap="round" stroke-linejoin="round"'));
  const subject =
    ink(0, 0, 'M2 4H11V22H2ZM2 13H11M12 27Q16 23 16 15V3H26V25Q26 28 21 27M16 11H26M16 18H26') +
    ink(35, 0, 'M5 3H24V26H5ZM5 14H24') +
    ink(70, 0, 'M5 4Q1 19 5 26L8 20M12 11Q19 11 26 10M21 4V22C21 29 10 26 13 22Q17 17 26 24');
  const weather =
    ink(0, 0, 'M1 3H27M3 27V9H26V25Q26 28 22 27M15 4V26M7 14L10 16M7 21L10 23M19 14L22 16M19 21L22 23') +
    ink(35, 0, 'M2 7Q16 5 26 5C13 5 5 24 22 26M20 12L23 16M24 10L27 14') +
    ink(70, 0, 'M1 9L27 8M18 3V16C18 23 8 20 11 14C14 9 25 20 12 27') +
    g('translate(106 22)', circle(0, 0, 3.8, 'none', 1, 'stroke="#fffdf3" stroke-width="2.5"'));
  const drops = seq(38, (i) =>
    line(
      'M' + (14 + n(310 * rnd())) + ' ' + (66 + n(160 * rnd())) + 'l-5 15',
      '#c9e6ff',
      0.9 + (i % 3) / 3,
      n(0.12 + rnd() * 0.47),
      'class="rain" style="animation-delay:-' + n(1.7 * rnd()) + 's"',
    ),
  );
  // A paper parasol seen from above. Its ribs meet at the raised tip.
  const point = (i, radius = 1) => {
    const t = (i * Math.PI) / 12;
    return n(cos(t) * 81 * radius) + ' ' + n(sin(t) * 53 * radius);
  };
  const canopy = seq(24, (i) =>
    fill('M0 -15L' + point(i) + 'L' + point(i + 1) + 'Z', 'url(#paper)') +
    line('M' + point(i) + 'L' + point(i + 1), '#ffcf80', 1.8, 0.94) +
    line('M' + point(i, 0.88) + 'L' + point(i + 1, 0.88), '#ffd28b', 2.5, 0.96) +
    line('M' + point(i, 0.81) + 'L' + point(i + 1, 0.81), '#5f1614', 1, 0.86) +
    line('M0 -15L' + point(i, 1.04), '#601722', 1.65, 0.83) +
    line('M0 -15L' + point(i + 0.12), '#fed68e', 0.9, 0.5),
  );
  const parasol = g(
    'translate(260 145) rotate(24)',
    line('M0 0V94', '#562b30', 8) +
    line('M-2 0V94', '#ffbc68', 2.2) +
    canopy +
    circle(0, -15, 11, '#6d132c') +
    circle(0, -15, 7, '#ffd377') +
    circle(0, -15, 4, '#842226'),
  );
  const page =
    rect(24, 86, 185, 143, 17, '#090e28', 0.94, 'stroke="#bbb8ff" stroke-opacity=".6"') +
    line('M41 110H85 M149 110H192', '#6971a7', 1.6) +
    text(117, 115, '&lt;hr&gt;', 17, '#c6caff', center + ' ' + bold) +
    rect(38, 127, 122, 42, 8, '#45439c', 0.79) +
    g('translate(51 133)', subject) +
    '<g class="phrase">' +
    rect(38, 176, 144, 42, 8, '#15617d', 0.9) +
    g('translate(51 182)', weather) +
    '</g>' +
    line('M190 139V149Q190 157 183 157H170L177 150M170 157L177 164', '#79f7e9', 3, 1, 'stroke-linecap="round"');
  return (
    grad('paper', [['#ffab62'], ['#ff4e3e', 1, 0.46], ['#b91239']]) +
    circle(275, 136, 97, 'url(#halo)') +
    drops +
    parasol +
    page +
    shine(232, 85, 6, '#fff2ca') +
    shine(316, 211, 8, '#ffc785')
  );
}

const rainfall = [
  '.rain{animation:fall 1.7s linear infinite}.phrase{animation:wrap 5.2s ease-out infinite}',
  '@keyframes fall{0%{transform:translate(5px,-15px);opacity:0}25%,65%{opacity:.42}100%{transform:translate(-5px,15px);opacity:0}}',
  '@keyframes wrap{0%,6%,100%{transform:translate(10px,-2px);opacity:.69}19%,92%{transform:translate(0,0);opacity:1}}',
].join('');
function featured([id, name, sub, repo, num, c, a, b], wide, still) {
  seed = 67;
  const w = wide ? 682 : 374,
    h = wide ? 234 : 375;
  const x = wide ? 335 : 27,
    y = wide ? 32 : 27;
  const art = { budoux, telegram, nodes: graph, crop: fuji }[id]();
  const label = name === 'Telegram' ? 'for macOS' : sub;
  const picture = g(wide ? 'translate(-6 -27) scale(.93)' : 'translate(7 9)', art);
  const badgeY = wide ? 201 : 341;
  const body =
    fields(w, h, c) +
    rect(0, 0, w, h, 0, 'url(#veil)') +
    stars(w, 208) +
    picture +
    emblem(id, x, y, 50, c) +
    text(x + 65, y + 21, name, wide ? 29 : 30, white, bold + ' letter-spacing="-.9"') +
    text(x + 65, y + 47, label, 20, '#ddedf9') +
    text(x, wide ? 126 : 283, a, 23, '#fff', 'font-weight="500"') +
    text(x, wide ? 155 : 312, b, 23, '#fff', 'font-weight="500"') +
    merge(x + 1, badgeY - 16, 0.96) +
    text(x + 30, badgeY, 'Merged', 19, '#d7adff', bold) +
    text(x + 109, badgeY, '#' + num, 18, '#dce4ef') +
    line('M' + (w - 51) + ' ' + badgeY + 'l17 -17m-16 0h16v16', white, 2, 0.8);
  canvas(
    id + (wide ? '-wide' : ''),
    name + ' · ' + a + ' ' + b + ' Merged #' + num,
    w,
    h,
    body,
    paints(c) +
      grad('veil', [
        ['#060814', 0.6],
        ['#090d14', 0.11, 0.48],
        ['#090c13', 0.85, 0.86],
        ['#090d15', 0.96],
      ]) +
      grad('glass', [
        ['#408aea', 0.58],
        ['#172758', 0.1],
      ]),
    id === 'budoux' ? rainfall : motion,
    still,
    29,
  );
}
function arcLabel(label) {
  const d = 'M0 72 Q116 -28 232 72';
  return (
    line(d, '#ffd6da', 1.5, 0.75, 'id="arc"') +
    circle(0, 72, 4, '#ffd6da') +
    circle(232, 72, 4, '#ffd6da') +
    '<text fill="#fff" font-size="24" letter-spacing="3.5" dy="-6" ' + center + ' ' + bold + '>' +
    '<textPath href="#arc" startOffset="50%">' + label + '</textPath></text>'
  );
}
// Use a real example from each regression test. The complete result stays visible at rest.
function exampleCard([id, name, sub, , num, c], still) {
  const vue = id === 'vue';
  const label = vue ? 'v-for' : '1904 calendar';
  const result = vue ? '[key.value]' : '1904-03-01';
  const border = 'stroke="#fff" stroke-opacity=".22"';
  const end = 'text-anchor="end"';
  const pane =
    rect(302, 26, 266, 136, 15, '#060d1a', 0.9, border) +
    seq(3, (i) => circle(324 + 14 * i, 46, 4, ['#ff8366', '#ffd667', '#56dca1'][i])) +
    text(548, 52, label, 18, '#e1e9fa', end) +
    line('M303 65H567', '#ffffff', 1, 0.16) +
    text(323, 96, vue ? "key = ref('name')" : 'Serial 60', 20, '#ced9e9') +
    '<g class="output">' +
    rect(317, 106, 235, 43, 8, c, 0.17) +
    line('M332 127h18m-7 -7 7 7-7 7', c, 2.5) +
    text(365, 136, result, 25, white, bold) +
    '</g>';
  const body =
    fields(596, 190, c) +
    rect(0, 0, 596, 190, 0, '#070e18', 0.31) +
    emblem(id, 28, 32, 54, c) +
    text(96, 56, name, 32, white, bold + ' letter-spacing="-.8"') +
    text(96, 84, sub, 21, '#e0edfe') +
    merge(35, 122, 1.04) +
    text(68, 140, 'Merged  #' + num, 22, '#ebd6ff', bold) +
    pane;
  const css = '.output{animation:resolve 5s ease-in-out infinite}' +
    '@keyframes resolve{0%,76%,100%{opacity:1}86%{opacity:.55;transform:translateY(3px)}}';
  const title = vue
    ? 'Vue Language Tools uses the ref value for computed v-for keys'
    : 'Excel MCP Server exports serial 60 as March 1, 1904 in a 1904 workbook';
  canvas(id + '-link', title + ' · Merged #' + num, 596, 190, body, paints(c), css, still, 24);
}
// Vector glyphs for the Telegram Web K search-hint demo (no platform emoji font dependency).
function popper(cx, cy, size, alpha = 1) {
  const s = n(size / 24);
  const cone =
    fill('M-8.8 8.5 Q-9.4 9.4 -8.5 8.8 L3.2 2.8 L-2.4 -2.8 Z', '#ffbe47') +
    fill('M-6.75 4.88 L-5.39 2.48 L-2.26 5.62 L-4.74 6.9 Z', '#f25444') +
    fill('M-4.3 0.56 L-3.22 -1.36 L1.71 3.57 L-0.27 4.59 Z', '#f25444') +
    '<ellipse cx="0.4" cy="0" rx="3.96" ry="1.45" transform="rotate(45 0.4 0)" fill="#7d2218" stroke="#ffe49e" stroke-width="0.9"/>';
  const burst =
    line('M1.5 -1.8 Q5.2 -6.8 9.4 -5.2', '#ffd866', 1.55, 1, 'stroke-linecap="round"') +
    line('M3 0.5 Q7.5 -1.2 10 2.6', '#48d8ff', 1.55, 1, 'stroke-linecap="round"') +
    circle(3, -7.8, 1.45, '#ff6685') +
    circle(9.5, -1.2, 1.35, '#56e8a8') +
    circle(5.5, 4.6, 1.15, '#ff945c') +
    fill('M8.5 -10.7 L9.1 -9.1 L10.7 -8.5 L9.1 -7.9 L8.5 -6.3 L7.9 -7.9 L6.3 -8.5 L7.9 -9.1 Z', '#fff2ad');
  return (
    '<g transform="translate(' +
    n(cx) +
    ' ' +
    n(cy) +
    ') scale(' +
    s +
    ')"' +
    (alpha < 1 ? ' opacity="' + alpha + '"' : '') +
    '>' +
    cone +
    burst +
    '</g>'
  );
}
function acute(cx, baseY, size, color = '#ffd875', alpha = 1) {
  const k = size / 26;
  const d =
    'M' +
    n(cx - 1.4 * k) +
    ' ' +
    n(baseY - 16.4 * k) +
    ' L' +
    n(cx + 2 * k) +
    ' ' +
    n(baseY - 21.4 * k) +
    ' L' +
    n(cx + 4.3 * k) +
    ' ' +
    n(baseY - 20.1 * k) +
    ' L' +
    n(cx - 0.1 * k) +
    ' ' +
    n(baseY - 15.8 * k) +
    ' Z';
  return fill(d, color, alpha);
}
function accentE(cx, baseY, size, color = white, mark = '#ffd875', alpha = 1, weight = '') {
  const opt = center + (weight ? ' ' + weight : '') + (alpha < 1 ? ' opacity="' + alpha + '"' : '');
  return text(n(cx), n(baseY), 'e', size, color, opt) + acute(cx, baseY, size, mark, alpha);
}
function loupe(cx, cy, r = 5.2, color = '#8ab8d8') {
  const o = n(r * 0.73);
  return (
    '<circle cx="' +
    n(cx) +
    '" cy="' +
    n(cy) +
    '" r="' +
    n(r) +
    '" fill="none" stroke="' +
    color +
    '" stroke-width="1.9"/>' +
    line(
      'M' + n(cx + o) + ' ' + n(cy + o) + 'l' + n(r * 0.78) + ' ' + n(r * 0.78),
      color,
      1.9,
      1,
      'stroke-linecap="round"',
    )
  );
}
const dots = (cx, cy, color = '#9ee7ff') => seq(3, (i) => circle(cx + (i - 1) * 10, cy, 2.3, color));
// Real stringMiddleOverflow(query, 18) examples from PR #814: # + 10 party poppers and 10 decomposed e + acute.
function twebCard([id, name, sub, , num, c], mobile, still) {
  const w = mobile ? 596 : 1192,
    h = mobile ? 356 : 190;
  const border = 'stroke="#fff" stroke-opacity=".22"';
  const clipBox = 'stroke="#ffffff" stroke-opacity=".16" stroke-dasharray="3 3"';
  const end = 'text-anchor="end"';
  const px = mobile ? 28 : 302,
    py = mobile ? 96 : 26,
    pw = mobile ? 540 : 862,
    ph = mobile ? 234 : 136;
  const chrome =
    rect(px, py, pw, ph, 15, '#060d1a', 0.9, border) +
    seq(3, (i) => circle(px + 22 + 14 * i, py + 20, 4, ['#ff8366', '#ffd667', '#56dca1'][i])) +
    text(px + pw - 20, py + 26, 'No results · search hint', 18, '#e1e9fa', end) +
    line('M' + (px + 1) + ' ' + (py + 39) + 'H' + (px + pw - 1), '#ffffff', 1, 0.16);
  const emojiIn = mobile
    ? loupe(65, 156, 5.2) +
      text(91, 165, '#', 20, '#ced9e9', 'font-weight="600"') +
      [120, 146, 172].map((x) => popper(x, 157, 20)).join('') +
      '<g class="clipped">' +
      rect(189, 143, 108, 28, 6, '#ffffff', 0.04, clipBox) +
      [204, 230, 256, 282].map((x) => popper(x, 157, 20, 0.28)).join('') +
      '</g>' +
      [314, 340, 366].map((x) => popper(x, 157, 20)).join('') +
      text(544, 163, 'emoji', 16, '#8eb2cf', end)
    : loupe(339, 86, 5.2) +
      text(365, 95, '#', 20, '#ced9e9', 'font-weight="600"') +
      [392, 416, 440].map((x) => popper(x, 87, 20)).join('') +
      '<g class="clipped">' +
      rect(456, 73, 100, 28, 6, '#ffffff', 0.04, clipBox) +
      [470, 494, 518, 542].map((x) => popper(x, 87, 20, 0.28)).join('') +
      '</g>' +
      [572, 596, 620].map((x) => popper(x, 87, 20)).join('') +
      text(714, 93, 'emoji', 15, '#8eb2cf', end);
  const emojiOut = mobile
    ? '<g class="output">' +
      rect(43, 176, 510, 43, 8, c, 0.17) +
      line('M58 197h18m-7 -7 7 7-7 7', c, 2.5) +
      text(91, 206, '#', 25, white, bold) +
      [134, 170, 206].map((x) => popper(x, 197.5, 25)).join('') +
      dots(248, 204) +
      [290, 326, 362].map((x) => popper(x, 197.5, 25)).join('') +
      '</g>'
    : '<g class="output">' +
      rect(317, 106, 402, 43, 8, c, 0.17) +
      line('M332 127h18m-7 -7 7 7-7 7', c, 2.5) +
      text(365, 136, '#', 25, white, bold) +
      [406, 440, 474].map((x) => popper(x, 127.5, 25)).join('') +
      dots(516, 134) +
      [558, 592, 626].map((x) => popper(x, 127.5, 25)).join('') +
      '</g>';
  const accentIn = mobile
    ? loupe(65, 253, 5.2) +
      [98, 124, 150, 176].map((x) => accentE(x, 263, 21, '#e8f2ff', '#ffd875', 1, 'font-weight="600"')).join('') +
      '<g class="clipped">' +
      rect(191, 240, 82, 28, 6, '#ffffff', 0.04, clipBox) +
      [206, 232, 258].map((x) => accentE(x, 263, 21, '#e8f2ff', '#ffd875', 0.28, 'font-weight="600"')).join('') +
      '</g>' +
      [288, 314, 340].map((x) => accentE(x, 263, 21, '#e8f2ff', '#ffd875', 1, 'font-weight="600"')).join('') +
      text(530, 260, 'e +', 16, '#8eb2cf', end) +
      acute(538, 264, 20, '#ffd875')
    : loupe(769, 86, 5.2) +
      [802, 826, 850, 874].map((x) => accentE(x, 96, 21, '#e8f2ff', '#ffd875', 1, 'font-weight="600"')).join('') +
      '<g class="clipped">' +
      rect(889, 73, 76, 28, 6, '#ffffff', 0.04, clipBox) +
      [903, 927, 951].map((x) => accentE(x, 96, 21, '#e8f2ff', '#ffd875', 0.28, 'font-weight="600"')).join('') +
      '</g>' +
      [980, 1004, 1028].map((x) => accentE(x, 96, 21, '#e8f2ff', '#ffd875', 1, 'font-weight="600"')).join('') +
      text(1131, 93, 'e +', 15, '#8eb2cf', end) +
      acute(1139, 98, 19, '#ffd875');
  const accentOut = mobile
    ? '<g class="output">' +
      rect(43, 273, 510, 43, 8, c, 0.17) +
      line('M58 294h18m-7 -7 7 7-7 7', c, 2.5) +
      [98, 130, 162, 194].map((x) => accentE(x, 305, 26, white, '#ffd875', 1, bold)).join('') +
      dots(234, 302) +
      [274, 306, 338].map((x) => accentE(x, 305, 26, white, '#ffd875', 1, bold)).join('') +
      '</g>'
    : '<g class="output">' +
      rect(747, 106, 402, 43, 8, c, 0.17) +
      line('M762 127h18m-7 -7 7 7-7 7', c, 2.5) +
      [802, 831, 860, 889].map((x) => accentE(x, 138, 26, white, '#ffd875', 1, bold)).join('') +
      dots(928, 135) +
      [967, 996, 1025].map((x) => accentE(x, 138, 26, white, '#ffd875', 1, bold)).join('') +
      '</g>';
  const divider = mobile ? line('M43 231H553', '#ffffff', 1, 0.12) : line('M733 75V152', '#ffffff', 1, 0.14);
  const header = mobile
    ? emblem(id, 28, 24, 54, c) +
      text(96, 48, name, 32, white, bold + ' letter-spacing="-.8"') +
      text(96, 76, sub, 21, '#e0edfe') +
      merge(374, 42, 1.04) +
      text(407, 60, 'Merged  #' + num, 22, '#ebd6ff', bold)
    : emblem(id, 28, 32, 54, c) +
      text(96, 56, name, 32, white, bold + ' letter-spacing="-.8"') +
      text(96, 84, sub, 21, '#e0edfe') +
      merge(35, 122, 1.04) +
      text(68, 140, 'Merged  #' + num, 22, '#ebd6ff', bold);
  const body =
    fields(w, h, c) +
    rect(0, 0, w, h, 0, '#070e18', 0.31) +
    header +
    chrome +
    emojiIn +
    emojiOut +
    divider +
    accentIn +
    accentOut;
  const css =
    '.output{animation:resolve 5s ease-in-out infinite}.clipped{animation:clipFade 5s ease-in-out infinite}' +
    '@keyframes resolve{0%,76%,100%{opacity:1}86%{opacity:.58;transform:translateY(3px)}}' +
    '@keyframes clipFade{0%,76%,100%{opacity:1}86%{opacity:.55}}';
  const title = 'Telegram Web K keeps emoji and accented letters whole in shortened search hints · Merged #' + num;
  canvas(id + '-link' + (mobile ? '-mobile' : ''), title, w, h, body, paints(c), css, still, 24);
}
// The last hour of a 25-hour day is visible up to local midnight.
function hoursCard([id, name, sub, , num, c], mobile, still) {
  const w = mobile ? 596 : 1192,
    h = mobile ? 356 : 190;
  const header =
    emblem(id, 28, mobile ? 24 : 34, 54, c) +
    text(96, mobile ? 48 : 58, name, 29, white, bold + ' letter-spacing="-.8"') +
    text(96, mobile ? 76 : 86, sub, 21, '#e0edfe') +
    merge(mobile ? 374 : 35, mobile ? 42 : 122, 1.04) +
    text(mobile ? 407 : 68, mobile ? 60 : 140, 'Merged  #' + num, 22, '#ebd6ff', bold);
  const gold = '#ffdb8d';
  const night =
    circle(0, 0, 45, '#778dff', 0.1) +
    fill('M-3 -28A29 29 0 1 0 29 7A27 27 0 0 1 -3 -28', gold) +
    shine(18, -16, 8) + shine(34, -26, 4) + shine(-34, 21, 4);
  const title = 'The last hour stays visible';
  const day = 'Berlin · 27 Oct 2019 · 25-hour day';
  const caption = mobile
    ? g('translate(85 158) scale(.85)', night) +
      text(145, 149, title, 28, white, bold) +
      text(145, 184, day, 22, '#c6d1ed')
    : g('translate(396 94)', night) +
      text(460, 87, title, 26, white, bold) +
      text(460, 119, day, 20, '#c6d1ed');
  const step = mobile ? 146 : 101;
  const bar =
    rect(0, -6, step * 3, 12, 6, '#363952') +
    rect(step * 2, -13, step, 26, 8, c, 0.2, 'class="glow"') +
    rect(step * 2, -6, step, 12, 6, c) +
    text(step * 2.5, -26, 'Open', 22, gold, center + ' ' + bold) +
    ['21:00', '22:00', '23:00', '00:00'].map((hour, i) =>
      circle(i * step, 0, i < 2 ? 5 : 8, '#11152c', 1,
        'stroke="' + (i < 2 ? '#8996bd' : gold) + '" stroke-width="3"') +
      text(i * step, 40, hour, mobile ? 23 : 20, i < 2 ? '#bec7de' : white, center),
    ).join('');
  const panel = mobile ? [28, 96, 540, 234] : [332, 26, 832, 136];
  const body =
    fields(w, h, c) +
    rect(0, 0, w, h, 0, '#111126', 0.42) +
    header +
    rect(...panel, 16, '#0b1027', 0.93, 'stroke="#fff" stroke-opacity=".22"') +
    caption +
    g(mobile ? 'translate(79 271)' : 'translate(806 98)', bar);
  const css = '.glow{animation:lastHour 2.8s ease-in-out infinite alternate}@keyframes lastHour{to{opacity:.48}}';
  canvas(id + '-link' + (mobile ? '-mobile' : ''), name + ' · ' + title + ' · Merged #' + num,
    w, h, body, paints(c), css, still, 24);
}
function tile([id, name, sub, repo, num, c], wide = false) {
  const w = wide ? 620 : 310,
    h = 113;
  const body =
    fields(w, h, c) +
    rect(0, 0, w, h, 0, '#0b1019', 0.28) +
    emblem(id, 21, 27, 58, c) +
    text(
      93,
      49,
      id === 'planning' ? 'Planning w/ Files' : name,
      id === 'planning' || id === 'translate' ? 22 : 24,
      white,
      bold + ' letter-spacing="-.65"',
    ) +
    merge(94, 66, 0.81) +
    text(118, 80, 'Merged  #' + num, 19, '#e7d2ff') +
    (wide ? g('translate(342 23)', arcLabel(sub)) : '');
  canvas(id + (wide ? '-link-wide' : '-link'), name + ' · Merged #' + num, w, h, body, paints(c), '', false, 20);
}
function curvedQuote([id, name, sub, repo, num, c], mobile) {
  const w = mobile ? 550 : 1100,
    h = mobile ? 260 : 219;
  const lines = mobile
    ? [
        'The renderer-proxy approach is a',
        'good solution, particularly because',
        'it preserves matplotlib’s native',
        'metrics and backend-specific behavior.”',
      ]
    : [
        'The renderer-proxy approach is a good solution,',
        'particularly because it preserves matplotlib’s native',
        'metrics and backend-specific behavior.”',
      ];
  const body =
    fields(w, h, c) +
    rect(0, 0, w, h, 0, '#080e15', 0.56) +
    text(32, 70, '“', 72, '#fff5cd', 'class="serif"') +
    lines.map((s, i) => text(77, 49 + i * 32, s, mobile ? 23 : 26, white, 'font-weight="600"')).join('') +
    (mobile ? '' : g('translate(797 42)', arcLabel(sub))) +
    line('M29 ' + (h - 84) + 'H' + (w - 29), '#fff', 1, 0.26) +
    emblem(id, 31, h - 68, 46, c) +
    text(92, h - 38, '@thiebes', 22, white, bold) +
    text(w - 34, h - 38, name + '  #' + num, 20, '#e2e8f1', 'text-anchor="end"');
  const title = '“' + lines.join(' ') + ' · @thiebes';
  canvas(id + '-quote' + (mobile ? '-mobile' : ''), title, w, h, body, paints(c), '', false, 26);
}
function quote(id, c, lines, owner, project) {
  const w = 550,
    h = 219;
  const body =
    fields(w, h, c) +
    rect(0, 0, w, h, 0, '#080e15', 0.5) +
    text(32, 70, '“', 72, '#fff5cd', 'class="serif"') +
    lines
      .map((s, i) =>
        text(
          79,
          (lines.length === 1 ? 73 : 48) + i * 30,
          s,
          25,
          '#fff',
          'font-weight="600" letter-spacing="-.33"',
        ),
      )
      .join('') +
    line('M29 135H521', '#fff', 1, 0.26) +
    emblem(id, 31, 151, 46, c) +
    text(92, 181, owner, 22, white, bold) +
    text(w - 34, 181, project, 20, '#e2e8f1', 'text-anchor="end"');
  canvas(id + '-quote', lines.join(' ') + ' · ' + owner, w, h, body, paints(c), '', false, 26);
}
for (const project of projects.slice(0, 4))
  for (const wide of [false, true]) for (const still of [false, true]) featured(project, wide, still);
for (const project of projects) {
  if (project[0] === 'vue' || project[0] === 'excel') {
    for (const still of [false, true]) exampleCard(project, still);
  } else if (project[0] === 'tweb') {
    for (const mobile of [false, true]) for (const still of [false, true]) twebCard(project, mobile, still);
  } else if (project[0] === 'hours') {
    for (const mobile of [false, true]) for (const still of [false, true]) hoursCard(project, mobile, still);
  } else tile(project);
}
const curved = projects.find(([id]) => id === 'curved');
tile(curved, true);
for (const mobile of [false, true]) curvedQuote(curved, mobile);
quote(
  'planning',
  '#f87542',
  ['With your lookup change the hook', 'printed the active plan and both', 'doctor checks passed.”'],
  '@OthmanAdi',
  'Planning with Files',
);
quote('check', '#2987fa', ['Thanks, this works well.”'], '@okken', 'pytest-check');

// Each floating tōrō represents one merged pull request.
function pagoda(x, y, s) {
  let body = rect(-20, -164, 40, 164, 1, '#21101a') + line('M0 -240V-156', '#0b0b16', 4);
  body += seq(7, (i) => line('M-6 ' + (-225 + i * 5) + 'h12', '#130d15', 3));
  for (let i = 0; i < 5; i++) {
    const w = 51 + i * 9,
      k = -160 + i * 34;
    let layer =
      rect(-w * 0.54, -5, w * 1.08, 34, 0, '#1c111b') + rect(-w * 0.46, 9, w * 0.92, 12, 0, '#e24b21');
    layer += seq(10, (j) =>
      rect(-w * 0.45 + j * w * 0.094, 10, w * 0.07, 9, 0, j % 4 ? '#ffc871' : '#a22923'),
    );
    layer += seq(7, (j) => rect(-w * 0.51 + j * w * 0.165, 8, 2, 17, 0, '#5d1819'));
    layer += rect(-w * 0.58, 23, w * 1.16, 4, 0, '#130d13');
    const roof =
      'M-' +
      w +
      ' -6 Q-' +
      n(0.6 * w) +
      ' 0 0 -' +
      (i ? 28 : 40) +
      ' Q' +
      n(0.6 * w) +
      ' 0 ' +
      w +
      ' -6 Q' +
      n(0.7 * w) +
      ' 13 0 10 Q-' +
      n(0.7 * w) +
      ' 13 -' +
      w +
      ' -6Z';
    layer += fill(roof, '#120d15') + line('M-' + w + ' -6Q0 14 ' + w + ' -6', '#d26132', 1.8, 0.89);
    layer += seq(9, (j) =>
      line('M' + n(w * (j - 4) * 0.19) + ' 6l' + (4 - j) * 3 + ' -7', '#84362c', 1, 0.65),
    );
    layer += circle(-w, -7, 1.9, '#ffd991') + circle(w, -7, 1.9, '#ffd991');
    body += g('translate(0 ' + k + ')', layer);
  }
  return g('translate(' + x + ' ' + y + ') scale(' + s + ')', body);
}
function pine(x, y, s, color) {
  const tree = fill('M-4 0Q-1 -23 -6 -37L-17 -50L-4 -41L6 -77L0 -40Q4 -32 21 -54Q16 -39 2 -30L3 0Z', color);
  return g(
    'translate(' + x + ' ' + y + ') scale(' + s + ')',
    tree +
      seq(6, (i) => {
        const k = (i % 2 ? -1 : 1) * (i * 3 + 3),
          b = -76 + i * 8;
        return (
          '<ellipse cx="' +
          k +
          '" cy="' +
          b +
          '" rx="' +
          (9 + i * 2.7) +
          '" ry="' +
          (7 + i * 0.42) +
          '" fill="' +
          color +
          '"/>' +
          seq(6, (j) => circle(k + (j - 2.5) * (3 + i * 0.93), b - rnd() * 7, 4 + 0.62 * i, color))
        );
      }),
  );
}
function shrine() {
  let beams = '';
  for (const s of [-1, 1]) {
    beams += g(
      'scale(' + s + ' 1)',
      fill('M80 0L71 -173H52L59 0Z', 'url(#wood)') +
        line('M59 -1L52 -172', '#ffb467', 2) +
        fill('M57 0H82V-27H57Z', '#210f17') +
        rect(53, -32, 31, 6, 0, '#411117') +
        rect(47, -153, 31, 6, 0, '#5d1b14'),
    );
  }
  return (
    beams +
    rect(-109, -128, 218, 10, 1, '#421319') +
    line('M-109 -127H109', '#ff9e56', 2) +
    fill('M-132 -186Q0 -159 132 -186L119 -173Q0 -148 -119 -173Z', '#110c16') +
    line('M-132 -186Q0 -159 132 -186', '#ffd293', 2) +
    fill('M-110 -170Q0 -150 110 -170L106 -158Q0 -140 -106 -158Z', '#571516') +
    rect(-10, -164, 20, 36, 0, '#240f0e') +
    rect(-8, -158, 16, 27, 0, '#af3819', 0.94, 'stroke="#edb34e"') +
    line('M-57 -108Q0 -80 57 -108', '#250f12', 3) +
    seq(7, (i) =>
      g(
        'translate(' + (i - 3) * 14 + ' ' + (-94 - (i - 3) ** 2 * 0.9) + ') rotate(' + (i - 3) * 3 + ')',
        fill('M0 0L-3 5H1L-3 12H1L-1 19L6 10H3L7 3H3L4 0Z', '#f9d5a5'),
      ),
    )
  );
}
function lantern(x, y, s, i) {
  const body =
    rect(-21, -47, 42, 45, 2, 'url(#lamp)', 1, 'stroke="#ff6725" stroke-width="2"') +
    rect(18, -45, 6, 43, 0, '#e6380c') +
    seq(6, (j) => line('M-20 ' + (-42 + 7 * j) + 'h42', '#d85218', 0.6, 0.38)) +
    seq(2, (j) => rect(j ? 17 : -19, -47, 1.4, 45, 0, '#dc5727')) +
    fill('M-27 -45L-20 -51H18L28 -46L23 -43H-23Z', '#3f1315') +
    line('M-26 -45H26', '#ffb969', 1.4) +
    rect(-24, -4, 49, 5, 0, '#5b1610') +
    fill('M-33 0H34L29 6H-24Z', '#290e14') +
    line('M-30 2H32', '#ff8336', 1.6) +
    '<g fill="none" stroke="#951f12" stroke-width="2" opacity=".8">' +
    circle(-6, -32, 2.4, 'none') +
    circle(-6, -18, 2.4, 'none') +
    circle(7, -18, 2.4, 'none') +
    line('M-6 -30V-20M-6 -29Q-3 -18 5 -18', '#951f12', 2) +
    '</g>';
  let reflection = seq(20, (j) => {
    let w = 8 + rnd() * 31;
    return line(
      'M' + n(-w / 2 + rnd() * 12 - 6) + ' ' + (9 + j * 2.7) + 'h' + n(w),
      j % 3 ? '#ff8b21' : '#ffe77c',
      1 + rnd() * 1.5,
      n(0.8 - j * 0.035),
    );
  });
  return g(
    'translate(' + x + ' ' + y + ') scale(' + s + ')',
    '<g class="bob" style="animation-delay:-' +
      i * 1.7 +
      's">' +
      circle(0, -18, 68, 'url(#warmth)', 0.76) +
      body +
      '</g><g class="ripple" style="animation-delay:-' +
      i * 1.3 +
      's">' +
      reflection +
      '</g>',
  );
}
function bay(still) {
  seed = 150;
  const w = 1320,
    h = 415,
    water = 251;
  const defs =
    grad('dusk', [
      ['#070e1f'],
      ['#211729', 1, 0.24],
      ['#8d2632', 1, 0.56],
      ['#f6542c', 1, 0.72],
      ['#ffc17a'],
    ]) +
    grad('bay', [['#a64330'], ['#351421', 1, 0.25], ['#071021', 1, 0.65], ['#080c18']]) +
    grad('disc', [['#ff4024'], ['#ff9b4b'], ['#ffe68b']]) +
    grad('lamp', [['#ff4811'], ['#fff29c'], ['#ffba43']]) +
    grad('wood', [['#420e14'], ['#a5280e'], ['#47111b']]) +
    grad(
      'warmth',
      [
        ['#ffc654', 1],
        ['#fe5615', 0.45],
        ['#ff3211', 0.1],
        ['#ed2708', 0],
      ],
      true,
    ) +
    grad('blaze', [['#ffe481'], ['#f8280b', 0.42], ['#e91a16', 0]], true);
  let scene =
    rect(0, 0, w, water, 0, 'url(#dusk)') +
    stars(w, 155) +
    circle(669, 150, 317, 'url(#blaze)') +
    circle(669, 144, 113, 'url(#disc)');
  scene += seq(65, (i) => {
    let x = rnd() * w,
      y = 16 + rnd() * 180;
    return line(
      'M' + n(x) + ' ' + n(y) + 'h' + n(15 + rnd() * 161),
      i % 4 ? '#c2392b' : '#fed089',
      0.3 + rnd() * 1.6,
      n(0.12 + 0.26 * rnd()),
    );
  });
  for (let i = 0; i < 8; i++) {
    let x = [125, 989, 842, 300, 905, 174, 539, 706][i],
      y = [54, 73, 125, 84, 38, 132, 147, 94][i];
    scene += g(
      'translate(' + x + ' ' + y + ') scale(' + (i % 2 ? 1 : -1) + ' 1)',
      fill(
        'M-25 0H155Q169 3 155 6H36Q24 9 36 12H82Q89 15 82 18H-50Q-63 15 -50 12H12Q18 9 12 6H-25Q-39 3 -25 0',
        '#e56637',
        0.27,
      ) + line('M-28 1H119M-46 17H80', '#ffb650', 0.8, 0.48),
    );
  }
  function coast(base, amp, color, offset) {
    let path = 'M-10 255';
    for (let i = -1; i < 168; i++) {
      const f = i / 165;
      path +=
        'L' +
        i * 8 +
        ' ' +
        n(
          base -
            amp *
              (Math.pow(Math.abs(f - 0.5) * 2, 0.9) +
                0.15 * sin(24 * f + offset) +
                0.1 * sin(47 * f + offset) +
                0.15 * rnd()),
        );
    }
    return fill(path + 'V255Z', color);
  }
  scene +=
    coast(229, 115, '#a13e38', 1) +
    coast(239, 92, '#742339', 3) +
    coast(247, 65, '#401931', 1) +
    birds(487, 99, 1.48) +
    birds(836, 91, 0.79);
  scene += seq(32, (i) => {
    const x = i < 16 ? i * 31 : w - (i - 16) * 31,
      y = 212 + rnd() * 21;
    return g(
      'translate(' + x + ' ' + n(y) + ')',
      rect(-21, 0, 42, 28, 0, '#241322') +
        fill('M-27 4L-11 -7H11L27 4Z', '#190e1c') +
        seq(5, (j) => rect(j * 7 - 17, 7, 5, 9, 0, rnd() < 0.42 ? '#ffc65e' : '#d3441b', 0.76)),
    );
  });
  scene +=
    pagoda(260, 232, 0.94) + pagoda(1158, 235, 0.57) + pagoda(1010, 228, 0.32) + coast(256, 36, '#1a1021', 2);
  scene += seq(14, (i) => pine(i < 7 ? i * 58 : 1320 - (i - 7) * 53, 225, n(0.49 + rnd() * 0.69), '#130f1d'));
  scene += seq(52, (i) => {
    let x = i % 2 ? 31 + rnd() * 429 : 868 + rnd() * 431;
    return circle(x, 209 + rnd() * 32, rnd() * 1.8 + 0.45, '#ffb25f', 0.84, 'class="tw"');
  });
  scene += g('translate(666 252) scale(1.05)', shrine()) + rect(0, water, w, h - water, 0, 'url(#bay)');
  scene += seq(326, (i) => {
    let x = rnd() * w,
      y = water + rnd() * 156;
    return line(
      'M' + n(x) + ' ' + n(y) + 'h' + n(5 + rnd() * 80),
      i % 5 === 0 ? '#98c8e8' : '#0c0c1a',
      n(1.5 * rnd() + 0.35),
      n(rnd() * 0.42),
    );
  });
  scene +=
    '<g class="ripple">' +
    seq(110, (i) => {
      const width = rnd() * 93 + 6;
      return line(
        'M' +
          n(667 - width / 2 + (rnd() - 0.5) * (187 - i * 0.45)) +
          ' ' +
          n(water + i * 1.4) +
          'h' +
          n(width),
        i % 4 ? '#ff622a' : '#ffb44c',
        n(rnd() * 2.9),
        n(0.95 - i * 0.007),
      );
    }) +
    '</g>';
  scene += seq(11, (i) => line('M536 ' + (253 + i * 2) + 'h250', '#fbc488', 0.6, n(0.37 - i * 0.03)));
  // A flowering bough frames the right edge.
  scene +=
    fill(
      'M1330 20Q1240 28 1133 88Q1080 114 1010 100Q1082 106 1130 81L1040 41L1145 72Q1200 42 1222 31L1194 0H1330Z',
      '#120e1c',
    ) +
    line(
      'M1320 22Q1188 54 1095 23T933 37 M1143 76Q1113 68 1083 92T954 109 M1200 55Q1172 109 1181 118',
      '#170c15',
      4,
    );
  scene += seq(130, (i) => {
    const x = 949 + rnd() * 381,
      y = 39 + sin((x - 920) * 0.022) * 17 + (rnd() - 0.5) * 34 + (i % 3 === 0 ? 36 : 0);
    return g(
      'translate(' + n(x) + ' ' + n(y) + ') scale(' + n(0.25 + rnd() * 1.22) + ')',
      fill(
        'M0 0Q-16 -5 -7 -9Q0 -14 1 -2Q4 -17 10 -9Q17 -4 3 0Q10 10 5 11Q-2 12 -1 3Q-13 12 -12 4Q-12 0 0 0',
        i % 3 === 0 ? '#f05555' : i % 3 === 1 ? '#8f2134' : '#53142b',
        0.92,
      ) + circle(0, 0, 1.55, '#ffd490'),
    );
  });
  scene += seq(67, (i) => {
    const x = rnd() * w,
      y = 4 + rnd() * 260;
    return g(
      'translate(' + n(x) + ' ' + n(y) + ')',
      '<g class="ember" style="animation-delay:-' +
        n(8 * rnd()) +
        's">' +
        (i % 4
          ? circle(0, 0, 1 + rnd(), i % 2 ? '#ffb456' : '#ffea9a', 0.84)
          : fill('M-4 0Q-1 -5 5 -1Q3 3 -4 0', '#ff6456')) +
        '</g>',
    );
  });
  const places = [
    [118, 349, 1.43],
    [292, 290, 0.8],
    [415, 363, 1.24],
    [548, 313, 0.98],
    [783, 300, 0.76],
    [900, 357, 1.34],
    [1038, 310, 1.03],
    [1208, 340, 1.48],
    [668, 354, 1.22],
    [205, 318, 0.65],
    [1116, 286, 0.57],
    [480, 285, 0.56],
    [962, 277, 0.68],
    [345, 324, 0.62],
  ];
  const spots = projects.map((p, i) =>
    i < places.length ? places[i] : [190 + (((i - places.length) * 179) % 977), 383 - (i % 3) * 36, 0.63],
  );
  scene += spots
    .sort((a, b) => a[1] - b[1])
    .map(([x, y, s], i) => lantern(x, y, s, i))
    .join('');
  const css =
    motion +
    '.bob{animation:drift 4.9s ease-in-out infinite alternate}.ripple{animation:wake 3s ease-in-out infinite alternate}.ember{animation:rise 8s linear infinite}@keyframes drift{from{transform:translate(-3px,1px)}to{transform:translate(6px,-3px)}}@keyframes wake{from{opacity:.64;transform:translate(-2px,2px)}to{opacity:.98;transform:translate(3px,0)}}@keyframes rise{0%{opacity:0;transform:translate(-16px,35px)}20%,70%{opacity:1}100%{opacity:0;transform:translate(42px,-69px)}}';
  canvas(
    'festival',
    'At dusk, ' +
      projects.length +
      ' lanterns float past a torii gate. Each represents one merged pull request.',
    w,
    h,
    scene,
    defs,
    css,
    still,
    33,
  );
}
bay(false);
bay(true);

function submission(id, title, label) {
  const spiral = (t0, t1, steps) => {
    const tMax = 3.65 * Math.PI,
      rot = -0.35 * Math.PI;
    const pts = Array.from({ length: steps + 1 }, (_, i) => {
      const t = t0 + ((t1 - t0) * i) / steps,
        r = 4.2 + (22 * t) / tMax,
        a = t + rot;
      return [35 + r * cos(a), 31.87 + r * sin(a)];
    });
    let d = 'M' + n(pts[0][0]) + ' ' + n(pts[0][1]);
    for (let i = 1; i < pts.length - 2; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2,
        my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += 'Q' + n(pts[i][0]) + ' ' + n(pts[i][1]) + ' ' + n(mx) + ' ' + n(my);
    }
    const prev = pts[pts.length - 2],
      last = pts[pts.length - 1];
    return d + 'Q' + n(prev[0]) + ' ' + n(prev[1]) + ' ' + n(last[0]) + ' ' + n(last[1]);
  };
  const marks = {
    vscode: [
      '#39b7ff',
      seq(4, (i) =>
        rect(
          5 + (i % 2) * 28,
          5 + Math.floor(i / 2) * 28,
          25,
          25,
          0,
          ['#f25022', '#7fba00', '#00a4ef', '#ffb900'][i],
        ),
      ),
    ],
    google: [
      '#ec6642',
      fill('M9 10H43V21H21V29H36V40H21V56H9Z', '#4285f4') +
        circle(48, 17, 10, '#ea4335') +
        fill('M26 56L42 30H58L42 56Z', '#fbbc04') +
        fill('M42 56L50 43L58 56Z', '#34a853'),
    ],
    adobe: [
      '#f04835',
      fill('M1 5H25L1 59ZM39 5H63V59ZM32 25L47 59H37L33 49H21Z', '#ff533e'),
    ],
    vercel: ['#abb7de', fill('M2 54L32 5L62 54Z', white)],
    docker: [
      '#2496ed',
      rect(21, 8, 10, 8, 1.6, '#8ad8ff') +
        seq(3, (i) => rect(9 + i * 12, 18, 10, 8, 1.6, '#47b5ff')) +
        seq(4, (i) => rect(9 + i * 12, 28, 10, 8, 1.6, '#2496ed')) +
        line('M5 45.5Q14 41.5 23 45.5T41 45.5T59 45.5', '#38b6ff', 4.2, 1, 'stroke-linecap="round"') +
        line('M8 54Q16 50.5 24 54T40 54T56 54', '#8ad8ff', 3.4, 0.68, 'stroke-linecap="round"'),
    ],
    vite: [
      '#a87cff',
      fill('M5 12L26 18.2L19.2 30H29.7L28.3 47.4H32.2V58Z', '#8b5cf6') +
        fill('M59 12L37.1 18.5L36.9 20H46.7L32 47.4V58Z', '#22b8f0') +
        fill('M36.5 5L23.5 27.5H32.5L31 44L42.5 22.5H34Z', '#76ecff') +
        fill('M36.5 5L23.5 27.5H32.5L34 22.5Z', '#eefcff'),
    ],
    grafana: [
      '#ff7b24',
      line(spiral(2.4 * Math.PI, 3.65 * Math.PI, 18), '#f05a1a', 5.4, 1, 'stroke-linecap="round"') +
        line(spiral(1.2 * Math.PI, 2.45 * Math.PI, 18), '#ff871f', 5, 1, 'stroke-linecap="round"') +
        line(spiral(0, 1.25 * Math.PI, 18), '#ffbe3b', 4.6, 1, 'stroke-linecap="round"'),
    ],
    salesforce: [
      '#00a1e0',
      rect(14.5, 37, 35, 14, 0, '#00a1e0') +
        circle(14.5, 40.5, 10.5, '#00a1e0') +
        circle(25, 27, 13, '#00a1e0') +
        circle(39.5, 29.5, 11.5, '#00a1e0') +
        circle(49.5, 40.5, 10.5, '#00a1e0') +
        line('M16.7 23.1A9.2 9.2 0 0 1 30.3 19.5', '#89e4ff', 2.6, 0.72, 'stroke-linecap="round"'),
    ],
  };
  const [color, mark] = marks[id];
  const body =
    rect(0, 0, 310, 106, 0, '#0b111c') +
    circle(28, 66, 103, 'url(#halo)', 0.29) +
    g('translate(19 26) scale(.8)', mark) +
    text(84, 46, title, 23, white, bold + ' letter-spacing="-.5"') +
    text(84, 74, label, 19, '#c7d5e4') +
    line('M267 60l15 -15m-14 0h14v14', color, 2.4);
  canvas(id + '-pr', title + ' · ' + label + ' pull request', 310, 106, body, paints(color), '', false, 20);
}
[
  ['vscode', 'Microsoft', 'VS Code LSP'],
  ['google', 'Google Fonts', 'ufo2ft'],
  ['adobe', 'Adobe', 'AFDKO'],
  ['vercel', 'Vercel', 'styled-jsx'],
  ['docker', 'Docker', 'CLI'],
  ['vite', 'Vite', 'plugin-rsc'],
  ['grafana', 'Grafana', 'Cog'],
  ['salesforce', 'Salesforce', 'LWC ESLint'],
].forEach(([id, title, label]) => submission(id, title, label));
