/* Battle for the Young: game engine.
   State lives in memory and in localStorage on this device only. */
const Game = (() => {
  const $ = id => document.getElementById(id);
  const SAVE = 'bfty-save-v2', PREF = 'bfty-settings', LOOK = 'bfty-look';
  const FIT_COL = { uniform: '#1f6a4a', casual: '#1d7a8a', nysc: '#b99a5b', office: '#22324d', native: '#c98a1b' };

  const SCALE = 0.3;                  // story numbers are scaled so meters move across the whole game
  const sc3 = n => n === 0 ? 0 : Math.sign(n) * Math.max(1, Math.round(Math.abs(n) * SCALE));
  const LOOK_AT = 56;                 // Vision needed to look ahead
  let S = null;                       // current run
  let P = { sound: true, narr: false, calm: false };
  let draft = { name: '', lady: false, skin: Art.SKINS[0], hair: 'lowcut', group: false };
  let timerInt = null, typeInt = null, chatInt = null, lastChap = -1, peek = false, lineState = null;

  /* ---------- small helpers ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (n, a = 0, b = 100) => Math.max(a, Math.min(b, n));
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanName = s => String(s || '').replace(/[^\p{L}\p{M} '\-]/gu, '').trim().slice(0, 14);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const pick = v => (v && typeof v === 'object' && !Array.isArray(v) && ('teen' in v || 'adult' in v)) ? v[S.path] : v;
  function fill(t) {
    return String(pick(t)).replace(/\{name\}/g, S.name || 'my friend')
      .replace(/\{cb\}/g, S.lady ? 'Church girl' : 'Church boy').replace(/\{guy\}/g, S.lady ? 'babe' : 'guy');
  }
  function save() { store.set(SAVE, S); }

  function me(fit, mood, extra) {
    const src = S || draft;
    return Art.avatar(Object.assign({ skin: src.skin, hair: src.hair, lady: src.lady, fit, fitCol: FIT_COL[fit] || FIT_COL.casual, mood, cap: fit === 'nysc', label: 'You' }, extra || {}));
  }

  /* ---------- screens ---------- */
  function go(id) {
    stopClocks(); Sound.hush();
    document.querySelectorAll('.screen,.hero').forEach(e => { e.style.display = 'none'; e.classList.remove('on'); });
    const el = $(id); el.style.display = 'flex'; el.classList.add('on'); window.scrollTo(0, 0);
    if (id === 'home') { $('continueBtn').style.display = store.get(SAVE) ? 'block' : 'none'; draft.group = false; Sound.stopPad(); }
    if (id === 'create') drawCreate();
    if (id === 'paths') drawCast();
    if (id === 'leaders') drawLeaders();
  }

  function drawCreate() {
    $('preview').innerHTML = me('casual', 'smile');
    $('nameIn').value = draft.name;
    $('nameIn').oninput = e => { draft.name = cleanName(e.target.value); };
    const chips = (boxId, items, isOn, onPick, render) => {
      $(boxId).innerHTML = items.map((it, i) => render(it, i, isOn(it))).join('');
      $(boxId).querySelectorAll('button').forEach((b, i) => b.onclick = () => { Sound.unlock(); Sound.play('tap'); onPick(items[i]); store.set(LOOK, draft); drawCreate(); });
    };
    chips('genderChips', [false, true], v => draft.lady === v, v => { draft.lady = v; if (v && ['lowcut', 'fade'].includes(draft.hair)) draft.hair = 'braids'; if (!v && ['braids', 'puff'].includes(draft.hair)) draft.hair = 'lowcut'; },
      (v, i, on) => `<button class="chip${on ? ' on' : ''}" aria-pressed="${on}">${v ? 'Young lady' : 'Young man'}</button>`);
    chips('skinChips', Art.SKINS, v => draft.skin === v, v => { draft.skin = v; },
      (v, i, on) => `<button class="sw${on ? ' on' : ''}" style="background:${v}" aria-label="Skin tone ${i + 1}" aria-pressed="${on}"></button>`);
    chips('hairChips', Art.HAIRS, v => draft.hair === v, v => { draft.hair = v; },
      (v, i, on) => `<button class="chip${on ? ' on' : ''}" aria-pressed="${on}">${Art.HAIR_NAMES[v]}</button>`);
  }
  function drawCast() {
    $('castRow').innerHTML = ['bisi', 'kachi', 'dara', 'jide', 'mum'].map(id =>
      `<div class="castcard">${Art.cast(id)}<b>${Art.CAST[id].name}</b>${Art.CAST[id].role}</div>`).join('');
  }
  function drawLeaders() {
    $('discussList').innerHTML = CHAPTERS.map((c, i) =>
      `<details><summary>Chapter ${i + 1} · ${c}</summary><ul>${DISCUSS[i].map(q => `<li>${esc(q)}</li>`).join('')}</ul></details>`).join('');
  }
  function groupStart() { draft.group = true; go('create'); }

  function start(path) {
    Sound.unlock();
    draft.name = cleanName($('nameIn') ? $('nameIn').value : draft.name);
    S = { ver: 2, path, name: draft.name, lady: draft.lady, skin: draft.skin, hair: draft.hair, group: !!draft.group,
      i: 0, f: 50, s: 50, v: 50, blocks: [], flags: {}, log: [], glimpse: {}, verses: {}, vision: '' };
    store.set(LOOK, draft); lastChap = -1; save(); go('game'); render();
  }
  function resume() {
    Sound.unlock();
    const d = store.get(SAVE);
    if (!d || d.ver !== 2) { store.del(SAVE); return go('create'); }
    S = d; lastChap = -1; go('game'); render();
  }

  /* ---------- HUD ---------- */
  function meters() {
    [['F', S.f], ['S', S.s], ['V', S.v]].forEach(([k, v]) => { $('m' + k).style.width = v + '%'; $('n' + k).textContent = v; });
    $('prog').style.width = (S.i / SCENES.length * 100) + '%';
  }
  function chapterBanner(i) {
    const d = document.createElement('div'); d.className = 'chapbanner';
    d.innerHTML = `<div class="num">Chapter ${i + 1}</div><div class="name">${CHAPTERS[i]}</div>`;
    document.body.appendChild(d);
    const close = () => { if (!d.parentNode) return; d.classList.add('out'); setTimeout(() => d.remove(), 450); };
    d.onclick = close; setTimeout(close, 1300);
  }
  function stopClocks() { clearInterval(timerInt); clearInterval(typeInt); clearInterval(chatInt); timerInt = typeInt = chatInt = null; }

  function typewrite(text, done) {
    clearInterval(typeInt);
    const el = $('sceneText'); if (!el) return;
    Sound.say(text);
    const finish = () => { clearInterval(typeInt); typeInt = null; el.textContent = text; done && done(); };
    if (reduced()) return finish();
    let i = 0; el.textContent = '';
    typeInt = setInterval(() => {
      i = Math.min(text.length, i + 2); el.textContent = text.slice(0, i);
      if (i >= text.length) return finish();
      const c = document.createElement('span'); c.className = 'cursor'; el.appendChild(c);
    }, 18);
    lineState.finish = finish;
  }

  /* ---------- scene flow ---------- */
  function current() {
    while (S.i < SCENES.length) { const sc = SCENES[S.i]; if (!sc.cond || sc.cond(S)) return sc; S.i++; }
    return null;
  }

  function render() {
    stopClocks(); peek = false;
    const sc = current();
    if (!sc) return ending();
    if (sc.chap !== lastChap) { lastChap = sc.chap; chapterBanner(sc.chap); }
    $('chap').textContent = `Chapter ${sc.chap + 1} · ${CHAPTERS[sc.chap]}`;
    meters();
    Sound.mood(sc.tense ? 'tense' : sc.bg === 'church' || sc.bg === 'future' ? 'holy' : 'calm');

    const fit = pick(sc.fit) || 'casual';
    const isChat = sc.type === 'chat';
    let h = `<div class="panel" id="panel">${Art.bg(pick(sc.bg))}<div class="flash" id="flash"></div>`;
    if (isChat) h += `<div class="phone"><div class="phead">${esc(fill(sc.chat.title))}</div><div class="pmsgs" id="pmsgs"></div></div>`;
    else h += `<div class="pl left" id="pL"></div><div class="pl right" id="pR">${me(fit, 'flat')}</div>`;
    h += `<div class="agechip">Age ${pick(sc.age)}</div></div>
      <div class="dlg" id="dlg" role="button" tabindex="0" aria-label="Continue"><b class="who" id="who"></b><p id="sceneText" aria-live="polite"></p><span class="tapmore" id="tapmore">Tap to continue</span></div>
      <div id="after"></div>`;
    $('stage').innerHTML = h;
    window.scrollTo(0, 0);

    const lines = sc.lines.filter(l => (!l.path || l.path === S.path) && (!l.if || S.flags[l.if]) && (!l.not || !S.flags[l.not]));
    lineState = { sc, lines, n: -1, fit, bonus: lines.reduce((a, l) => a + (l.bonus || 0), 0), finish: null, done: false };
    const dlg = $('dlg');
    const advance = () => {
      Sound.unlock();
      if (typeInt) return lineState.finish && lineState.finish();
      if (lineState.done) return;
      if (chatInt) return lineState.chatPush && lineState.chatPush();
      Sound.play('tap'); nextLine();
    };
    dlg.onclick = advance;
    dlg.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); } };
    if (isChat) runChat(sc); else nextLine();
  }

  function runChat(sc) {
    const msgs = pick(sc.chat.msgs), box = $('pmsgs'); let k = 0;
    $('sceneText').textContent = ''; $('tapmore').textContent = 'Messages coming in…';
    const push = () => {
      if (k >= msgs.length) { clearInterval(chatInt); chatInt = null; $('tapmore').textContent = 'Tap to continue'; return nextLine(); }
      const m = msgs[k++], who = m.w === 'x' ? m.n : Art.CAST[m.w].name;
      const d = document.createElement('div'); d.className = 'msg'; d.innerHTML = `<b>${esc(who)}</b>${esc(fill(m.t))}`;
      box.appendChild(d); while (box.children.length > 4) box.firstChild.remove();
      Sound.play('msg');
    };
    lineState.chatPush = push; push(); chatInt = setInterval(push, reduced() ? 250 : 1050);
  }

  function nextLine() {
    const st = lineState; st.n++;
    if (st.n >= st.lines.length) return showChoices(st.sc);
    const l = st.lines[st.n], show = l.w || l.show, pL = $('pL'), pR = $('pR');
    if (pL) {
      if (show) { pL.innerHTML = Art.cast(show); pL.classList.add('in'); pL.classList.toggle('dim', !l.w); pR.classList.toggle('dim', !!l.w); }
      else { pL.classList.remove('in'); pR.classList.remove('dim'); }
    }
    const fl = $('flash');
    if (l.flash) { if (fl.dataset.k !== l.flash) { fl.innerHTML = Art.bg(l.flash); fl.dataset.k = l.flash; } fl.classList.add('on'); } else fl.classList.remove('on');
    const who = $('who'); who.className = 'who' + (l.tone === 'dark' ? ' dark' : l.label ? ' light' : '');
    who.innerHTML = l.w ? esc(Art.CAST[l.w].name) : l.label ? esc(l.label) : '';
    typewrite(fill(l.t));
  }

  function timeFor(sc) {
    let t = clamp(Math.round(10 + S.s / 10) + lineState.bonus, 8, 24);
    return S.group ? t * 2 : t;
  }

  function showChoices(sc) {
    if (lineState.done) return;
    lineState.done = true; clearInterval(timerInt); timerInt = null;
    $('tapmore').style.display = 'none'; $('dlg').style.cursor = 'default';
    const timed = sc.timed && !P.calm, isChat = sc.type === 'chat';
    const order = shuffle(sc.choices.map((c, i) => i));
    let h = '';
    if (sc.verse) h += `<div class="verse">${esc(sc.verse.text)}<b>${esc(sc.verse.ref)}</b></div>`;
    if (sc.thoughts) h += `<div class="thlabel">Two thoughts rise in you</div><div class="thoughts">${shuffle(sc.thoughts).map((t, i) => `<div class="thought" style="animation-delay:${i * 0.15}s">${esc(fill(t))}</div>`).join('')}</div>`;
    if (timed) {
      const secs = timeFor(sc);
      h += `<div class="timerwrap"><div class="timer" id="timer"><i id="tbar"></i></div><p class="small" id="tnote">Decide. The moment will not wait. Your Strength gives you ${secs} seconds.</p></div>`;
    }
    if (S.v >= LOOK_AT && !S.glimpse[sc.chap]) h += `<button class="btn ghost slim" id="lookBtn">Look ahead with your Vision (once per chapter)</button>`;
    h += `<div id="glimpse"></div>`;
    order.forEach((ci, n) => { h += `<button class="choice${isChat ? ' reply' : ''}" style="animation-delay:${0.25 + n * 0.14}s" data-c="${ci}">${esc(fill(sc.choices[ci].t))}</button>`; });
    const after = $('after'); after.innerHTML = h;
    const pR = $('pR'); if (pR) { pR.classList.remove('dim'); pR.innerHTML = me(lineState.fit, timed ? 'worried' : 'flat'); }
    const pL = $('pL'); if (pL && timed) pL.classList.add('dim');
    if (timed) $('panel').classList.add('tense');

    after.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      const c = sc.choices[+b.dataset.c];
      if (peek) return showGlimpse(sc, c, b);
      choose(sc, c);
    });
    const lb = $('lookBtn');
    if (lb) lb.onclick = () => { peek = true; lb.textContent = 'Now tap a choice to see where it leads'; lb.disabled = true; after.querySelectorAll('.choice').forEach(b => b.classList.add('peek')); Sound.play('tap'); };

    if (timed) {
      const total = timeFor(sc) * 10, at = S.i; let left = total;
      const mine = timerInt = setInterval(() => {
        left--; const bar = $('tbar'); if (!bar || !S || S.i !== at) return clearInterval(mine);
        bar.style.width = (left / total * 100) + '%';
        if (left <= 40) { $('timer').classList.add('urgent'); if (left % 10 === 0) Sound.play('tick'); }
        if (left <= 0) { clearInterval(mine); timerInt = null; choose(sc, sc.timeout, true); }
      }, 100);
    }
  }

  function showGlimpse(sc, c, btn) {
    peek = false; S.glimpse[sc.chap] = 1; save();
    const list = AHEAD[c.k], text = c.ahead || list[S.i % list.length];
    $('glimpse').innerHTML = `<div class="glimpse">${me('native', c.k === 'g' ? 'warm' : c.k === 'm' ? 'flat' : 'sad', { old: true, glasses: true })}<div><b>You, at 50</b>${esc(text)}</div></div>`;
    document.querySelectorAll('.choice').forEach(b => b.classList.remove('peek'));
    const lb = $('lookBtn'); if (lb) lb.remove();
    Sound.play('mend'); Sound.say(text);
    $('glimpse').scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
  }

  function choose(sc, c, timedOut) {
    stopClocks(); Sound.unlock();
    const dF = sc3(c.fx.f), dS = sc3(c.fx.s), dV = sc3(c.fx.v);
    S.f = clamp(S.f + dF); S.s = clamp(S.s + dS); S.v = clamp(S.v + dV);
    (c.set || []).forEach(f => { S.flags[f] = 1; });
    let mended = 0;
    const cap = c.mend === 'all' ? Infinity : (c.mend || 0);
    if (cap) for (let j = 0; j < S.blocks.length && mended < cap; j++) if (S.blocks[j] === 'cracked' || S.blocks[j] === 'hair') { S.blocks[j] = 'mended'; mended++; }
    if (!sc.restore) S.blocks.push(c.k === 'g' ? 'solid' : c.k === 'm' ? 'hair' : 'cracked');
    S.log.push([sc.id, timedOut ? 't' : c.k]);
    meters(); save();
    Sound.play(mended ? 'mend' : c.k === 'g' ? 'good' : c.k === 'm' ? 'mid' : 'bad'); setTimeout(() => Sound.play('drop'), 420);
    Sound.mood(c.k === 'g' ? 'holy' : 'calm');

    const panel = $('panel'); panel.classList.remove('tense');
    const pL = $('pL'); if (pL) pL.classList.remove('in');
    const pR = $('pR'); if (pR) { pR.classList.remove('dim'); pR.innerHTML = me(lineState.fit, c.k === 'g' ? 'smile' : c.k === 'm' ? 'flat' : 'sad'); }
    $('flash').classList.remove('on');
    $('who').className = 'who'; $('who').innerHTML = timedOut ? 'Time ran out' : ''; $('dlg').classList.add('out');
    lineState = { done: true, finish: null };
    const outText = (timedOut ? fill(c.t) + ' ' : '') + fill(c.out);
    typewrite(outText);

    const d = (label, v) => `<span class="delta ${v > 0 ? 'up' : v < 0 ? 'down' : 'zero'}">${label} ${v > 0 ? '+' : ''}${v}</span>`;
    let h = `<div class="deltas">${d('Foundation', dF)}${d('Strength', dS)}${d('Vision', dV)}</div>${blocksHTML()}`;
    if (c.input) h += `<div class="card"><b class="t">Your vision</b><label for="visionIn" class="small">One line: my life at 40, if I obey God now. Saved on this phone only.</label><textarea id="visionIn" maxlength="140" placeholder="At 40, I am…"></textarea></div>`;
    if (sc.verse && !S.verses[sc.verse.ref]) h += `<button class="btn ghost" id="verseBtn">Hide this verse in your heart · Strength +5</button>`;
    if (c.pray) h += `<div class="card pray"><b class="t">${c.pray === 'new' ? 'A prayer you can pray now' : 'Make it permanent'}</b><p class="prayer">${esc(PRAYERS[c.pray])}</p>
      <button class="btn ghost slim" id="prayedBtn">I prayed this</button>
      <p class="small">What next: tell a youth leader, pastor or Christian friend today, so you do not walk alone. Read the whole book free from Peace House at <a href="https://www.livingseed.org" target="_blank" rel="noopener">livingseed.org</a>. Nothing you choose here is sent anywhere.</p></div>`;
    if (S.group) { const q = DISCUSS[sc.chap], n = SCENES.slice(0, S.i).filter(x => x.chap === sc.chap).length; h += `<div class="card"><b class="t">Talk about it</b>${esc(q[n % q.length])}</div>`; }
    h += `<button class="btn" id="nextBtn">Continue</button>`;
    $('after').innerHTML = h;
    const vb = $('verseBtn'); if (vb) vb.onclick = () => verseGame(sc.verse, vb);
    const pb = $('prayedBtn'); if (pb) pb.onclick = () => { S.flags.prayed = 1; save(); pb.textContent = 'Amen ✓'; pb.disabled = true; Sound.play('win'); };
    $('nextBtn').onclick = () => {
      const vi = $('visionIn'); if (vi) S.vision = vi.value.replace(/[<>]/g, '').trim().slice(0, 140);
      Sound.play('tap'); S.i++; save(); render();
    };
  }

  function blocksHTML() {
    return `<div class="foundation" aria-label="Your foundation">${S.blocks.map((b, i) => `<div class="block ${b}" style="animation-delay:${Math.min(i, 12) * 0.04}s" title="${b}"></div>`).join('')}</div>`;
  }

  /* ---------- memory verse mini game ---------- */
  function verseGame(v, btn) {
    let order = shuffle(v.tiles.map((t, i) => i));
    if (order.every((x, i) => x === i)) order.reverse();
    let need = 0;
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="sheet" role="dialog" aria-label="Memory verse"><div class="kicker">Hide the word in your heart</div><h2 style="font-size:24px">${esc(v.ref)}</h2>
      <p class="small">Tap the pieces in the right order.</p><div class="slots" id="slots" aria-live="polite"></div><div class="tiles">${order.map(i => `<button class="tile" data-i="${i}">${esc(v.tiles[i])}</button>`).join('')}</div>
      <button class="btn ghost" id="vClose" style="margin-top:16px">Skip</button></div>`;
    document.body.appendChild(m);
    m.querySelector('#vClose').onclick = () => m.remove();
    m.querySelectorAll('.tile').forEach(t => t.onclick = () => {
      if (+t.dataset.i !== need) { t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); return Sound.play('mid'); }
      need++; t.classList.add('used'); Sound.play('tap');
      m.querySelector('#slots').textContent = v.tiles.slice(0, need).join(' ');
      if (need === v.tiles.length) {
        S.verses[v.ref] = 1; S.s = clamp(S.s + 5); save(); meters(); Sound.play('win');
        m.querySelector('#vClose').textContent = 'Done · Strength +5';
        if (btn) { btn.textContent = 'Hidden in your heart ✓'; btn.disabled = true; }
        setTimeout(() => m.remove(), 1400);
      }
    });
  }

  /* ---------- ending ---------- */
  function ending() {
    stopClocks(); store.del(SAVE); go('end'); Sound.mood(S.f >= 42 ? 'holy' : 'calm');
    const e = ENDINGS.find(x => x.when(S));
    const count = k => S.blocks.filter(b => b === k).length;
    $('endTitle').textContent = e.title;
    $('endPic').innerHTML = Art.house(S.f) + `<div class="pl right">${me('native', S.f >= 72 ? 'smile' : S.f >= 42 ? 'flat' : 'sad')}</div>`;
    $('foundation').innerHTML = S.blocks.map((b, i) => `<div class="block ${b}" style="animation-delay:${i * 0.05}s"></div>`).join('');
    $('legend').innerHTML = [['solid', 'Solid'], ['hair', 'Hairline'], ['cracked', 'Cracked'], ['mended', 'Mended']].map(([k, n]) => `<span><i class="block ${k}"></i>${n} ${count(k)}</span>`).join('');
    $('endText').textContent = `${S.name ? S.name + ', ' : ''}${S.name ? e.text.charAt(0).toLowerCase() + e.text.slice(1) : e.text} Foundation ${S.f}/100 · Strength ${S.s}/100 · Vision ${S.v}/100.`;
    const F = S.flags, notes = [];
    if (F.accountable) notes.push("Dara still checks on you. You let one person know, and it kept paying back.");
    if (F.fraudRefused) notes.push("You said no to Jide's money, and your name is still clean.");
    if (F.leftJide || F.ownedUp || F.confessed) notes.push("You brought something into the light. The seam shows, and it holds.");
    if (F.refusedCup || F.decidedNo) notes.push("You settled your no before the party. The cup that opened the author's friend's door never reached your hand.");
    if (F.prayed) notes.push("You prayed. Tell someone today: a youth leader, a pastor, or a Christian friend. Then read the whole book.");
    else if (F.opened || F.kept) notes.push("You chose to open the door. If you have not prayed yet, the prayer is still there for you.");
    if (F.notToday) notes.push("You said not today. He will not force the door. He is still knocking.");
    if (count('cracked') + count('hair') > 0) notes.push("Some cracks are still unmended. They can be. Bring them to God, and tell someone you trust.");
    let x = notes.length ? `<div class="card"><b class="t">What your choices left behind</b>${notes.map(esc).join('<br><br>')}</div>` : '';
    if (S.vision) x += `<div class="card"><b class="t">Your vision, in your own words</b>${esc(S.vision)}</div>`;
    $('endExtra').innerHTML = x;
    $('endVerse').innerHTML = `I write unto you, young men, because ye have overcome the wicked one.<b>1 John 2:13</b>`;
    if (S.f >= 72) { confetti(); Sound.play('win'); }
    window._share = `Battle for the Young game: ${e.title}. Foundation ${S.f}/100, Strength ${S.s}/100, Vision ${S.v}/100. Youth is prime time, choose well while you are young.`;
  }
  function share() {
    const t = window._share || 'Battle for the Young game';
    if (navigator.share) navigator.share({ title: 'Battle for the Young', text: t, url: location.href }).catch(() => {});
    else { navigator.clipboard && navigator.clipboard.writeText(t + ' ' + location.href); alert('Result copied. Paste it on your WhatsApp status.'); }
  }
  function confetti() {
    if (reduced()) return;
    const c = document.createElement('canvas'); c.id = 'confetti'; document.body.appendChild(c);
    const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#d9a441', '#57c98a', '#fff9ec', '#7db8e8'];
    const ps = Array.from({ length: 130 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4, w: 5 + Math.random() * 7, h: 8 + Math.random() * 9, vy: 2 + Math.random() * 3.4, vx: -1.4 + Math.random() * 2.8, r: Math.random() * Math.PI, vr: -.12 + Math.random() * .24, col: cols[Math.floor(Math.random() * cols.length)] }));
    let t = 0; (function frame() {
      x.clearRect(0, 0, c.width, c.height); t++;
      ps.forEach(p => { p.y += p.vy; p.x += p.vx; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
      if (t < 190) requestAnimationFrame(frame); else c.remove();
    })();
  }

  /* ---------- settings ---------- */
  function settings() {
    Sound.unlock();
    const m = document.createElement('div'); m.className = 'modal';
    const row = (k, title, note) => `<div class="toggle"><div>${title}<small>${note}</small></div><button class="switch" role="switch" aria-checked="${!!P[k]}" data-k="${k}" aria-label="${title}"></button></div>`;
    m.innerHTML = `<div class="sheet" role="dialog" aria-label="Settings"><h2 style="font-size:24px;margin-top:0">Sound and settings</h2>
      ${row('sound', 'Music and sound effects', 'Made on your phone. Uses no data.')}
      ${Sound.canSpeak() ? row('narr', 'Read the story aloud', "Uses your phone's own voice.") : ''}
      ${row('calm', 'Calm mode', 'Turns off the countdowns in pressure scenes.')}
      <button class="btn ghost" id="eraseBtn" style="margin-top:16px">Erase my saved game and character</button>
      <button class="btn" id="setClose">Done</button>
      <p class="small">Privacy: this game has no accounts, no adverts and no tracking. Everything it stores is on this device, and the button above deletes it.</p></div>`;
    document.body.appendChild(m);
    m.querySelectorAll('.switch').forEach(b => b.onclick = () => { const k = b.dataset.k; P[k] = !P[k]; b.setAttribute('aria-checked', P[k]); store.set(PREF, P); Sound.set(P); if (P.sound) { Sound.unlock(); Sound.play('tap'); } });
    m.querySelector('#setClose').onclick = () => m.remove();
    m.querySelector('#eraseBtn').onclick = () => {
      if (!confirm('Erase your saved game, name and character from this phone?')) return;
      [SAVE, LOOK, 'bfty-save'].forEach(store.del); S = null; draft = { name: '', lady: false, skin: Art.SKINS[0], hair: 'lowcut', group: false };
      m.remove(); go('home');
    };
    m.onclick = e => { if (e.target === m) m.remove(); };
  }

  /* ---------- boot ---------- */
  function boot() {
    const p = store.get(PREF); if (p) P = Object.assign(P, p);
    const l = store.get(LOOK); if (l && Art.SKINS.includes(l.skin) && Art.HAIRS.includes(l.hair)) draft = Object.assign(draft, { lady: !!l.lady, skin: l.skin, hair: l.hair, name: cleanName(l.name) });
    store.del('bfty-save');                      // save format from the first edition
    Sound.set(P);
    const box = $('particles');
    if (box && !reduced()) for (let i = 0; i < 22; i++) { const d = document.createElement('i'), sz = 4 + Math.random() * 9; d.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random() * 100}%;animation-duration:${6 + Math.random() * 8}s;animation-delay:${Math.random() * 8}s`; box.appendChild(d); }
    document.addEventListener('visibilitychange', () => { if (document.hidden) { Sound.hush(); Sound.stopPad(); } });
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
    go('home');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  return { go, start, resume, settings, share, groupStart, _state: () => S };
})();
