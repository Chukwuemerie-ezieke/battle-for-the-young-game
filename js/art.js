/* Battle for the Young: art system.
   Everything is drawn as inline SVG so the game stays tiny and works offline.
   Art.avatar(opts)  -> a character bust
   Art.cast(id,mood) -> a recurring cast member
   Art.bg(key)       -> an illustrated location
   Art.house(f)      -> the ending illustration */
const Art = (() => {
  const SKINS = ['#8d5524', '#a9683a', '#6b3f1d', '#4a2c17'];
  const HAIRS = ['lowcut', 'fade', 'afro', 'twists', 'braids', 'puff'];
  const HAIR_NAMES = { lowcut: 'Low cut', fade: 'Fade', afro: 'Afro', twists: 'Twists', braids: 'Braids', puff: 'Puff' };
  let uid = 0;

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = v => Math.max(0, Math.min(255, v + amt));
    const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function hairBack(style, col) {
    if (style === 'afro') return `<circle cx="60" cy="44" r="39" fill="${col}"/>`;
    if (style === 'puff') return `<circle cx="60" cy="15" r="17" fill="${col}"/><rect x="52" y="24" width="16" height="8" rx="3" fill="#d9a441"/>`;
    if (style === 'braids') return `<path d="M31 46 Q22 92 28 124 L41 124 Q36 88 41 50Z" fill="${col}"/><path d="M89 46 Q98 92 92 124 L79 124 Q84 88 79 50Z" fill="${col}"/>
      <circle cx="34" cy="122" r="3.4" fill="#d9a441"/><circle cx="86" cy="122" r="3.4" fill="#d9a441"/>`;
    return '';
  }
  function hairFront(style, col) {
    const cap = `<path d="M32 54 Q32 21 60 21 Q88 21 88 54 Q80 35 60 35 Q40 35 32 54Z" fill="${col}"/>`;
    if (style === 'fade') return `<path d="M33 52 L36 25 Q60 14 84 25 L87 52 Q79 35 60 35 Q41 35 33 52Z" fill="${col}"/>`;
    if (style === 'twists') {
      let b = '';
      for (let i = 0; i < 9; i++) { const a = Math.PI * (0.08 + i * 0.105); b += `<circle cx="${(60 - Math.cos(a) * 27).toFixed(1)}" cy="${(46 - Math.sin(a) * 25).toFixed(1)}" r="6.4" fill="${col}"/>`; }
      return cap + b;
    }
    if (style === 'wrap') return '';
    return cap;
  }
  function wrap(col) {
    return `<path d="M29 54 Q22 12 60 10 Q99 12 91 54 Q79 33 60 33 Q41 33 29 54Z" fill="${col}"/>
      <path d="M36 30 Q60 18 86 30" stroke="${shade(col, -40)}" stroke-width="2" fill="none"/>
      <ellipse cx="86" cy="18" rx="12" ry="8" fill="${shade(col, 18)}" transform="rotate(24 86 18)"/>`;
  }
  function cap(col) {
    return `<path d="M31 46 Q32 18 60 18 Q88 18 89 46Z" fill="${col}"/><path d="M27 45 L74 45 Q56 55 28 50Z" fill="${shade(col, -30)}"/>`;
  }

  function outfit(type, col, lady) {
    const base = c => `<path d="M8 140 Q8 104 40 97 L80 97 Q112 104 112 140Z" fill="${c}"/>`;
    if (type === 'uniform') {
      const shirt = base('#f3f1ea') + `<path d="M48 97 L60 110 L72 97 L78 100 L62 116 L58 116 L42 100Z" fill="#fff"/>`;
      if (lady) return shirt + `<path d="M26 140 L34 102 L44 99 L44 140Z" fill="${col}"/><path d="M94 140 L86 102 L76 99 L76 140Z" fill="${col}"/><rect x="44" y="124" width="32" height="16" fill="${col}"/>`;
      return shirt + `<path d="M57 111 L63 111 L66 136 L60 140 L54 136Z" fill="${col}"/>`;
    }
    if (type === 'nysc') {
      return base('#f6f4ee') + `<path d="M8 140 Q8 104 40 97 L47 97 L44 140Z" fill="#b99a5b"/><path d="M112 140 Q112 104 80 97 L73 97 L76 140Z" fill="#b99a5b"/>
        <path d="M50 97 Q60 108 70 97" fill="none" stroke="#cfcabd" stroke-width="2.5"/>`;
    }
    if (type === 'office') {
      return base(col) + `<path d="M46 97 L60 120 L74 97Z" fill="#f6f4ee"/><path d="M46 97 L60 120 L50 132 L38 100Z" fill="${shade(col, 22)}"/><path d="M74 97 L60 120 L70 132 L82 100Z" fill="${shade(col, 22)}"/>` +
        (lady ? '' : `<path d="M58 104 L62 104 L64 122 L60 126 L56 122Z" fill="#d9a441"/>`);
    }
    if (type === 'native') {
      let dots = '';
      [[22, 122], [38, 132], [84, 130], [98, 120], [60, 134]].forEach(p => { dots += `<circle cx="${p[0]}" cy="${p[1]}" r="4.2" fill="${shade(col, 46)}" opacity=".8"/>`; });
      return base(col) + dots + `<path d="M46 97 Q60 114 74 97" fill="none" stroke="#f0d28a" stroke-width="3.5"/><path d="M60 108 L60 126" stroke="#f0d28a" stroke-width="3"/>`;
    }
    /* casual hoodie */
    return base(col) + `<path d="M44 97 Q60 116 76 97 Q70 108 60 110 Q50 108 44 97Z" fill="${shade(col, -34)}"/>
      <path d="M54 110 L53 126 M66 110 L67 126" stroke="#f3f1ea" stroke-width="2" stroke-linecap="round"/>`;
  }

  function face(mood, skin) {
    const ink = '#1a120c';
    const brows = {
      smile: 'M43 47 Q49 44 55 47 M65 47 Q71 44 77 47',
      flat: 'M43 47 L55 47 M65 47 L77 47',
      worried: 'M43 49 Q49 44 55 45 M65 45 Q71 44 77 49',
      sad: 'M43 49 Q49 45 55 45 M65 45 Q71 45 77 49',
      sly: 'M43 45 L55 48 M65 46 Q71 42 77 45',
      warm: 'M43 47 Q49 43 55 47 M65 47 Q71 43 77 47'
    }[mood] || 'M43 47 L55 47 M65 47 L77 47';
    const mouth = {
      smile: 'M49 71 Q60 82 71 71',
      warm: 'M50 72 Q60 80 70 72',
      flat: 'M52 74 L68 74',
      worried: 'M52 76 Q60 71 68 76',
      sad: 'M50 77 Q60 69 70 77',
      sly: 'M51 74 Q63 79 71 69'
    }[mood] || 'M52 74 L68 74';
    const open = mood === 'smile' ? `<path d="M49 71 Q60 82 71 71Z" fill="#fff"/>` : '';
    const eyeY = mood === 'sad' ? 58 : 57;
    return `<ellipse cx="49" cy="${eyeY}" rx="5.2" ry="${mood === 'sly' ? 3 : 4.3}" fill="#fff"/><ellipse cx="71" cy="${eyeY}" rx="5.2" ry="${mood === 'sly' ? 3 : 4.3}" fill="#fff"/>
      <circle cx="${mood === 'sly' ? 51 : 49}" cy="${eyeY}" r="2.6" fill="${ink}"/><circle cx="${mood === 'sly' ? 73 : 71}" cy="${eyeY}" r="2.6" fill="${ink}"/>
      <path d="${brows}" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M58 60 Q56 67 60 68 Q64 67 62 60" fill="none" stroke="${shade(skin, -38)}" stroke-width="1.8" stroke-linecap="round"/>
      ${open}<path d="${mouth}" stroke="${shade(skin, -70)}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  }

  /* opts: skin, hair, hairCol, lady, fit, fitCol, mood, old, glasses, shades, wrapCol, cap, tear */
  function avatar(o) {
    const skin = o.skin || SKINS[0];
    const hairCol = o.old ? '#c9c7c2' : (o.hairCol || '#17110d');
    const id = 'av' + (++uid);
    let s = `<svg class="av" viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label || 'character'}">
      <defs><clipPath id="${id}"><rect x="0" y="0" width="120" height="140"/></clipPath></defs><g clip-path="url(#${id})">`;
    s += hairBack(o.hair, hairCol);
    s += outfit(o.fit || 'casual', o.fitCol || '#2f6f5e', !!o.lady);
    s += `<rect x="49" y="76" width="22" height="26" rx="9" fill="${shade(skin, -22)}"/>`;
    s += `<circle cx="32" cy="60" r="6.5" fill="${skin}"/><circle cx="88" cy="60" r="6.5" fill="${skin}"/>`;
    if (o.lady) s += `<circle cx="32" cy="68" r="2.3" fill="#f0d28a"/><circle cx="88" cy="68" r="2.3" fill="#f0d28a"/>`;
    s += `<ellipse cx="60" cy="56" rx="27.5" ry="31" fill="${skin}"/>`;
    s += hairFront(o.hair, hairCol);
    if (o.wrapCol) s += wrap(o.wrapCol);
    if (o.cap) s += cap('#b99a5b');
    if (o.crown) s += `<path d="M36 32 L42 12 L51 25 L60 7 L69 25 L78 12 L84 32Z" fill="#e0b13a" stroke="#9a7420" stroke-width="2"/><circle cx="60" cy="22" r="3" fill="#b5482f"/>`;
    s += face(o.mood || 'flat', skin);
    if (o.old) s += `<path d="M40 66 Q44 68 46 66 M74 66 Q76 68 80 66 M50 41 Q60 39 70 41" stroke="${shade(skin, -34)}" stroke-width="1.3" fill="none"/>`;
    if (o.beard) s += `<path d="M38 68 Q42 90 60 90 Q78 90 82 68 Q76 80 60 80 Q44 80 38 68Z" fill="${hairCol}" opacity=".92"/>`;
    if (o.glasses) s += `<rect x="40" y="50" width="17" height="13" rx="5" fill="rgba(255,255,255,.18)" stroke="#2a2118" stroke-width="2"/><rect x="63" y="50" width="17" height="13" rx="5" fill="rgba(255,255,255,.18)" stroke="#2a2118" stroke-width="2"/><path d="M57 55 L63 55" stroke="#2a2118" stroke-width="2"/>`;
    if (o.shades) s += `<rect x="39" y="50" width="19" height="12" rx="4" fill="#0c0c10"/><rect x="62" y="50" width="19" height="12" rx="4" fill="#0c0c10"/><path d="M58 54 L62 54" stroke="#0c0c10" stroke-width="2.5"/>`;
    if (o.tear) s += `<path d="M46 63 Q43 70 46 73 Q49 70 46 63Z" fill="#9fd4ff"/>`;
    return s + '</g></svg>';
  }

  const CAST = {
    bisi: { name: 'Aunty Bisi', role: 'Youth leader', skin: SKINS[1], lady: true, hair: 'wrap', wrapCol: '#b5482f', fit: 'native', fitCol: '#7a2e4d', glasses: true },
    kachi: { name: 'Kachi', role: 'Your closest friend', skin: SKINS[2], hair: 'fade', fit: 'casual', fitCol: '#8e2f3c' },
    dara: { name: 'Dara', role: 'The friend who checks on you', skin: SKINS[0], lady: true, hair: 'puff', fit: 'casual', fitCol: '#c98a1b' },
    jide: { name: 'Jide', role: 'The one with fast money', skin: SKINS[3], hair: 'lowcut', fit: 'office', fitCol: '#3b2a5c', shades: true },
    mum: { name: 'Mummy', role: 'Home', skin: SKINS[0], lady: true, hair: 'wrap', wrapCol: '#2f6f8f', fit: 'native', fitCol: '#1f5b4a' },
    oldman: { name: 'The elderly man', role: '1985', skin: SKINS[2], hair: 'lowcut', old: true, glasses: true, fit: 'native', fitCol: '#6b5a3a', tear: true },
    uncle: { name: 'Uncle Femi', role: 'Family', skin: SKINS[2], hair: 'lowcut', hairCol: '#8d8a85', beard: true, fit: 'native', fitCol: '#355e3b' },
    solomon: { name: 'Solomon', role: 'Ecclesiastes', skin: SKINS[1], hair: 'lowcut', beard: true, crown: true, fit: 'native', fitCol: '#5a2d82' },
    student: { name: 'A brilliant student', role: 'A true story', skin: SKINS[3], hair: 'fade', fit: 'casual', fitCol: '#5b6670' },
    cecilia: { name: 'Cecilia', role: 'Suppose…', skin: SKINS[1], lady: true, hair: 'braids', fit: 'native', fitCol: '#2f6f8f' },
    corper: { name: "The author's friend", role: 'NYSC, years ago', skin: SKINS[0], hair: 'lowcut', fit: 'nysc', cap: true },
    tobi: { name: 'Tobi', role: 'At the party', skin: SKINS[3], lady: true, hair: 'braids', fit: 'casual', fitCol: '#a8326a' },
    roommate: { name: 'Seun', role: 'Your roommate', skin: SKINS[2], hair: 'fade', fit: 'casual', fitCol: '#4a4a8a' }
  };
  function cast(id, mood) {
    const c = CAST[id]; if (!c) return '';
    const def = { bisi: 'warm', kachi: 'sly', dara: 'smile', jide: 'sly', mum: 'warm', oldman: 'sad', uncle: 'warm', solomon: 'flat', student: 'sad', cecilia: 'worried', corper: 'worried', tobi: 'sly', roommate: 'sly' }[id];
    return avatar(Object.assign({}, c, { mood: mood || def, label: c.name }));
  }

  /* ---------- locations (viewBox 360 x 220) ---------- */
  const B = {};
  const svg = (inner, extra) => `<svg class="bg ${extra || ''}" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  B.youth = () => {
    let chairs = '';
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { const x = 14 + i * 50 + r * 22, y = 168 + r * 22; chairs += `<rect x="${x}" y="${y}" width="30" height="26" rx="5" fill="${r ? '#1d6a8a' : '#17566f'}"/><rect x="${x + 3}" y="${y + 24}" width="4" height="20" fill="#0f3d4f"/><rect x="${x + 23}" y="${y + 24}" width="4" height="20" fill="#0f3d4f"/>`; }
    return svg(`<defs><linearGradient id="yw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2dcae"/><stop offset="1" stop-color="#d9b77d"/></linearGradient>
      <linearGradient id="ys" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset="1" stop-color="#ffe3a6"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#yw)"/><rect y="150" width="360" height="70" fill="#8a6b4a"/>
      <rect x="28" y="34" width="70" height="78" rx="4" fill="url(#ys)" stroke="#6e4d2c" stroke-width="5"/><path d="M63 34 V112 M28 73 H98" stroke="#6e4d2c" stroke-width="4"/>
      <rect x="262" y="34" width="70" height="78" rx="4" fill="url(#ys)" stroke="#6e4d2c" stroke-width="5"/><path d="M297 34 V112 M262 73 H332" stroke="#6e4d2c" stroke-width="4"/>
      <rect x="124" y="40" width="112" height="48" rx="6" fill="#0a352a"/><path d="M140 58 H220 M150 72 H210" stroke="#d9a441" stroke-width="5" stroke-linecap="round"/>
      <rect x="150" y="104" width="60" height="50" rx="4" fill="#6e4d2c"/><rect x="144" y="98" width="72" height="10" rx="3" fill="#8a623a"/>
      <g transform="translate(180 14)"><rect x="-2" y="-14" width="4" height="14" fill="#555"/><ellipse rx="44" ry="5" fill="#6b6b6b"/></g>${chairs}`);
  };

  B.hall85 = () => {
    let heads = '';
    for (let i = 0; i < 12; i++) heads += `<circle cx="${18 + i * 30}" cy="${196 - (i % 2) * 8}" r="14" fill="#3b2a18"/><rect x="${4 + i * 30}" y="${206 - (i % 2) * 8}" width="28" height="30" rx="10" fill="#3b2a18"/>`;
    return svg(`<defs><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8cf9c"/><stop offset="1" stop-color="#b98f55"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#hw)"/>
      <path d="M0 0 H360 V30 Q330 60 300 30 Q270 60 240 30 Q210 60 180 30 Q150 60 120 30 Q90 60 60 30 Q30 60 0 30Z" fill="#8c3b2e"/>
      <path d="M0 0 H26 V170 Q10 120 0 150Z M360 0 H334 V170 Q350 120 360 150Z" fill="#7a2f25"/>
      <rect x="0" y="150" width="360" height="70" fill="#7a5a36"/><rect x="60" y="140" width="240" height="14" fill="#5c4226"/>
      <rect x="156" y="96" width="48" height="56" rx="3" fill="#5c4226"/><rect x="150" y="90" width="60" height="9" rx="3" fill="#7a5a36"/>
      <circle cx="180" cy="66" r="13" fill="#4a3320"/><rect x="164" y="78" width="32" height="26" rx="9" fill="#f3ead6"/>
      <circle cx="96" cy="112" r="15" fill="#f6efe0" opacity=".85"/><circle cx="264" cy="112" r="15" fill="#f6efe0" opacity=".85"/>
      ${heads}
      <rect width="360" height="220" fill="#7a5320" opacity=".22"/><rect x="10" y="10" width="340" height="200" fill="none" stroke="#f6efe0" stroke-width="3" opacity=".5"/>
      <text x="340" y="204" text-anchor="end" font-family="Georgia,serif" font-size="15" fill="#f6efe0" opacity=".9">1985</text>`, 'sepia');
  };

  B.bedroom = () => svg(`<defs><linearGradient id="bn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a3a"/><stop offset="1" stop-color="#1b1535"/></linearGradient>
      <radialGradient id="bg1" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8fd3ff" stop-opacity=".75"/><stop offset="1" stop-color="#8fd3ff" stop-opacity="0"/></radialGradient></defs>
      <rect width="360" height="220" fill="url(#bn)"/><rect y="168" width="360" height="52" fill="#151027"/>
      <rect x="226" y="26" width="92" height="84" rx="4" fill="#0b1230" stroke="#2b2750" stroke-width="5"/><circle cx="292" cy="52" r="13" fill="#f4edc9"/><circle cx="298" cy="48" r="11" fill="#0b1230"/>
      <circle cx="246" cy="44" r="1.4" fill="#fff"/><circle cx="262" cy="74" r="1.2" fill="#fff"/><circle cx="300" cy="90" r="1.3" fill="#fff"/><path d="M272 26 V110" stroke="#2b2750" stroke-width="4"/>
      <rect x="10" y="132" width="200" height="50" rx="10" fill="#3a2f66"/><rect x="10" y="150" width="200" height="40" rx="8" fill="#4b3d86"/><rect x="18" y="120" width="56" height="26" rx="10" fill="#d8d2f0"/>
      <rect x="0" y="104" width="14" height="90" rx="4" fill="#2b2248"/>
      <rect x="40" y="36" width="60" height="44" rx="4" fill="#231c44"/><path d="M52 66 L64 50 L74 62 L82 54 L92 66Z" fill="#3a2f66"/>
      <circle cx="150" cy="140" r="56" fill="url(#bg1)"/><rect x="140" y="126" width="20" height="34" rx="4" fill="#dff3ff"/><rect x="143" y="130" width="14" height="24" rx="2" fill="#8fd3ff"/>
      <rect x="240" y="150" width="78" height="44" rx="3" fill="#2b2248"/><rect x="250" y="136" width="26" height="16" rx="2" fill="#6b5fb0"/><rect x="280" y="140" width="30" height="12" rx="2" fill="#51478d"/>`);

  B.school = () => {
    let desks = '';
    for (let i = 0; i < 4; i++) desks += `<rect x="${10 + i * 90}" y="166" width="70" height="12" rx="3" fill="#a9763f"/><rect x="${16 + i * 90}" y="178" width="6" height="42" fill="#7a5229"/><rect x="${68 + i * 90}" y="178" width="6" height="42" fill="#7a5229"/>`;
    return svg(`<rect width="360" height="220" fill="#e9dfc6"/><rect y="156" width="360" height="64" fill="#b9a07a"/>
      <rect x="70" y="30" width="220" height="92" rx="4" fill="#1f4a3a" stroke="#7a5229" stroke-width="7"/>
      <path d="M92 58 H190 M92 76 H230 M92 94 H160" stroke="#e8f3ec" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <text x="268" y="56" text-anchor="end" font-family="Georgia,serif" font-size="13" fill="#f4d98a">WAEC</text>
      <rect x="6" y="40" width="46" height="70" rx="3" fill="#9fd8f0" stroke="#7a5229" stroke-width="4"/><path d="M29 40 V110" stroke="#7a5229" stroke-width="3"/>
      <rect x="308" y="40" width="46" height="70" rx="3" fill="#9fd8f0" stroke="#7a5229" stroke-width="4"/><path d="M331 40 V110" stroke="#7a5229" stroke-width="3"/>
      <rect x="150" y="126" width="60" height="8" rx="2" fill="#7a5229"/>${desks}
      <rect x="24" y="154" width="34" height="12" rx="2" fill="#f6f4ee"/><rect x="204" y="154" width="34" height="12" rx="2" fill="#f6f4ee"/>`);
  };

  B.office = () => {
    let bld = '';
    [[196, 70, 22, 70], [222, 50, 26, 90], [252, 84, 20, 56], [276, 60, 28, 80], [308, 78, 22, 62]].forEach(b => { bld += `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="#35506b"/>`; for (let y = b[1] + 6; y < b[1] + b[3] - 6; y += 12) bld += `<rect x="${b[0] + 4}" y="${y}" width="${b[2] - 8}" height="4" fill="#f6dc8e" opacity=".75"/>`; });
    return svg(`<defs><linearGradient id="os" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5a66b"/><stop offset="1" stop-color="#fde3b0"/></linearGradient></defs>
      <rect width="360" height="220" fill="#d7dde2"/><rect y="160" width="360" height="60" fill="#8b98a3"/>
      <rect x="186" y="26" width="156" height="118" rx="3" fill="url(#os)" stroke="#5b6670" stroke-width="6"/>${bld}<path d="M264 26 V144 M186 86 H342" stroke="#5b6670" stroke-width="4"/>
      <circle cx="60" cy="50" r="20" fill="#fff" stroke="#5b6670" stroke-width="4"/><path d="M60 50 V38 M60 50 L70 54" stroke="#333" stroke-width="3" stroke-linecap="round"/>
      <rect x="20" y="84" width="120" height="44" rx="4" fill="#fff" stroke="#b7c0c7" stroke-width="2"/><path d="M32 116 L52 104 L72 110 L96 94 L128 98" stroke="#2f8f6b" stroke-width="3" fill="none"/>
      <rect x="0" y="162" width="360" height="14" fill="#6d4c2f"/><rect x="60" y="120" width="92" height="44" rx="4" fill="#1b2430"/><rect x="66" y="126" width="80" height="30" rx="2" fill="#7fc4e8"/><rect x="98" y="162" width="16" height="6" fill="#1b2430"/>
      <rect x="170" y="150" width="50" height="12" rx="2" fill="#f6f4ee"/><rect x="238" y="146" width="12" height="16" rx="2" fill="#b5482f"/><rect x="290" y="150" width="46" height="12" rx="2" fill="#e8dfc8"/>`);
  };

  B.street = () => svg(`<defs><linearGradient id="ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2f6b"/><stop offset=".55" stop-color="#d9644a"/><stop offset="1" stop-color="#f8c471"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#ss)"/><circle cx="270" cy="124" r="26" fill="#ffe2a0" opacity=".9"/>
      <rect x="0" y="70" width="70" height="100" fill="#3b2b45"/><rect x="10" y="84" width="14" height="16" fill="#f8c471"/><rect x="40" y="84" width="14" height="16" fill="#f8c471" opacity=".5"/><rect x="10" y="112" width="14" height="16" fill="#f8c471" opacity=".5"/><rect x="40" y="112" width="14" height="16" fill="#f8c471"/>
      <rect x="76" y="96" width="60" height="74" fill="#4a3450"/><path d="M72 96 L106 76 L140 96Z" fill="#7a3b33"/><rect x="98" y="128" width="18" height="42" fill="#2a1e2e"/>
      <rect x="300" y="86" width="60" height="84" fill="#3b2b45"/><rect x="310" y="98" width="12" height="14" fill="#f8c471"/><rect x="334" y="98" width="12" height="14" fill="#f8c471" opacity=".5"/>
      <rect x="166" y="118" width="74" height="52" fill="#1f6a5a"/><path d="M160 118 H246 L238 104 H168Z" fill="#d9a441"/><rect x="176" y="130" width="54" height="22" fill="#0f3f35"/>
      <rect x="149" y="60" width="5" height="110" fill="#2a1e2e"/><path d="M151 62 Q129 56 119 70 M151 62 Q173 52 187 66 M151 62 Q147 40 133 36 M151 62 Q159 42 175 40" stroke="#20402e" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect y="168" width="360" height="52" fill="#2a2433"/><path d="M0 194 H360" stroke="#f8c471" stroke-width="3" stroke-dasharray="22 18" opacity=".6"/>`);

  B.church = () => {
    let pews = '';
    for (let i = 0; i < 3; i++) pews += `<rect x="${-10 + i * 4}" y="${164 + i * 18}" width="150" height="14" rx="3" fill="#6b4526"/><rect x="${220 - i * 4}" y="${164 + i * 18}" width="150" height="14" rx="3" fill="#6b4526"/>`;
    return svg(`<defs><linearGradient id="cw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ecd2"/><stop offset="1" stop-color="#d7c39a"/></linearGradient>
      <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd879"/><stop offset=".5" stop-color="#f08a5d"/><stop offset="1" stop-color="#5aa9e6"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#cw)"/><rect y="156" width="360" height="64" fill="#a98a5f"/>
      <path d="M150 140 V70 Q150 30 180 22 Q210 30 210 70 V140Z" fill="url(#cg)" stroke="#6b4526" stroke-width="6"/><path d="M180 44 V126 M160 72 H200" stroke="#fff9ec" stroke-width="7" stroke-linecap="round"/>
      <path d="M150 140 L60 220 H300 L210 140Z" fill="#fff3c4" opacity=".28"/>
      <path d="M46 150 V78 Q46 54 62 50 Q78 54 78 78 V150Z" fill="#9fd8f0" stroke="#6b4526" stroke-width="5"/><path d="M282 150 V78 Q282 54 298 50 Q314 54 314 78 V150Z" fill="#9fd8f0" stroke="#6b4526" stroke-width="5"/>
      <rect x="140" y="142" width="80" height="18" rx="3" fill="#6b4526"/><rect x="170" y="204" width="20" height="16" fill="#8c3b2e"/><path d="M164 160 H196 V220 H164Z" fill="#8c3b2e" opacity=".8"/>${pews}`);
  };

  B.battle = () => {
    let neon = '', gold = '';
    [[8, 96, 16, 84, '#b04bff'], [28, 70, 20, 110, '#3fd0ff'], [52, 104, 16, 76, '#ff4fa0'], [72, 84, 22, 96, '#7a5cff'], [98, 112, 16, 68, '#3fd0ff'], [118, 92, 18, 88, '#b04bff']].forEach(b => { neon += `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="#150f2b"/><rect x="${b[0] + 3}" y="${b[1] + 8}" width="${b[2] - 6}" height="4" fill="${b[4]}"/><rect x="${b[0] + 3}" y="${b[1] + 26}" width="${b[2] - 6}" height="4" fill="${b[4]}" opacity=".6"/>`; });
    [[236, 126, 22, 30], [262, 112, 18, 44], [284, 122, 24, 34], [312, 104, 20, 52], [336, 124, 20, 32]].forEach(b => { gold += `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="#b8792a"/><path d="M${b[0] - 3} ${b[1]} L${b[0] + b[2] / 2} ${b[1] - 12} L${b[0] + b[2] + 3} ${b[1]}Z" fill="#8c3b2e"/>`; });
    return svg(`<defs><linearGradient id="bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d0a24"/><stop offset=".46" stop-color="#2a1f55"/><stop offset=".56" stop-color="#e9a94a"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient>
      <radialGradient id="br" cx=".86" cy=".3" r=".5"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient></defs>
      <rect width="360" height="220" fill="url(#bl)"/><rect width="360" height="220" fill="url(#br)"/>
      <path d="M0 40 Q60 10 120 44 Q150 60 176 40 L176 0 H0Z" fill="#07051a" opacity=".8"/>${neon}
      <path d="M200 180 Q260 120 360 136 V220 H200Z" fill="#5f8a3a"/>${gold}<circle cx="322" cy="92" r="9" fill="#fff6cf"/><path d="M322 70 V84" stroke="#fff6cf" stroke-width="3"/>
      <path d="M0 180 H360 V220 H0Z" fill="#221a1a"/><path d="M0 180 Q90 168 180 182 Q270 196 360 178 V220 H0Z" fill="#3a2a22"/>
      <g transform="rotate(-24 180 120)"><path d="M96 120 H248" stroke="#fff9ec" stroke-width="5" stroke-linecap="round"/><path d="M248 120 L230 109 L234 120 L230 131Z" fill="#d9a441"/><path d="M96 120 L84 110 M96 120 L84 130 M106 120 L94 110 M106 120 L94 130" stroke="#d9a441" stroke-width="3" stroke-linecap="round"/></g>`);
  };

  B.mirror = () => svg(`<defs><linearGradient id="mw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d9c4"/><stop offset="1" stop-color="#d8b093"/></linearGradient>
      <linearGradient id="mm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dff3ff"/><stop offset="1" stop-color="#9cc9df"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#mw)"/><rect y="170" width="360" height="50" fill="#8a5d44"/>
      <rect x="136" y="22" width="88" height="150" rx="40" fill="url(#mm)" stroke="#d9a441" stroke-width="7"/><path d="M152 60 L176 36 M150 92 L196 46" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>
      <rect x="18" y="40" width="84" height="134" rx="4" fill="#7a4b33"/><path d="M60 40 V174" stroke="#5c3624" stroke-width="3"/><circle cx="54" cy="108" r="3" fill="#d9a441"/><circle cx="66" cy="108" r="3" fill="#d9a441"/>
      <path d="M262 46 H330" stroke="#5c3624" stroke-width="4" stroke-linecap="round"/><path d="M296 46 L296 54 M276 62 L296 54 L316 62" stroke="#5c3624" stroke-width="3" fill="none"/>
      <path d="M276 62 L316 62 L324 132 L268 132Z" fill="#c2274f"/><path d="M286 62 Q296 74 306 62" fill="#f1d9c4"/><path d="M270 118 L322 118" stroke="#f0d28a" stroke-width="3"/>
      <rect x="250" y="150" width="90" height="24" rx="4" fill="#5c3624"/><rect x="262" y="140" width="18" height="12" rx="2" fill="#f6f4ee"/><circle cx="310" cy="146" r="6" fill="#d9a441"/>`);

  B.future = () => svg(`<defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17406b"/><stop offset=".6" stop-color="#f0a657"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient>
      <radialGradient id="fr" cx=".5" cy=".72" r=".5"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient></defs>
      <rect width="360" height="220" fill="url(#fs)"/><rect width="360" height="220" fill="url(#fr)"/><circle cx="180" cy="150" r="30" fill="#fff6cf"/>
      <path d="M0 160 Q90 120 180 156 Q270 190 360 150 V220 H0Z" fill="#3f6b3a"/><path d="M0 186 Q120 160 220 188 Q300 206 360 184 V220 H0Z" fill="#2c5230"/>
      <path d="M170 220 Q176 180 180 156 Q186 182 196 220Z" fill="#e6c98a"/>
      <path d="M40 70 q8 -8 16 0 q8 -8 16 0 M290 50 q7 -7 14 0 q7 -7 14 0 M240 84 q6 -6 12 0 q6 -6 12 0" stroke="#17233a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <rect x="56" y="118" width="6" height="52" fill="#3a2a1a"/><circle cx="59" cy="108" r="22" fill="#2f5d34"/><circle cx="44" cy="120" r="14" fill="#2f5d34"/><circle cx="74" cy="118" r="15" fill="#356b3b"/>`);

  B.palace = () => {
    let pil = '';
    [14, 74, 262, 322].forEach(x => { pil += `<rect x="${x}" y="30" width="24" height="140" fill="#ecd9ae"/><rect x="${x - 5}" y="24" width="34" height="10" rx="2" fill="#d9bf86"/><rect x="${x - 5}" y="166" width="34" height="8" fill="#d9bf86"/><path d="M${x + 7} 36 V166 M${x + 17} 36 V166" stroke="#d3bd8c" stroke-width="2"/>`; });
    return svg(`<defs><linearGradient id="pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cf86"/><stop offset="1" stop-color="#b77a3a"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#pw)"/><path d="M0 0 H360 V22 Q300 46 240 22 Q180 46 120 22 Q60 46 0 22Z" fill="#5a2d82"/>
      <rect y="172" width="360" height="48" fill="#7a4a24"/><path d="M0 190 H360 M0 206 H360 M60 172 L40 220 M140 172 L130 220 M220 172 L230 220 M300 172 L320 220" stroke="#5c361a" stroke-width="2"/>
      ${pil}<rect x="146" y="64" width="68" height="96" rx="10" fill="#c98a1b"/><rect x="154" y="74" width="52" height="60" rx="8" fill="#8c3b2e"/><rect x="138" y="134" width="84" height="16" rx="4" fill="#e0b13a"/><rect x="130" y="160" width="100" height="12" fill="#a36b2b"/>
      <rect x="104" y="146" width="40" height="6" rx="2" fill="#6b4526"/><path d="M112 146 L110 134 H120 L118 146Z M128 146 L126 134 H136 L134 146Z" fill="#e0b13a"/><circle cx="242" cy="140" r="7" fill="#7a2e4d"/><circle cx="252" cy="142" r="7" fill="#9a3b2f"/><circle cx="247" cy="134" r="6" fill="#57c98a"/>
      <circle cx="50" cy="60" r="18" fill="#fff3c4" opacity=".35"/><circle cx="310" cy="60" r="18" fill="#fff3c4" opacity=".35"/>`);
  };

  B.party = () => {
    let lights = '', bottles = '';
    for (let i = 0; i < 14; i++) { const x = 8 + i * 26, y = 18 + Math.sin(i * 0.9) * 8 + 8; lights += `<circle cx="${x}" cy="${y}" r="4" fill="${['#ffd35a', '#ff6fa8', '#7fe0ff', '#9aff8a'][i % 4]}"/>`; }
    for (let i = 0; i < 9; i++) bottles += `<rect x="${36 + i * 30}" y="92" width="9" height="24" rx="3" fill="${i % 3 ? '#6b3a12' : '#2f6b2a'}"/><rect x="${38 + i * 30}" y="86" width="5" height="8" fill="${i % 3 ? '#6b3a12' : '#2f6b2a'}"/>`;
    return svg(`<defs><linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0f2e"/><stop offset="1" stop-color="#3a1640"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#pn)"/><path d="M0 26 Q90 44 180 26 Q270 8 360 30" stroke="#2b2240" stroke-width="2" fill="none"/>${lights}
      <rect x="24" y="116" width="290" height="10" fill="#5c3a1e"/><rect x="24" y="80" width="290" height="6" fill="#3b2416"/>${bottles}
      <rect x="24" y="126" width="290" height="40" fill="#3b2416"/><rect x="318" y="86" width="34" height="80" rx="4" fill="#111"/><circle cx="335" cy="108" r="10" fill="#333"/><circle cx="335" cy="140" r="13" fill="#333"/>
      <rect y="166" width="360" height="54" fill="#22142a"/><ellipse cx="96" cy="186" rx="44" ry="10" fill="#5c3a1e"/><rect x="92" y="186" width="8" height="30" fill="#3b2416"/>
      <rect x="80" y="168" width="7" height="16" rx="2" fill="#6b3a12"/><rect x="100" y="170" width="10" height="12" rx="2" fill="#f6efe0" opacity=".8"/>
      <circle cx="180" cy="40" r="70" fill="#ff6fa8" opacity=".08"/><circle cx="300" cy="60" r="60" fill="#7fe0ff" opacity=".07"/>`);
  };

  B.hostel = () => svg(`<defs><linearGradient id="hw2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4dccd"/><stop offset="1" stop-color="#aab6a3"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#hw2)"/><rect y="172" width="360" height="48" fill="#8a7a62"/>
      <rect x="10" y="60" width="8" height="140" fill="#5b6670"/><rect x="120" y="60" width="8" height="140" fill="#5b6670"/>
      <rect x="18" y="92" width="102" height="14" fill="#5b6670"/><rect x="20" y="80" width="98" height="14" rx="4" fill="#2f6f8f"/><rect x="18" y="160" width="102" height="14" fill="#5b6670"/><rect x="20" y="148" width="98" height="14" rx="4" fill="#8c3b2e"/>
      <rect x="196" y="30" width="72" height="62" fill="#9fd8f0" stroke="#5b6670" stroke-width="4"/><path d="M214 30 V92 M232 30 V92 M250 30 V92" stroke="#3a4046" stroke-width="3"/>
      <rect x="150" y="40" width="34" height="44" fill="#d9a441" opacity=".85"/><rect x="286" y="36" width="40" height="30" fill="#b5482f" opacity=".7"/>
      <rect x="196" y="132" width="150" height="10" fill="#7a5229"/><rect x="204" y="142" width="6" height="34" fill="#5c3a1e"/><rect x="332" y="142" width="6" height="34" fill="#5c3a1e"/>
      <rect x="212" y="118" width="40" height="14" fill="#f6f4ee"/><rect x="216" y="108" width="34" height="10" fill="#2f6f8f"/><rect x="300" y="100" width="30" height="32" rx="4" fill="#1b1b1b"/><circle cx="315" cy="118" r="9" fill="#444"/>
      <path d="M334 106 Q342 116 334 126 M340 100 Q352 116 340 132" stroke="#e0654f" stroke-width="2.5" fill="none" stroke-linecap="round"/>`);

  B.family = () => {
    let chairs = '';
    [[30, '#c0392b'], [70, '#f6f4ee'], [250, '#c0392b'], [290, '#f6f4ee'], [330, '#c0392b']].forEach(([x, c]) => { chairs += `<rect x="${x}" y="150" width="28" height="12" rx="3" fill="${c}"/><rect x="${x + 2}" y="128" width="24" height="24" rx="5" fill="${c}"/><rect x="${x + 3}" y="162" width="4" height="20" fill="${c}"/><rect x="${x + 21}" y="162" width="4" height="20" fill="${c}"/>`; });
    let stripes = ''; for (let i = 0; i < 12; i++) stripes += `<path d="M${i * 30} 34 L${i * 30 + 30} 34 L${i * 30 + 26} 52 L${i * 30 + 4} 52Z" fill="${i % 2 ? '#f6f4ee' : '#c0392b'}"/>`;
    return svg(`<defs><linearGradient id="fy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f0"/><stop offset="1" stop-color="#e9f3e2"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#fy)"/><rect x="40" y="60" width="280" height="110" fill="#e9d9b4"/><rect x="70" y="84" width="40" height="34" fill="#5b6670"/><rect x="250" y="84" width="40" height="34" fill="#5b6670"/><rect x="162" y="96" width="36" height="74" fill="#7a4b33"/>
      <rect x="0" y="30" width="360" height="6" fill="#8a8a8a"/>${stripes}<rect y="170" width="360" height="50" fill="#b9a07a"/>
      ${chairs}<rect x="126" y="150" width="70" height="26" rx="4" fill="#2f6f8f"/><rect x="126" y="146" width="70" height="8" rx="3" fill="#f6f4ee"/>
      <rect x="204" y="154" width="34" height="6" fill="#7a5229"/><rect x="208" y="140" width="7" height="14" rx="2" fill="#6b3a12"/><rect x="220" y="142" width="7" height="12" rx="2" fill="#c0392b"/>`);
  };

  B.site = () => {
    let blocks = '';
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) blocks += `<rect x="${44 + i * 30 + (r % 2) * 15}" y="${150 - r * 16}" width="28" height="14" fill="${r === 2 && i > 5 ? 'none' : '#c9c3b3'}" stroke="#8a8274" stroke-width="1.5"/>`;
    return svg(`<defs><linearGradient id="sy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4f7a"/><stop offset=".7" stop-color="#f2a65a"/><stop offset="1" stop-color="#ffe0a3"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#sy)"/><circle cx="300" cy="70" r="22" fill="#fff0c2"/>
      <rect y="164" width="360" height="56" fill="#7a5a36"/><rect x="36" y="164" width="290" height="16" fill="#5b5b5b"/>${blocks}
      <path d="M40 40 V164 M110 40 V164 M40 70 H110 M40 104 H110 M40 40 L110 104 M110 70 L40 140" stroke="#3a2a1a" stroke-width="3"/>
      <path d="M250 164 L258 120 L280 120 L288 164Z" fill="#c9a36b"/><path d="M200 196 L240 186 L246 196Z" fill="#d9a441"/><rect x="300" y="186" width="44" height="12" fill="#8a8274"/>`);
  };

  B.door = () => svg(`<defs><linearGradient id="dn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140d08"/><stop offset="1" stop-color="#2a1c12"/></linearGradient>
      <linearGradient id="dl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#dn)"/><rect y="176" width="360" height="44" fill="#1d130c"/>
      <rect x="134" y="28" width="92" height="150" fill="#fff2c4"/><rect x="138" y="32" width="84" height="146" fill="#6b4526"/>
      <rect x="148" y="44" width="64" height="50" rx="3" fill="none" stroke="#4f3219" stroke-width="4"/><rect x="148" y="106" width="64" height="58" rx="3" fill="none" stroke="#4f3219" stroke-width="4"/><circle cx="210" cy="110" r="4" fill="#d9a441"/>
      <path d="M136 178 L224 178 L300 220 L60 220Z" fill="url(#dl)"/>
      <path d="M236 52 q8 6 0 12 M244 46 q12 12 0 24" stroke="#d9a441" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="2" fill="#fff2c4" opacity=".5"/><circle cx="300" cy="40" r="2" fill="#fff2c4" opacity=".5"/>`);

  function bg(key) { return (B[key] || B.youth)(); }

  /* ending picture: a house on the foundation the player laid */
  function house(f) {
    const tilt = f >= 72 ? 0 : f >= 42 ? -2 : -7;
    const wall = f >= 72 ? '#f3e2b8' : f >= 42 ? '#e3cfa6' : '#bfae8c';
    const cracks = f >= 72 ? '' : `<path d="M150 150 L158 132 L152 120 L160 104" stroke="#5c4226" stroke-width="2.5" fill="none"/>` + (f < 42 ? `<path d="M214 152 L206 136 L214 122 L206 110 M178 96 L186 84" stroke="#5c4226" stroke-width="2.5" fill="none"/>` : '');
    return svg(`<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f >= 42 ? '#17406b' : '#1a1730'}"/><stop offset="1" stop-color="${f >= 72 ? '#ffe9a8' : f >= 42 ? '#f0a657' : '#5b4a63'}"/></linearGradient></defs>
      <rect width="360" height="220" fill="url(#hs)"/>${f >= 72 ? '<circle cx="290" cy="60" r="26" fill="#fff6cf"/>' : ''}
      <path d="M0 176 Q180 156 360 176 V220 H0Z" fill="#2c5230"/>
      <rect x="110" y="160" width="140" height="18" fill="${f >= 72 ? '#57c98a' : f >= 42 ? '#b98f55' : '#8f3a2b'}"/>
      <g transform="rotate(${tilt} 180 160)"><rect x="124" y="90" width="112" height="72" fill="${wall}"/><path d="M112 92 L180 44 L248 92Z" fill="#8c3b2e"/>
      <rect x="168" y="122" width="24" height="40" fill="#6b4526"/><rect x="136" y="104" width="22" height="20" fill="#9fd8f0"/><rect x="202" y="104" width="22" height="20" fill="#9fd8f0"/>${cracks}</g>`);
  }

  return { SKINS, HAIRS, HAIR_NAMES, CAST, avatar, cast, bg, house };
})();
