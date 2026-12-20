// 金陵湖暮。缓存天空与山岸，逐帧绘制倒影、波光和飞鸟。
(() => {
  const canvas = document.getElementById("home-lake");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const sky = document.createElement("canvas");
  const pen = sky.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const { sin, cos, exp, PI } = Math;
  let w, h, shore, sun, night, frame, last, seed;
  let time = 0;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function disc(x, y, r, color) {
    pen.fillStyle = color;
    pen.beginPath();
    pen.arc(x, y, r, 0, 2 * PI);
    pen.fill();
  }

  function pagoda(x, y, scale) {
    pen.save();
    pen.translate(x, y);
    pen.scale(scale, scale);
    pen.fillStyle = night ? "#112438" : "#50696c";
    pen.fillRect(-0.65, -92, 1.3, 19);
    for (let i = 0; i < 7; i++) {
      const a = 16 - i * 1.25;
      const b = -10 * i;
      pen.fillRect(-a * .55, b - 10, a * 1.1, 12);
      pen.beginPath();
      pen.moveTo(-a, b - 12);
      pen.quadraticCurveTo(-a * .72, b - 8, 0, b - (i === 6 ? 21 : 16));
      pen.quadraticCurveTo(a * .72, b - 8, a, b - 12);
      pen.lineTo(a * .6, b - 8);
      pen.lineTo(-a * .6, b - 8);
      pen.fill();
      pen.save();
      pen.fillStyle = night ? "#ffd59a" : "#d7c7aa";
      for (const k of [-1, 0, 1]) pen.fillRect(k * a * .32 - .6, b - 6, 1.2, 3);
      pen.restore();
    }
    pen.restore();
  }

  function paint() {
    seed = 73;
    night = document.documentElement.classList.contains("dark");
    const ratio = Math.min(devicePixelRatio, 2, 2200 / innerWidth);
    w = sky.width = canvas.width = Math.round(innerWidth * ratio);
    h = sky.height = canvas.height = Math.round(innerHeight * ratio);
    shore = Math.round(h * .735);
    sun = w * .803;
    const sy = h * (w < h ? .31 : .39);
    const unit = Math.min(w / 660, h / 750, Math.max(w / 1120, h / 1320));
    const gradient = pen.createLinearGradient(0, 0, 0, shore);
    const colors = night ? ["#0a182d", "#203854", "#415366", "#ae8176"]
      : ["#bad4df", "#e4eeeb", "#fff1df", "#fac49b"];
    colors.forEach((color, i) => gradient.addColorStop([0,.47,.78,1][i], color));
    pen.fillStyle = gradient;
    pen.fillRect(0, 0, w, h);
    const halo = pen.createRadialGradient(sun, sy, 0, sun, sy, h * .48);
    halo.addColorStop(0, night ? "#c3deff55" : "#ffd19eff");
    halo.addColorStop(1, "#ffdab000");
    pen.fillStyle = halo;
    pen.fillRect(0, 0, w, shore);
    disc(sun, sy, 34 * unit, night ? "#fff6de" : "#fffbea");
    for (let i = 0; i < 440; i++) {
      const x = random() * w, y = random() * shore;
      if (night && y < h * .42) disc(x, y, random() * ratio * .8, "#fff6dc80");
      else {
        pen.fillStyle = night ? "#ffdbcd04" : "#fffaf012";
        pen.beginPath();
        pen.ellipse(x, y, random() * w * .12, random() * h * .004, -.04, 0, 2 * PI);
        pen.fill();
      }
    }
    const inks = night ? ["#42516a","#304560","#213b52","#132c42","#0d2236"]
      : ["#c4babb","#a4b2b5","#809da1","#598086","#345e67"];
    inks.forEach((ink, i) => {
      const base = shore - h * [.112,.077,.043,.018,0][i];
      const ridge = u => {
        const side = Math.pow(Math.abs(2 * u - 1), 1.55);
        const peak = exp(-((u - .148) ** 2) / .003);
        return base - h * (side * (.18 - .025 * i) *
          (1 + .26 * sin(23 * u + 4 * i) + .13 * cos(49 * u + i))
          + (i === 3 ? .058 * peak : 0)
          + .009 * sin(19 * u + 3 * i) + .004 * sin(89 * u + i) + .002 * cos(231 * u));
      };
      if (i === 3) pagoda(w * .148, ridge(.148) + unit * 4, unit);
      const fade = pen.createLinearGradient(0, base - .1 * h, 0, base + .02 * h);
      fade.addColorStop(0, ink);
      fade.addColorStop(1, night ? "#364659" : "#e7e5d9");
      pen.fillStyle = fade;
      pen.beginPath();
      pen.moveTo(0, shore);
      for (let x = 0; x <= w; x++) {
        const u = x / w;
        const trees = random() ** 3 * (i + 1) * ratio * .85;
        pen.lineTo(x, Math.min(shore, ridge(u) - trees));
      }
      pen.lineTo(w, shore);
      pen.fill();
    });
    // Water inherits the distant hills, with a cool wash towards the bottom edge.
    pen.save();
    pen.translate(0, shore * 2);
    pen.scale(1, -1);
    pen.drawImage(sky, 0, 2 * shore - h, w, h - shore, 0, 2 * shore - h, w, h - shore);
    pen.restore();
    const water = pen.createLinearGradient(0, shore, 0, h);
    water.addColorStop(0, night ? "#152c4380" : "#ffead399");
    water.addColorStop(1, night ? "#0a1e33ed" : "#adcbd2e8");
    pen.fillStyle = water;
    pen.fillRect(0, shore, w, h - shore);
    const mist = pen.createRadialGradient(w / 2, h * .6, 0, w / 2, h * .6, w * .43);
    mist.addColorStop(0, night ? "#15263de0" : "#fff9efec");
    mist.addColorStop(1, night ? "#15263d00" : "#fff9ef00");
    pen.fillStyle = mist;
    pen.fillRect(0, 0, w, h);
    draw();
  }

  function draw() {
    ctx.drawImage(sky, 0, 0);
    seed = 81;
    const step = Math.max(1, Math.round(h / 650));
    for (let y = shore; y < h; y += step) {
      const d = (y - shore) / (h - shore);
      const shift = (sin(y * .31 + time * 1.5) + sin(y * .09 - time)) * w * .006 * d;
      ctx.drawImage(sky, 0, y, w, step, shift, y, w, step);
    }
    for (let i = 0; i < 690; i++) {
      const d = random(), glint = i < 210;
      const x = (glint ? sun + (random() - random()) * w * (.025 + d * .16) : random() * w);
      const y = shore + d * (h - shore);
      const pulse = .5 + .5 * sin(i * 19 + time * (1 + random() * 1.6));
      ctx.globalAlpha = pulse * (glint ? .86 : .24);
      ctx.fillStyle = glint ? (night ? "#ffe2ba" : "#fffce7") : (night ? "#93c0d8" : "#faffff");
      ctx.fillRect(x + 5 * sin(time + i), y, (.002 + random() * .018) * w * (.3 + pulse), step);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = night ? "#b3c6d4" : "#465f6b";
    ctx.lineCap = "round";
    for (let i = 0; i < 7; i++) {
      const u = ((time * .012 + 1.59 - i * .028) % 1.2) - .1;
      const x = u * w, y = (.185 + Math.abs(i - 2) * .014 + .013 * sin(i * 9 + time * .4)) * h;
      const size = Math.min(w * 1.45, h) * (.007 + .003 * sin(i * 13));
      const flap = size * (.38 + .52 * sin(time * 3.3 + i * 2));
      ctx.lineWidth = Math.max(1, size * .19);
      ctx.beginPath();
      ctx.moveTo(x - size, y - flap);
      ctx.quadraticCurveTo(x - size * .4, y - size * .38, x, y);
      ctx.quadraticCurveTo(x + size * .4, y - size * .38, x + size, y - flap);
      ctx.stroke();
    }
  }

  function tick(now) {
    if (now - last >= 1000 / 24) {
      time += Math.min(now - last, 100) / 1000;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (!still.matches && !document.hidden) frame = requestAnimationFrame(tick);
  }
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("resize", paint);
  document.addEventListener("visibilitychange", resume);
  still.addEventListener("change", resume);
  paint();
  resume();
})();
