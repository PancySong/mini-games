/* 平面插畫賣場：橫向捲動，沒有鏡頭移動。Mart(G) 回傳 find / goZone / goCounter / goDoor / customer / clear */
window.Mart = function (G) {
  const { P, K, ZN, art } = G,
    el = G.host,
    LN = '#33405a';
  const PC = ['#c98f8c', '#8a9bb8', '#8fae90', '#d3ad5c', '#7fa6b5', '#c49a72'];
  const put = (s, x, y, w, h, r = 0) =>
    `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})">${s.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `)}</g>`;
  const rs = (n) => {
    const v = Math.sin(n * 127.1 + 31.7) * 43758.5;
    return v - Math.floor(v);
  };
  const star = (x, y, r, f) =>
    `<path d="M${[...Array(10)]
      .map((_, i) => {
        const a = i * 0.6283 - 1.5708,
          q = i % 2 ? r * 0.5 : r;
        return (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1);
      })
      .join('L')}z" fill="${f}"/>`;
  const v = (p, i) => art(p, p.c[i % p.c.length]);
  const sq = (s) => s.replace(/viewBox="0 66 64 84"/, 'viewBox="0 86 64 64"');
  /* 陳列方式，畫布 120x130，底線就是層板 */
  const D = {
    /* 大筆筒：前後兩排插滿 */
    cup(p, i) {
      const c = PC[i % 6],
        pen = !p.t,
        rot = { scissors: 180, ruler: -45, cutter: -45, wrap: -28 }[p.tag] || 0,
        n = pen ? 9 : p.tag == 'wrap' ? 5 : 6;
      let s = '';
      for (const row of [0, 1]) {
        const m = row ? Math.floor(n / 2) : Math.ceil(n / 2);
        for (let k = 0; k < m; k++) {
          const t = m > 1 ? (k / (m - 1)) * 2 - 1 : 0,
            a = t * (pen ? (row ? 13 : 17) : row ? 6 : 9),
            x = 60 + t * (pen ? (row ? 24 : 30) : row ? 13 : 19),
            q = k * 2 + row;
          s += pen
            ? put(v(p, q), x - 11, row ? 12 : 2, 22, 103, a)
            : `<g transform="rotate(${a} 60 120)">${put(v(p, q), x - 24, row ? 18 : 7, 48, p.tag == 'wrap' ? 74 : 64, rot)}</g>`;
        }
      }
      return (
        s +
        `<path d="M20 62Q60 72 100 62L95 124Q60 133 25 124z" fill="${c}"/><path d="M80 66Q92 65 100 62L95 124Q86 127 78 128z" fill="#0001" stroke="none"/><path d="M28 72l3 44" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M20 62Q60 72 100 62" fill="none" stroke-width="3.500"/>${i % 3 ? (i % 3 == 1 ? star(60, 97, 15, '#fff') : '<path d="M60 112Q40 98 46 87Q54 80 60 91Q66 80 74 87Q80 98 60 112z" fill="#fff"/>') : '<g fill="#fff"><circle cx="46" cy="88" r="5"/><circle cx="74" cy="88" r="5"/><circle cx="60" cy="101" r="5"/><circle cx="44" cy="112" r="5"/><circle cx="76" cy="112" r="5"/></g>'}`
      );
    },
    /* 開口盒：小東西堆成一座山 */
    bin(p, i) {
      const c = PC[(i + 2) % 6];
      let s = `<path d="M8 74L18 60H102L112 74z" fill="#fff"/>`;
      [
        [30, 16, 40],
        [62, 14, 38],
        [12, 34, 42],
        [45, 32, 44],
        [78, 34, 40],
        [26, 50, 42],
        [60, 50, 42],
      ].forEach(([x, y, w], k) => {
        s += put(sq(v(p, k)), x - 3, y, w, w, (rs(i * 9 + k) - 0.5) * 50);
      });
      return (
        s +
        `<path d="M6 76H114L108 128H12z" fill="${c}"/><path d="M88 76H114L108 128H86z" fill="#0001" stroke="none"/><path d="M6 76H114L113 84H7z" fill="#fff8" stroke="none"/><rect x="36" y="90" width="48" height="27" rx="6" fill="#fff"/>${star(48, 103.5, 7, '#d3a63c')}<path d="M60 100h16M60 108h11" stroke-width="2.600" stroke-linecap="round"/>`
      );
    },
    /* 立著排的本子 */
    books(p) {
      let s = '<path d="M6 128V88h8v40z" fill="#f3c08a"/>';
      for (let k = 4; k >= 0; k--) s += put(v(p, k), 12 + k * 10 + (4 - k) * 0, 26 - (k % 2) * 3, 76, 102);
      return s + '<path d="M106 128V88h8v40z" fill="#f3c08a"/>';
    },
    /* 掛鉤 */
    hang(p) {
      let s =
        '<path d="M4 12H116" stroke="#c98d5a" stroke-width="7" stroke-linecap="round"/><path d="M4 9H116" stroke="#fff8" stroke-width="2"/>';
      const card = (x, y, k) =>
        `<path d="M${x + 18} 12v${y - 8}" stroke-width="2.500"/><rect x="${x}" y="${y}" width="37" height="${50}" rx="5" fill="#fff"/><path d="M${x} ${y + 5}q0-5 5-5h27q5 0 5 5v6h-37z" fill="${PC[(k * 2) % 6]}"/><circle cx="${x + 18.5}" cy="${y + 5.5}" r="2" fill="${LN}" stroke="none"/>${put(sq(v(p, k)), x + 2.5, y + 14, 32, 33)}`;
      for (const y of [70, 20]) for (let k = 0; k < 3; k++) s += card(2 + k * 39.5, y, k + (y > 50 ? 1 : 0));
      return s;
    },
    /* 木架上的膠帶捲 */
    peg(p) {
      let s = '<path d="M4 128V8q0-4 4-4h104q4 0 4 4v120z" fill="#ffe7c7"/>';
      for (const y of [62, 122]) s += `<path d="M10 ${y}H110" stroke="#c98d5a" stroke-width="6" stroke-linecap="round"/>`;
      for (const [r, y] of [
        [0, 12],
        [1, 72],
      ])
        for (let k = 0; k < 4; k++) s += put(sq(v(p, k + r)), 6 + k * 21, y, 47, 47);
      return s;
    },
    /* 木盤印章 */
    tray(p, i) {
      let s = `<path d="M4 104L14 88H106L116 104z" fill="#e2a86c"/>`;
      for (let k = 0; k < 3; k++) s += put(v(p, k), 6 + k * 35, 8, 38, 100);
      return (
        s + `<path d="M4 104H116V128H4z" fill="#f3c08a"/><path d="M12 116h96" stroke="#c98d5a" stroke-width="2" stroke-dasharray="14 7"/>`
      );
    },
    /* 展示台 */
    stand(p, i) {
      const n = Math.min(2, p.c.length);
      let s = '';
      if (n > 1) s += put(sq(v(p, 1)), 52, 18, 66, 66) + `<path d="M58 84h56v44H58z" fill="${PC[(i + 1) % 6]}"/>`;
      return (
        s +
        (n > 1 ? put(sq(v(p, 0)), 4, 40, 70, 70) : put(sq(v(p, 0)), 18, 20, 84, 84)) +
        `<path d="M${n > 1 ? 4 : 10} 109h${n > 1 ? 74 : 100}q4 0 4 4v15H${n > 1 ? 0 : 6}v-15q0-4 4-4z" fill="${PC[i % 6]}"/>${star(n > 1 ? 40 : 60, 119, 5, '#fff')}`
      );
    },
  };
  const CUP = 'brush scissors cutter ruler compass wrap',
    PEG = 'double foam pack',
    HANG = 'bday hongbao file origami vocab todo deco balloon key triangle protractor',
    BOOK = 'planner diary copy loose canvas paint mat',
    BIN = 'eraser glue clip paperclip staples pin magnet rubber lead clay tack super acryl white sharp';
  const way = (p) => {
    const h = (s) => s.split(' ').includes(p.tag);
    return !p.t
      ? 'cup'
      : p.k == 'stamp'
        ? 'tray'
        : p.k == 'stick'
          ? 'hang'
          : p.k == 'washi' || p.k == 'clear' || h(PEG)
            ? 'peg'
            : p.k == 'cover'
              ? 'bin'
              : p.k == 'thin' || p.k == 'note'
                ? 'bin'
                : p.t == 2 || h(BOOK)
                  ? 'books'
                  : h(CUP)
                    ? 'cup'
                    : h(HANG)
                      ? 'hang'
                      : h(BIN) && p.p < 100
                        ? 'bin'
                        : 'stand';
  };
  const shelf = (p, i) =>
    `<button class="it" data-i="${i}" aria-label="${p.n}，${p.p} 元"><svg class="dp" viewBox="0 0 120 130" aria-hidden="true">${D[way(p)](p, i)}</svg><span class="tg"><b>${p.n}</b><em>${p.p}</em></span></button>`;
  /* 空格補上小擺飾 */
  const deco = [
    `<path d="M36 92h48l-6 36H42z" fill="#c98f6c"/><path d="M60 92Q58 60 34 48Q32 78 60 92zM60 92Q60 52 84 38Q92 72 60 92zM60 92Q44 40 62 16Q80 46 60 92z" fill="#7f9f7a"/>`,
    `${star(60, 72, 52, '#d9b45a')}<g fill="${LN}" stroke="none"><ellipse cx="50" cy="70" rx="3.500" ry="5"/><ellipse cx="70" cy="70" rx="3.500" ry="5"/></g><path d="M54 80q6 7 12 0" fill="none"/><g fill="#ff9fbd" stroke="none"><circle cx="41" cy="78" r="4.500"/><circle cx="79" cy="78" r="4.500"/></g>`,
    `<path d="M22 128Q14 74 34 62L30 36L50 52H72L90 36L86 62Q108 76 98 128z" fill="#fff"/><path d="M50 52H72L90 36L86 62Q80 52 61 52z" fill="#a5a3c4"/><g fill="${LN}" stroke="none"><ellipse cx="50" cy="74" rx="3.500" ry="5"/><ellipse cx="72" cy="74" rx="3.500" ry="5"/></g><path d="M55 84q3 4 6 0q3 4 6 0M34 82l-12-3M34 88l-12 2M88 82l12-3M88 88l12 2" fill="none"/><path d="M44 100q17 10 34 0" fill="none" stroke="#c9727c" stroke-width="6"/><circle cx="61" cy="108" r="6" fill="#d3a63c"/>`,
  ];
  const zone = (z) => {
    const L = P.map((p, i) => i)
        .filter((i) => P[i].z == z)
        .sort(
          (a, b) =>
            'cup tray peg hang bin books stand'.split(' ').indexOf(way(P[a])) -
            'cup tray peg hang bin books stand'.split(' ').indexOf(way(P[b])),
        ),
      e = (3 - (L.length % 3)) % 3;
    return `<section class="zn z${z}" data-zone="${z}"><div class="post"><b>${ZN[z]}</b></div><div class="gr">${L.map((i) => shelf(P[i], i)).join('')}${[...Array(e)].map((_, k) => `<div class="it" aria-hidden="true"><svg class="dp" viewBox="0 0 120 130">${deco[(z + k) % 3]}</svg><span class="tg"></span></div>`).join('')}</div></section>`;
  };
  const door = `<section class="zn door" data-zone="-1"><svg class="bk" viewBox="0 0 520 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-300" width="1200" height="600" fill="#f6efe4"/><g fill="#fff" opacity="0"><circle cx="60" cy="80" r="9"/><circle cx="200" cy="50" r="6"/><circle cx="430" cy="90" r="9"/><circle cx="480" cy="250" r="7"/><circle cx="30" cy="280" r="7"/></g><path d="M-300 500H900V600H-300z" fill="#e6cfa6"/><path d="M-300 500H900M-100 500l-60 100M60 500l-30 100M220 500v100M380 500l30 100M540 500l60 100" fill="none" stroke-width="1.500"/>
<g stroke-width="2.200"><rect x="40" y="150" width="190" height="352" rx="95" fill="#fff"/><path d="M56 245a79 79 0 0 1 158 0V500H56z" fill="#a9c6d6"/><path d="M56 420q30-34 60-10 20-40 60-14 24-10 38 10v94H56z" fill="#9dba9c"/><g fill="#fff" stroke="none"><ellipse cx="105" cy="250" rx="26" ry="12"/><ellipse cx="124" cy="240" rx="20" ry="14"/><ellipse cx="180" cy="300" rx="20" ry="9"/></g><path d="M135 166V500M56 330H214" fill="none"/><circle cx="125" cy="352" r="6" fill="#d3a63c"/><circle cx="146" cy="352" r="6" fill="#d3a63c"/></g>
<g stroke-width="2.200" transform="translate(48 176)"><rect x="35" y="96" width="106" height="36" rx="18" fill="#c9727c"/><text x="88" y="121" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" stroke="none">歡迎光臨</text></g></svg><button id="cu" aria-label="聽聽客人要什麼"></button>
<button id="ds" aria-label="試寫台"><svg viewBox="0 0 200 170" aria-hidden="true"><rect x="50" y="4" width="100" height="34" rx="12" fill="#fff"/><text x="100" y="28" text-anchor="middle" font-size="20" font-weight="900" fill="${LN}" stroke="none">試寫台</text><path d="M100 38v34" stroke-width="4"/><path d="M8 78H192L200 96H0z" fill="#ffe7c7"/><path d="M50 82l70-3 8 13-82 2z" fill="#fff"/><path d="M62 88q8-6 14 0t14 0 14-2" fill="none" stroke="#c9727c" stroke-width="2.500"/><path d="M144 58h26l-3 30h-20z" fill="#a5a3c4"/><path d="M150 58l-4-24M157 58V30M164 58l6-24" stroke="#c9727c" stroke-width="5"/><path d="M0 96H200V108H0z" fill="#f3c08a"/><path d="M14 108h14v62H14zM172 108h14v62h-14z" fill="#f3c08a"/></svg></button></section>`;
  const till = `<section class="zn till" data-zone="8"><button id="tl" aria-label="到櫃檯結帳"><span class="bo">${G.person(G.boss)}</span><svg viewBox="0 0 360 210" aria-hidden="true"><path d="M0 60H360V84H0z" fill="#ffe7c7"/><path d="M10 84H350V210H10z" fill="#8fb0bd"/><path d="M10 84H350V96H10z" fill="#0001" stroke="none"/>${[50, 115, 180, 245, 310].map((x, i) => star(x, 152, 20, i % 2 ? '#fff' : '#d9b45a')).join('')}<path d="M238 14h74l8 46h-92z" fill="#9dba9c"/><rect x="248" y="-2" width="54" height="22" rx="5" fill="#fff"/><g fill="#fff"><rect x="246" y="30" width="13" height="8" rx="3"/><rect x="264" y="30" width="13" height="8" rx="3"/><rect x="282" y="30" width="13" height="8" rx="3"/><rect x="246" y="43" width="13" height="8" rx="3"/><rect x="264" y="43" width="13" height="8" rx="3"/><rect x="282" y="43" width="13" height="8" rx="3"/></g><path d="M40 60V34h44v26z" fill="#d9b96c"/><g stroke-width="2.200" fill="none"><path d="M50 34V14M62 34V8M74 34V14"/></g><circle cx="50" cy="12" r="7" fill="#c9727c"/><circle cx="62" cy="6" r="7" fill="#a5a3c4"/><circle cx="74" cy="12" r="7" fill="#a9c6d6"/></svg><b>櫃檯</b></button></section>`;
  /* 鋼筆淡彩：把每張圖畫成點陣圖一次。線條微抖、深淺暈染、留白，之後捲動不再重算 */
  const FX = (s) =>
    `<filter id="w" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${s}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="d" type="saturate" values=".78"/><feComponentTransfer result="c"><feFuncR type="table" tableValues=".17 .56 .83 .985"/><feFuncG type="table" tableValues=".19 .58 .84 .98"/><feFuncB type="table" tableValues=".29 .60 .83 .955"/></feComponentTransfer><feTurbulence type="fractalNoise" baseFrequency=".022 .03" numOctaves="3" seed="${s + 7}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .99  0 0 0 0 .965  2 0 0 0 -.86"/><feComposite in2="d" operator="in" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .98  0 1.500 0 0 -.84"/><feComposite in2="d" operator="in" result="p"/><feColorMatrix in="d" values="0 0 0 0 .2  0 0 0 0 .25  0 0 0 0 .35  -2.500 -2.500 -2.500 0 2.900" result="k"/><feComposite in="k" in2="d" operator="in" result="l"/><feMerge><feMergeNode in="c"/><feMergeNode in="b"/><feMergeNode in="p"/><feMergeNode in="l"/></feMerge></filter>`;
  const RULE =
    '<style>text{stroke:none;font-family:"LXGW WenKai TC","Noto Sans TC",sans-serif}[fill="#0001"],[fill="#0002"],[fill="#0003"],[fill="#0004"],[fill="#fff5"]:not([stroke]),[fill="#fff7"],[fill="#fff8"],[fill="#fff9"]{stroke:none}</style>';
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function ink(svg, seed, sw) {
    const vb = svg.viewBox.baseVal,
      w = svg.clientWidth || svg.getBoundingClientRect().width,
      h = svg.clientHeight || svg.getBoundingClientRect().height;
    if (!w || !h) return;
    const k = Math.min(3, Math.max(2, devicePixelRatio || 1)),
      pad = 0.05,
      pr = svg.getAttribute('preserveAspectRatio') || 'xMidYMid meet';
    const W = Math.round(w * k * (1 + 2 * pad)),
      H = Math.round(h * k * (1 + 2 * pad)),
      src = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${vb.x - vb.width * pad} ${vb.y - vb.height * pad} ${vb.width * (1 + 2 * pad)} ${vb.height * (1 + 2 * pad)}" preserveAspectRatio="${pr}"><defs>${FX(seed)}${RULE}</defs><g filter="url(#w)" stroke="${LN}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round">${svg.innerHTML.replace(/(fill|stroke)="(#[0-9a-f]{6})"/gi, (q, k, c) => (c == LN ? q : `${k}="${G.lift(c)}"`))}</g></svg>`;
    const im = new Image();
    await new Promise((r, j) => {
      im.onload = r;
      im.onerror = j;
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
    });
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    c.getContext('2d').drawImage(im, 0, 0, W, H);
    const box = document.createElement('span');
    box.className = 'pt ' + (svg.getAttribute('class') || '');
    box.style.cssText = `width:${w}px;height:${h}px`;
    c.style.cssText = `left:${-pad * 100}%;top:${-pad * 100}%;width:${100 + 200 * pad}%;height:${100 + 200 * pad}%`;
    box.append(c);
    box.src = svg;
    svg.replaceWith(box);
  }
  const again = (svg, s, sw) =>
    ink(svg, s, sw).catch(() => {
      svg.style.opacity = 1;
    });
  /* 牆面的水彩渲染 */
  async function wash(color, seed, w = 520, h = 560) {
    const src = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><filter id="a" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".009 .012" numOctaves="4" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="70" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.150 0 0 0 -.3" result="m"/><feComposite in="d" in2="m" operator="in"/><feGaussianBlur stdDeviation=".7"/></filter><rect x="22" y="22" width="${w - 44}" height="${h - 44}" fill="${color}" filter="url(#a)"/></svg>`;
    const im = new Image();
    await new Promise((r, j) => {
      im.onload = r;
      im.onerror = j;
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
    });
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(im, 0, 0);
    return `url(${c.toDataURL('image/png')})`;
  }
  el.innerHTML = door + ZN.map((_, z) => zone(z)).join('') + till;
  const $ = (s) => el.querySelector(s),
    secs = [...el.querySelectorAll('.zn')];
  let down = null;
  el.addEventListener('click', (e) => {
    G.onMove();
    const b = e.target.closest('button');
    if (!b || moved) return;
    if (b.id == 'cu') return G.onCustomer();
    if (b.id == 'ds') return G.onDesk();
    if (b.id == 'tl') return G.onCounter();
    if (b.dataset.i) pick(b, 0);
  });
  /* 滑鼠也能抓著拖 */
  let moved = false;
  el.addEventListener('pointerdown', (e) => {
    moved = false;
    if (e.pointerType == 'mouse' && !e.button) down = { x: e.clientX, s: el.scrollLeft };
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const d = e.clientX - down.x;
    if (Math.abs(d) > 6) moved = true;
    if (moved) el.scrollLeft = down.s - d;
  });
  addEventListener('pointerup', () => {
    down = null;
    setTimeout(() => (moved = false));
  });
  el.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    },
    { passive: false },
  );
  const mark = (b) => {
    el.querySelectorAll('.on').forEach((x) => x.classList.remove('on'));
    b?.classList.add('on');
  };
  function pick(b, c) {
    mark(b);
    G.onPick(+b.dataset.i, c);
  }
  /* 換區用淡入，不做長距離滑動，避免頭暈 */
  function jump(x) {
    const far = Math.abs(el.scrollLeft - x) > 40;
    if (far) {
      el.classList.remove('fade');
      void el.offsetWidth;
      el.classList.add('fade');
    }
    el.scrollLeft = x;
    seen();
  }
  function seen() {
    const m = el.scrollLeft + el.clientWidth * 0.4,
      s = secs.find((s) => s.offsetLeft + s.offsetWidth > m);
    G.onZone(s ? +s.dataset.zone : -1);
  }
  let tk = 0;
  el.addEventListener(
    'scroll',
    () => {
      if (!tk)
        tk = requestAnimationFrame(() => {
          tk = 0;
          seen();
        });
    },
    { passive: true },
  );
  const sec = (z) => secs.find((s) => +s.dataset.zone == z);
  const WC = ['#8db3c9', '#d69c88', '#93b596', '#dcbd6e', '#d3a0a6', '#a3a1c6', '#a9b97c', '#c6a3bd'];
  let run = 0;
  async function paintAll() {
    const id = ++run;
    try {
      await document.fonts.load('700 20px "LXGW WenKai TC"', '歡迎光臨試寫台');
    } catch {}
    for (const [k, s] of [...el.querySelectorAll('.door svg')].entries()) {
      if (id != run) return;
      await again(s, k + 2, s.closest('#cu') ? 1.15 : 1.6);
    }
    const first = secs.findIndex((s) => s.offsetLeft + s.offsetWidth > el.scrollLeft),
      order = [...secs].sort((a, b) => Math.abs(secs.indexOf(a) - first) - Math.abs(secs.indexOf(b) - first));
    for (const s of order) {
      const z = +s.dataset.zone;
      if (z >= 0) {
        try {
          s.style.backgroundImage = await wash(WC[z] || '#a3b4c4', z * 5 + 3);
        } catch {}
      }
      for (const [k, q] of [...s.querySelectorAll('svg')].entries()) {
        if (id != run) return;
        await again(q, z * 20 + k + 1, z == 8 ? 1.7 : 1.35);
        if (k % 4 == 3) await wait(0);
      }
    }
  }
  let lw = el.clientHeight;
  const ro4 = new ResizeObserver(() => {
    if (Math.abs(el.clientHeight - lw) < 24) return;
    lw = el.clientHeight;
    el.querySelectorAll('.pt').forEach((b) => b.replaceWith(b.src));
    clearTimeout(ro4.t);
    ro4.t = setTimeout(paintAll, 250);
  });
  ro4.observe(el);
  requestAnimationFrame(paintAll);
  return {
    find(i, c) {
      const b = $(`[data-i="${i}"]`);
      if (!b) return false;
      const r = b.getBoundingClientRect(),
        a = el.getBoundingClientRect();
      if (r.left < a.left + 4 || r.right > a.right - 4) jump(el.scrollLeft + r.left - a.left - a.width / 2 + r.width / 2);
      pick(b, c);
      return true;
    },
    goZone(z) {
      mark();
      G.onClear();
      jump(sec(z).offsetLeft);
    },
    goCounter(cb) {
      mark();
      G.onClear();
      jump(sec(8).offsetLeft);
      cb && cb();
    },
    goDoor() {
      mark();
      jump(0);
    },
    clear() {
      mark();
    },
    step(d) {
      const m = el.scrollLeft;
      jump(Math.max(0, Math.min(el.scrollWidth - el.clientWidth, m + d * el.clientWidth * 0.8)));
    },
    customer(h, free) {
      $('#cu').hidden = free;
      $('#cu').innerHTML = free ? '' : G.person(h);
      const s = $('#cu svg');
      if (s) requestAnimationFrame(() => s.isConnected && again(s, Math.floor(Math.random() * 90), 1.15));
    },
    count: () => el.querySelectorAll('[data-i]').length,
  };
};
