/* Ferro 54.0 · disegno dei caschi in SVG.
   F54.helmet({ type, design, shell, c1, c2, num, name, shadow }) restituisce una stringa SVG.
   type: 'sci' | 'moto' | 'bici' | 'altro'. design: id del catalogo, 'custom' (zone vuote) o 'plain'. */
window.F54 = window.F54 || {};

(function () {
  let uid = 0;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DARK = '#141210';

  // Sagome viste di lato, fronte a sinistra. viewBox 0 0 400 330.
  const SHAPES = {
    sci: {
      shell: 'M64 196C58 120 120 52 205 50C290 48 345 105 348 170C349 195 342 212 328 220L262 224C252 200 232 186 205 186C172 186 150 200 140 214L92 210C76 208 66 204 64 196Z',
      over: () => `
        <path d="M140 214C150 200 172 188 205 188C235 188 255 204 262 226L258 266C255 284 240 292 222 292L174 292C153 292 140 280 140 262Z" fill="${DARK}"/>
        <path d="M168 224C178 214 192 210 206 210C226 210 240 220 242 234L240 258C238 268 230 274 218 274L182 274C170 274 164 266 164 256Z" fill="#2E2A26"/>
        <path d="M64 196C66 204 76 208 92 210L140 214M262 224L328 220" fill="none" stroke="${DARK}" stroke-width="7" stroke-linecap="round"/>
        <g stroke="${DARK}" stroke-width="9" stroke-linecap="round"><path d="M150 80l26-10"/><path d="M226 64l30 2"/><path d="M296 92l18 14"/></g>
        <rect x="338" y="150" width="12" height="30" rx="3" fill="${DARK}"/>
        <path d="M184 292L168 314M232 292L218 314" stroke="${DARK}" stroke-width="7" stroke-linecap="round"/>`,
      nameAt: [298, 204, 6], numAt: [104, 192]
    },
    moto: {
      shell: 'M58 200C50 112 118 46 212 46C300 46 356 108 356 190C356 236 336 266 300 280L150 288C112 290 74 272 64 242C60 230 58 214 58 200Z',
      over: id => `
        <linearGradient id="v${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4652"/><stop offset="1" stop-color="#0F1216"/></linearGradient>
        <path d="M60 152C76 120 126 104 194 108C208 109 216 120 214 132L208 168C206 178 198 184 186 184L72 186C62 186 56 178 56 168Z" fill="url(#v${id})" stroke="${DARK}" stroke-width="4"/>
        <path d="M80 140C110 124 150 118 186 120" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>
        <circle cx="230" cy="148" r="12" fill="${DARK}"/>
        <path d="M300 280L150 288C112 290 74 272 64 242" fill="none" stroke="${DARK}" stroke-width="8" stroke-linecap="round"/>
        <g stroke="${DARK}" stroke-width="6" stroke-linecap="round"><path d="M80 232l22-6"/><path d="M86 250l22-6"/><path d="M200 58l30 0"/></g>`,
      nameAt: [292, 262, -4], numAt: [104, 222], move: 'translate(150 44) scale(.62)'
    },
    bici: {
      shell: 'M56 204C54 140 120 78 214 76C298 74 356 120 364 178C366 196 356 206 340 207L74 214C62 214 56 210 56 204Z',
      over: () => `
        <g fill="none" stroke="${DARK}" stroke-width="13" stroke-linecap="round">
          <path d="M112 128C136 110 166 100 196 98"/><path d="M220 96C250 96 276 104 300 118"/>
          <path d="M104 170C136 150 178 142 222 142"/><path d="M240 144C272 146 302 156 330 172"/></g>
        <path d="M66 182L24 170C18 169 16 178 22 181L64 200Z" fill="${DARK}"/>
        <path d="M56 204C56 210 62 214 74 214L340 207" fill="none" stroke="${DARK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M150 213L172 288M262 210L202 288" stroke="${DARK}" stroke-width="5" stroke-linecap="round"/>
        <rect x="174" y="282" width="28" height="12" rx="3" fill="${DARK}"/>`,
      nameAt: [300, 198, 4], numAt: [96, 196], move: 'translate(0 18)'
    }
  };
  SHAPES.altro = SHAPES.sci;

  // Shot glass (dal logo)
  const glass = (x, y, r, ink, fill) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-9 -12H9L6 12H-6Z" fill="none" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M-6.6 1H6.6L5.5 10H-5.5Z" fill="${fill}"/></g>`;

  // Grafiche. wrap:true = coprono tutto il guscio e non vengono spostate sui caschi moto/bici.
  const DESIGNS = {
    plain: { wrap: true, draw: () => '' },
    pista: { wrap: true, draw: c => {
      const d = 'M56 178C64 106 130 60 208 58C288 56 344 108 352 180';
      return `<path d="${d}" fill="none" stroke="${c.c1}" stroke-width="30"/>
        <path d="${d}" fill="none" stroke="${c.c2}" stroke-width="5"/>
        <g transform="translate(${c.type === 'moto' ? 290 : 262} ${c.type === 'bici' ? 166 : 136})"><circle r="30" fill="${c.c1}" stroke="${c.c2}" stroke-width="4"/>
        <text y="11" text-anchor="middle" font-size="30" font-weight="900" fill="${c.c2}">${esc(c.num || '54')}</text></g>`;
    }},
    podio: { draw: c => `
      <text x="96" y="148" transform="rotate(-9 200 140)" font-size="46" font-weight="900" font-stretch="125%" fill="${c.c1}">FERRO</text>
      <text x="262" y="98" transform="rotate(14 262 98)" font-size="11" font-weight="800" letter-spacing="1.5" fill="${c.c1}">OFFICINA 54</text>
      <g transform="translate(110 176)"><circle r="15" fill="${c.c2}"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="${c.shell}">${esc(c.num || '54')}</text></g>
      <text x="134" y="180" transform="rotate(-12 134 180)" font-size="12" font-weight="800" letter-spacing="5" fill="${c.c1}">ACCIAIO</text>
      <rect x="276" y="150" width="54" height="14" rx="2" fill="${c.c2}"/>
      <text x="303" y="160.5" text-anchor="middle" font-size="9" font-weight="800" fill="${c.shell}">QUOTA 2000</text>` },
    rifugio: { draw: c => `
      <path d="M50 170C120 160 250 160 360 176" fill="none" stroke="${c.c1}" stroke-width="11"/>
      <path d="M50 151C120 141 250 141 360 157" fill="none" stroke="${c.c2}" stroke-width="5"/>
      <g transform="translate(214 98)"><circle r="34" fill="${c.c1}"/><circle r="28" fill="none" stroke="${c.shell}" stroke-width="2"/>
      <path d="M-22 10L-8 -10L0 0L10 -16L24 10Z" fill="${c.shell}"/><path d="M10 -16L4 -7L10 -9L14 -5Z" fill="${c.c1}"/>
      <text y="23" text-anchor="middle" font-size="8.5" font-weight="900" letter-spacing="1" fill="${c.shell}">FE · 54</text></g>` },
    scacchi: { wrap: true, draw: c => {
      let sq = '';
      for (let i = 0; i < 30; i++) for (let r = 0; r < 2; r++) if ((i + r) % 2 === 0) sq += `<rect x="${28 + i * 12}" y="${156 + r * 12}" width="12" height="12" fill="${c.c1}"/>`;
      return `<g transform="rotate(-6 200 170)">${sq}<rect x="20" y="148" width="370" height="4" fill="${c.c2}"/><rect x="20" y="184" width="370" height="4" fill="${c.c2}"/></g>`;
    }},
    fiamma: { wrap: true, draw: c => `
      <path d="M40 240L40 176C70 170 92 186 112 168C108 186 126 192 146 160C150 182 170 190 196 150C200 176 224 184 252 140C252 168 276 180 316 150C306 178 330 196 370 176L370 300L40 300Z" fill="${c.c1}"/>
      <path d="M40 300L40 194C70 188 92 202 112 188C110 202 126 208 146 184C150 200 170 208 196 174C200 194 222 202 250 168C250 190 276 198 312 178C304 198 330 210 370 198L370 300Z" fill="${c.c2}"/>` },
    monogramma: { wrap: true, draw: (c, id) => `
      <defs><pattern id="m${id}" width="46" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
      <text x="4" y="20" font-size="16" font-weight="900" fill="${c.c1}" fill-opacity=".2">Fe</text>
      <text x="27" y="37" font-size="10" font-weight="800" fill="${c.c1}" fill-opacity=".2">54</text></pattern></defs>
      <rect width="400" height="330" fill="url(#m${id})"/>
      <path d="M50 172C120 161 250 161 360 178" fill="none" stroke="${c.c1}" stroke-width="20"/>
      <path d="M50 186C120 175 250 175 360 192" fill="none" stroke="${c.c2}" stroke-width="4"/>
      <text x="290" y="177" transform="rotate(4 290 177)" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="2" fill="${c.shell}">FERRO 54.0</text>` },
    saetta: { draw: c => `
      <path d="M140 62L258 62L218 108L290 108L170 196L198 132L120 132Z" fill="${c.c1}" stroke="${c.c2}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/>` },
    apres: { draw: c => `
      <text x="112" y="132" transform="rotate(-7 200 120)" font-size="44" font-weight="900" font-stretch="118%" fill="${c.c1}">APRÈS</text>
      ${[[118, 172, -8], [162, 166, -4], [206, 160, 0], [250, 158, 5], [294, 160, 9]].map(g => glass(g[0], g[1], g[2], c.c1, c.c2)).join('')}
      <text x="300" y="94" transform="rotate(12 300 94)" font-size="10" font-weight="800" letter-spacing="2" fill="${c.c2}">FE·54</text>` },
    custom: { draw: c => `
      <g fill="none" stroke="${c.c1}" stroke-width="3" stroke-dasharray="8 7">
        <path d="M108 92C150 70 260 66 318 104L322 168L112 172Z"/><rect x="72" y="150" width="34" height="44" rx="8"/><rect x="286" y="178" width="44" height="30" rx="8"/></g>
      <text x="215" y="150" text-anchor="middle" font-size="56" font-weight="900" fill="${c.c1}">?</text>` }
  };

  F54.helmet = function (o = {}) {
    const id = ++uid;
    const type = SHAPES[o.type] ? o.type : 'sci';
    const S = SHAPES[type];
    const D = DESIGNS[o.design] || DESIGNS.plain;
    const c = { type, shell: o.shell || '#F4F1EA', c1: o.c1 || '#E0561C', c2: o.c2 || '#151311', num: o.num, name: o.name };
    let art = D.draw(c, id);
    if (!D.wrap && S.move) art = `<g transform="${S.move}">${art}</g>`;
    const name = o.name ? `<text x="${S.nameAt[0]}" y="${S.nameAt[1]}" transform="rotate(${S.nameAt[2]} ${S.nameAt[0]} ${S.nameAt[1]})" text-anchor="middle" font-size="13" font-weight="800" letter-spacing="1" fill="${c.c1}">${esc(String(o.name).toUpperCase())}</text>` : '';
    const num = o.num && o.design !== 'pista' && o.design !== 'podio' ? `<text x="${S.numAt[0]}" y="${S.numAt[1]}" text-anchor="middle" font-size="20" font-weight="900" fill="${c.c2 === c.shell ? c.c1 : c.c2}">${esc(o.num)}</text>` : '';
    return `<svg viewBox="0 0 400 330" class="helmet ${o.cls || ''}" role="img" aria-label="${esc(o.label || 'Casco')}" font-family="Archivo, 'Arial Black', sans-serif">
      <defs>
        <clipPath id="c${id}"><path d="${S.shell}"/></clipPath>
        <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
      </defs>
      ${o.shadow === false ? '' : '<ellipse cx="205" cy="318" rx="140" ry="8" fill="#000" fill-opacity=".18"/>'}
      <path d="${S.shell}" fill="${c.shell}"/>
      <g clip-path="url(#c${id})">${art}${name}${num}
        <path d="${S.shell}" fill="url(#g${id})"/>
        <ellipse cx="150" cy="96" rx="74" ry="22" transform="rotate(-24 150 96)" fill="#fff" fill-opacity=".2"/>
      </g>
      <path d="${S.shell}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="1.5"/>
      ${S.over(id)}
    </svg>`;
  };
})();
