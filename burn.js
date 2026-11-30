/* Burning-scroll effect: a ragged fire front eats the paper from the bottom up,
   leaving a charred edge, flames, sparks, smoke and drifting ash powder. */
(function () {
  const SN = window.SN, $ = SN.$;
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ASH = ['#2b2622', '#3a332d', '#5a5148', '#8d8374', '#b9ae9a', '#d8cdb6', '#efe4c8'];
  let cv, cx, dpr = 1, P = [], B = null, raf = 0, last = 0, spr = null;

  function sprites() {
    if (spr) return spr;
    const mk = stops => {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); stops.forEach(([o, col]) => r.addColorStop(o, col));
      g.fillStyle = r; g.fillRect(0, 0, 64, 64); return c;
    };
    spr = {
      fire: [
        mk([[0, 'rgba(255,250,210,1)'], [.25, 'rgba(255,210,90,.9)'], [.6, 'rgba(255,120,30,.45)'], [1, 'rgba(255,60,10,0)']]),
        mk([[0, 'rgba(255,200,90,1)'], [.3, 'rgba(255,130,30,.8)'], [.65, 'rgba(220,60,15,.35)'], [1, 'rgba(160,30,5,0)']]),
        mk([[0, 'rgba(240,110,30,.9)'], [.35, 'rgba(200,50,15,.6)'], [.7, 'rgba(120,20,5,.25)'], [1, 'rgba(60,10,0,0)']]),
        mk([[0, 'rgba(170,50,15,.6)'], [.5, 'rgba(100,20,5,.3)'], [1, 'rgba(40,5,0,0)']])
      ],
      smoke: mk([[0, 'rgba(130,116,106,.5)'], [.55, 'rgba(96,86,78,.22)'], [1, 'rgba(70,60,55,0)']]),
      glow: mk([[0, 'rgba(255,170,70,.55)'], [1, 'rgba(255,90,20,0)']])
    };
    return spr;
  }

  function canvas(stage, sr) {
    if (!cv) {
      cv = document.createElement('canvas'); cv.id = 'fx';
      cv.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:6';
      cx = cv.getContext('2d');
    }
    if (cv.parentNode !== stage) stage.appendChild(cv);
    dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(sr.width * dpr); cv.height = Math.round(sr.height * dpr);
    cv.style.width = sr.width + 'px'; cv.style.height = sr.height + 'px';
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* smooth 1-D noise in [0,1] */
  const sn = (x, ph) => .5 + .27 * Math.sin(x * .021 + ph[0]) + .15 * Math.sin(x * .057 + ph[1]) + .08 * Math.sin(x * .13 + ph[2]);
  const heat = (b, i) => clamp((b.H - b.y[i]) / 14, 0, 1);

  function finish(b) {
    if (b.ended) return; b.ended = true;
    b.paper.style.clipPath = ''; b.paper.style.visibility = 'hidden';
    setTimeout(b.resolve, 450);
  }

  function step(dt) {
    const b = B;
    if (b && !b.ended) {
      b.t += dt * 1000;
      const ramp = .35 + .65 * Math.min(1, b.t / 700), N = b.N;
      for (let i = 0; i < N; i++) {
        if (b.ign[i] || b.y[i] < b.H) b.y[i] -= .42 * (.3 + .8 * sn(b.xs[i] + b.t * .06, b.ph) + .6 * sn(b.xs[i] * 3.3 + b.t * .13, b.ph)) * ramp * dt * 1000;
      }
      for (let i = 1; i < N; i++) b.y[i] = Math.min(b.y[i], b.y[i - 1] + 18);
      for (let i = N - 2; i >= 0; i--) b.y[i] = Math.min(b.y[i], b.y[i + 1] + 18);

      const df = dt * 60; let sx = 0, sy = 0, sc = 0;
      for (let i = 0; i < N; i++) {
        const y = b.y[i], h = heat(b, i); if (h <= 0 || y < -6) continue;
        const x = b.ox + b.xs[i], yy = b.oy + clamp(y, 0, b.H);
        sx += x; sy += yy; sc++;
        if (Math.random() < .13 * df * h) P.push({ k: 'f', x: x + rnd(-5, 5), y: yy + rnd(-2, 4), vx: rnd(-20, 20), vy: -rnd(55, 150), s: rnd(18, 38), l: rnd(.45, .95), a: 0, sd: Math.random() * 6 });
        if (Math.random() < .035 * df * h) P.push({ k: 'k', x, y: yy, vx: rnd(-70, 70), vy: -rnd(110, 320), s: rnd(5, 9), l: rnd(.6, 1.5), a: 0 });
        if (Math.random() < .03 * df * h) P.push({ k: 's', x, y: yy - rnd(0, 18), vx: rnd(-12, 12), vy: -rnd(28, 70), s: rnd(26, 50), l: rnd(1.4, 2.6), a: 0, sd: Math.random() * 6 });
        if (Math.random() < .14 * df * h) {
          const o = Math.random() < .5 ? 0 : rnd(0, b.cw[i] * h);
          P.push({ k: 'a', x: x + rnd(-4, 4), y: yy - o, vx: rnd(-26, 26), vy: rnd(-34, 8), s: rnd(1.2, 4.2), l: rnd(1.6, 3.4), a: 0, c: ASH[(Math.random() * ASH.length) | 0], g: rnd(24, 60), sd: Math.random() * 6 });
        }
      }
      b.mid = sc ? { x: sx / sc, y: sy / sc } : null;

      const pts = ['0px 0px', b.W + 'px 0px'];
      for (let i = N - 1; i >= 0; i--) pts.push(b.xs[i].toFixed(1) + 'px ' + clamp(b.y[i] + b.j[i], 0, b.H).toFixed(1) + 'px');
      b.paper.style.clipPath = 'polygon(' + pts.join(',') + ')';
      if (b.y.every(v => v <= -2)) finish(b);
    }
    for (const p of P) {
      p.a += dt;
      if (p.k === 'f') { p.x += (p.vx + Math.sin(p.a * 14 + p.sd) * 14) * dt; p.y += p.vy * dt; }
      else if (p.k === 'k') { p.vy += 170 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
      else if (p.k === 's') { p.x += (p.vx + Math.sin(p.a * 2 + p.sd) * 8) * dt; p.y += p.vy * dt; }
      else { p.vy += p.g * dt; p.vx += Math.sin(p.y * .03 + p.a * 3 + p.sd) * 38 * dt; p.vx *= 1 - .8 * dt; p.vy *= 1 - .6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
    }
    P = P.filter(p => p.a < p.l);
  }

  function drawChar(b) {
    const N = b.N;
    cx.save(); cx.beginPath(); cx.rect(b.ox, b.oy, b.W, b.H); cx.clip();
    for (let k = 0; k < 9; k++) {
      cx.beginPath();
      for (let i = 0; i < N; i++) { const X = b.ox + b.xs[i], Y = b.oy + b.y[i] + b.j[i]; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }
      for (let i = N - 1; i >= 0; i--) cx.lineTo(b.ox + b.xs[i], b.oy + b.y[i] + b.j[i] - (3 + k * 4.2) * (b.cw[i] / 22) * heat(b, i));
      cx.closePath(); cx.fillStyle = 'rgba(32,14,5,.14)'; cx.fill();
    }
    cx.globalCompositeOperation = 'lighter';
    for (let pass = 0; pass < 2; pass++) {
      cx.beginPath(); let pen = false;
      for (let i = 0; i < N; i++) {
        if (heat(b, i) <= 0) { pen = false; continue; }
        const X = b.ox + b.xs[i], Y = b.oy + b.y[i] + b.j[i]; pen ? cx.lineTo(X, Y) : cx.moveTo(X, Y); pen = true;
      }
      cx.lineWidth = pass ? 1.6 : 5; cx.strokeStyle = pass ? 'rgba(255,235,150,.95)' : 'rgba(255,120,30,.55)';
      cx.shadowColor = 'rgba(255,110,20,.9)'; cx.shadowBlur = pass ? 6 : 18; cx.stroke();
    }
    cx.shadowBlur = 0; cx.fillStyle = 'rgba(255,170,60,.9)';
    for (let n = 0; n < 16; n++) { const i = (Math.random() * N) | 0, h = heat(b, i); if (h > 0) cx.fillRect(b.ox + b.xs[i], b.oy + b.y[i] - rnd(0, b.cw[i] * h), 1.6, 1.6); }
    cx.restore();
  }

  function draw() {
    cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
    cx.clearRect(0, 0, cv.width / dpr, cv.height / dpr);
    const S = sprites(), b = B && !B.ended ? B : null;
    if (b) drawChar(b);
    for (const p of P) if (p.k === 's') {
      const u = p.a / p.l, sz = p.s * (1 + u * 1.8);
      cx.globalAlpha = .55 * (1 - u) * Math.min(1, p.a * 3); cx.drawImage(S.smoke, p.x - sz / 2, p.y - sz / 2, sz, sz);
    }
    for (const p of P) if (p.k === 'a') {
      const u = p.a / p.l; cx.globalAlpha = u > .6 ? 1 - (u - .6) / .4 : 1; cx.fillStyle = p.c;
      cx.fillRect(p.x, p.y, p.s, p.s * (.6 + (p.sd % 1) * .8));
    }
    cx.globalCompositeOperation = 'lighter';
    if (b) for (let i = 0; i < b.N; i += 10) {
      const h = heat(b, i); if (h <= 0) continue;
      cx.globalAlpha = .17 * h * (.8 + Math.random() * .4);
      cx.drawImage(S.glow, b.ox + b.xs[i] - 95, b.oy + clamp(b.y[i], 0, b.H) - 95, 190, 190);
    }
    for (const p of P) {
      if (p.k === 'f') {
        const u = p.a / p.l, sz = p.s * (1 - u * .55);
        cx.globalAlpha = Math.pow(1 - u, .8) * .9; cx.drawImage(S.fire[Math.min(3, (u * 4) | 0)], p.x - sz / 2, p.y - sz / 2, sz, sz);
      } else if (p.k === 'k') {
        const u = p.a / p.l; cx.globalAlpha = 1 - u; cx.drawImage(S.fire[0], p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
    }
    cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
  }

  function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    step(dt); draw();
    if ((B && !B.ended) || P.length) raf = requestAnimationFrame(loop);
    else { cx.clearRect(0, 0, cv.width / dpr, cv.height / dpr); raf = 0; B = null; }
  }

  SN.burn = function () {
    return new Promise(resolve => {
      const stage = document.querySelector('.stage'), paper = $('paper');
      const sr = stage.getBoundingClientRect(), pr = paper.getBoundingClientRect();
      if (!pr.width || !pr.height || reduced()) return resolve();
      canvas(stage, sr);
      const W = pr.width, H = pr.height, STEP = 8, N = Math.ceil(W / STEP) + 1, ph = [rnd(0, 6), rnd(0, 6), rnd(0, 6)];
      const xs = Array.from({ length: N }, (_, i) => Math.min(W, i * STEP));
      const ig = Array.from({ length: 6 }, () => rnd(.04, .96) * W);
      const b = B = {
        W, H, N, xs, ph, paper, resolve, t: 0, ended: false, ox: pr.left - sr.left, oy: pr.top - sr.top,
        y: xs.map(() => H), j: xs.map(x => (.27 * Math.sin(x * .15 + ph[0]) + .2 * Math.sin(x * .37 + ph[1]) + .13 * Math.sin(x * .83 + ph[2])) * 26 + rnd(-3.5, 3.5)),
        cw: xs.map(x => 12 + 14 * sn(x * 1.7 + 40, ph)),
        ign: xs.map(x => ig.some(g => Math.abs(x - g) < 16))
      };
      $('drop').classList.add('burning');
      const ed = $('ed'); ed.contentEditable = false; $('title').readOnly = true;
      const card = document.querySelector('.card.on'); if (card) card.classList.add('scorch');
      setTimeout(() => finish(b), 7000); /* safety net if the window is hidden */
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
  };

  SN.burnReset = function () {
    const paper = $('paper'); paper.style.visibility = ''; paper.style.clipPath = '';
    $('drop').classList.remove('burning');
  };
})();
