/* Battle for the Young: sound. Everything is synthesised in the browser
   (Web Audio) so there are no audio files to download. Narration uses the
   phone's own text-to-speech voice. */
const Sound = (() => {
  let ctx = null, master = null, pad = null, padMood = '';
  let on = true, narr = false;

  function ensure() {
    if (ctx || !on) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    } catch (e) { ctx = null; }
    return ctx;
  }
  function tone(freq, t0, dur, type, vol) {
    if (!ensure()) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + t0;
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.03);
  }
  const fx = {
    tap: () => tone(520, 0, 0.07, 'triangle', 0.06),
    msg: () => { tone(880, 0, 0.08, 'sine', 0.08); tone(1175, 0.07, 0.1, 'sine', 0.07); },
    good: () => { tone(523, 0, 0.16, 'triangle', 0.11); tone(659, 0.1, 0.16, 'triangle', 0.11); tone(784, 0.2, 0.3, 'triangle', 0.12); },
    mid: () => { tone(440, 0, 0.18, 'triangle', 0.09); tone(415, 0.14, 0.3, 'triangle', 0.09); },
    bad: () => { tone(196, 0, 0.3, 'sawtooth', 0.07); tone(147, 0.12, 0.5, 'sawtooth', 0.08); },
    tick: () => tone(1300, 0, 0.04, 'square', 0.035),
    drop: () => tone(160, 0, 0.14, 'sine', 0.16),
    mend: () => { tone(392, 0, 0.2, 'sine', 0.1); tone(587, 0.15, 0.35, 'sine', 0.1); },
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.4, 'triangle', 0.1))
  };
  function play(name) { if (on && fx[name]) try { fx[name](); } catch (e) {} }

  /* soft background pad that changes with the mood of the scene */
  const MOODS = { calm: [220, 329.6, 440], tense: [146.8, 155.6, 220], holy: [261.6, 392, 523.3], flash: [196, 293.7, 370] };
  function stopPad() {
    if (!pad) return;
    const p = pad; pad = null; padMood = '';
    try { p.g.gain.cancelScheduledValues(ctx.currentTime); p.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25); setTimeout(() => p.os.forEach(o => { try { o.stop(); } catch (e) {} }), 900); } catch (e) {}
  }
  function mood(m) {
    if (!on) return stopPad();
    if (m === padMood || !ensure()) return;
    stopPad(); padMood = m;
    const g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = m === 'tense' ? 520 : 900;
    g.gain.value = 0.0001; g.gain.setTargetAtTime(m === 'tense' ? 0.05 : 0.035, ctx.currentTime, 0.8);
    const os = (MOODS[m] || MOODS.calm).map((fr, i) => {
      const o = ctx.createOscillator(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = fr; o.detune.value = (i - 1) * 6;
      o.connect(f); o.start(); return o;
    });
    if (m === 'tense') { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 3.2; lg.gain.value = 0.02; l.connect(lg); lg.connect(g.gain); l.start(); os.push(l); }
    f.connect(g); g.connect(master); pad = { g, os };
  }

  function say(text) {
    if (!narr || !('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[^\x20-\x7E\u2019]/g, ' '));
      u.rate = 0.98; u.pitch = 1;
      const v = speechSynthesis.getVoices().find(x => /en[-_](NG|GB|ZA)/i.test(x.lang)) || speechSynthesis.getVoices().find(x => /^en/i.test(x.lang));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hush() { try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {} }

  return {
    play, mood, say, hush, stopPad,
    unlock() { if (ensure() && ctx.state === 'suspended') ctx.resume().catch(() => {}); },
    set(opts) { on = !!opts.sound; narr = !!opts.narr; if (!on) stopPad(); if (!narr) hush(); },
    canSpeak: () => 'speechSynthesis' in window
  };
})();
