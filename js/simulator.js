/* PTC Self-Regulation Simulator
   Renders a blanket with multiple wire-current paths. Clicking a fault button
   converts the affected path segments from glowing orange to matte black,
   visualising the physical current-throttling of PTC-Circ™ wire. */
(function () {
  const svg = document.getElementById('ptc-sim');
  if (!svg) return;

  const NS = 'http://www.w3.org/2000/svg';
  const W = 600, H = 360;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  // Blanket outline
  const outline = document.createElementNS(NS,'rect');
  outline.setAttribute('x', 30); outline.setAttribute('y', 30);
  outline.setAttribute('width', W-60); outline.setAttribute('height', H-60);
  outline.setAttribute('rx', 12);
  outline.setAttribute('fill', '#0d0d0d');
  outline.setAttribute('stroke', '#222'); outline.setAttribute('stroke-width','1');
  svg.appendChild(outline);

  // Fault overlay rects (hidden by default)
  const faults = {
    fold: { x: 220, y: 30, w: 90,  h: 300, label: '异常折叠区' },
    cover:{ x: 360, y: 60, w: 200, h: 220, label: '厚被覆盖区' }
  };
  Object.entries(faults).forEach(([k, f]) => {
    const r = document.createElementNS(NS,'rect');
    r.setAttribute('x', f.x); r.setAttribute('y', f.y);
    r.setAttribute('width', f.w); r.setAttribute('height', f.h);
    r.setAttribute('fill', 'rgba(255,80,30,0.06)');
    r.setAttribute('stroke', '#ff5722');
    r.setAttribute('stroke-width', '1');
    r.setAttribute('stroke-dasharray', '4 4');
    r.setAttribute('opacity', '0');
    r.setAttribute('data-fault', k);
    r.classList.add('fault-zone');
    svg.appendChild(r);

    const t = document.createElementNS(NS,'text');
    t.setAttribute('x', f.x + f.w/2); t.setAttribute('y', f.y + 18);
    t.setAttribute('fill', '#ff5722'); t.setAttribute('font-size', '10');
    t.setAttribute('font-family', 'JetBrains Mono, monospace');
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('letter-spacing', '0.15em');
    t.setAttribute('opacity', '0');
    t.setAttribute('data-fault-label', k);
    t.textContent = f.label;
    svg.appendChild(t);
  });

  // Generate serpentine wire paths (rows)
  const rows = 9;
  const margin = 60;
  const top = 60, bottom = H - 60;
  const left = margin, right = W - margin;
  const rowH = (bottom - top) / (rows - 1);

  const paths = [];
  for (let i = 0; i < rows; i++) {
    const y = top + i * rowH;
    const isLeft = i % 2 === 0;
    let d;
    if (isLeft) {
      d = `M ${left} ${y} H ${right - 10} a 10 10 0 0 1 10 10`;
    } else {
      d = `M ${right} ${y} H ${left + 10} a 10 10 0 0 0 -10 10`;
    }
    const p = document.createElementNS(NS,'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', '#FF6600');
    p.setAttribute('stroke-width', '2.4');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('filter', 'url(#glow)');
    p.dataset.y = y;
    svg.appendChild(p);
    paths.push(p);
  }

  // Glow filter
  const defs = document.createElementNS(NS,'defs');
  defs.innerHTML = `
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>`;
  svg.appendChild(defs);

  // Temperature legend
  const legend = document.createElementNS(NS,'g');
  legend.innerHTML = `
    <text x="40" y="22" fill="#777" font-size="10" font-family="JetBrains Mono" letter-spacing="2">PTC-Circ™ 实时热力图</text>
    <g transform="translate(${W-220},18)">
      <rect x="0" y="-12" width="10" height="10" fill="#FF6600"/>
      <text x="16" y="-3" fill="#ccc" font-size="10" font-family="JetBrains Mono">38°C 激活</text>
      <rect x="110" y="-12" width="10" height="10" fill="#1a1a1a" stroke="#333"/>
      <text x="126" y="-3" fill="#ccc" font-size="10" font-family="JetBrains Mono">物理自限</text>
    </g>
  `;
  svg.appendChild(legend);

  // State
  let activeFaults = new Set();

  function isEnglish() {
    return localStorage.getItem('wm_lang') === 'en';
  }

  function update() {
    paths.forEach(p => {
      const py = parseFloat(p.dataset.y);
      let throttled = false;
      activeFaults.forEach(k => {
        const f = faults[k];
        if (py >= f.y && py <= f.y + f.h) throttled = true;
      });
      p.style.transition = 'stroke .6s, filter .6s';
      if (throttled) {
        p.setAttribute('stroke', '#1a1a1a');
        p.setAttribute('filter', '');
      } else {
        p.setAttribute('stroke', '#FF6600');
        p.setAttribute('filter', 'url(#glow)');
      }
    });
    document.querySelectorAll('.fault-zone, [data-fault-label]').forEach(el => {
      const k = el.dataset.fault || el.dataset.faultLabel;
      el.setAttribute('opacity', activeFaults.has(k) ? '1' : '0');
    });

    // Update meter readouts
    const meter = document.getElementById('sim-temp');
    if (meter) {
      const target = activeFaults.size ? 38.0 : 38.0;
      meter.textContent = target.toFixed(1);
    }
    const power = document.getElementById('sim-power');
    if (power) {
      // when throttled, power draw drops
      const base = 60;
      const reduction = activeFaults.size * 22;
      power.textContent = (base - reduction).toString();
    }
    const status = document.getElementById('sim-status');
    if (status) {
      status.textContent = activeFaults.size
        ? (isEnglish() ? 'Physical Self-limiting Activated' : '物理自限温启动')
        : (isEnglish() ? 'Normal Operation' : '常态运行');
      status.style.color = activeFaults.size ? '#FF6600' : '#7ec97e';
    }
  }

  document.querySelectorAll('[data-sim-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.simToggle;
      if (activeFaults.has(k)) { activeFaults.delete(k); btn.classList.remove('is-on'); }
      else { activeFaults.add(k); btn.classList.add('is-on'); }
      update();
    });
  });

  update();
})();
