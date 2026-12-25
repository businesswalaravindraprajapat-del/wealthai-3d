import * as THREE from 'three';

function createLabel(text, color = '#10b981') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(5,10,18,0.82)';
  ctx.beginPath();
  ctx.roundRect(8, 8, 240, 56, 18);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = '700 28px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 37);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthTest: false })
  );
  sprite.scale.set(1.5, 0.42, 1);
  return sprite;
}

function setupStage(scene, primary, accent) {
  scene.add(new THREE.AmbientLight('#cbd5e1', 0.72));
  const key = new THREE.DirectionalLight('#ffffff', 1.25);
  key.position.set(6, 9, 8);
  scene.add(key);
  const p1 = new THREE.PointLight(primary, 2.2, 24);
  p1.position.set(-6, 5, 5);
  scene.add(p1);
  const p2 = new THREE.PointLight(accent, 1.9, 24);
  p2.position.set(6, 2, -5);
  scene.add(p2);

  const grid = new THREE.GridHelper(12, 12, '#1e293b', '#0f172a');
  grid.position.y = -1.6;
  scene.add(grid);
}

function sipFutureValue(monthly, ratePct, years) {
  const r = ratePct / 100 / 12;
  const n = Math.max(1, Math.round(years * 12));
  if (r === 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

function formatINR(num) {
  const n = Math.round(num);
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  return `₹${n.toLocaleString('en-IN')}`;
}

function buildCompound(scene, config) {
  const root = new THREE.Group();
  scene.add(root);
  const bars = [];
  const count = 12;
  const baseMat = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.25, roughness: 0.3, metalness: 0.45 });
  const gainMat = new THREE.MeshStandardMaterial({ color: config.primaryColor || '#10b981', emissive: '#059669', emissiveIntensity: 0.4, roughness: 0.22, metalness: 0.55 });
  const capMat = new THREE.MeshStandardMaterial({ color: config.accentColor || '#f59e0b', emissive: '#d97706', emissiveIntensity: 0.45, roughness: 0.2, metalness: 0.7 });

  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 0.62;
    const pBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1, 0.42), baseMat);
    const gBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1, 0.42), i === count - 1 ? capMat : gainMat);
    pBar.position.set(x, -1.6, 0);
    gBar.position.set(x, -1.6, 0);
    root.add(pBar, gBar);
    bars.push({ pBar, gBar, idx: i });
  }

  const label = createLabel('Compound Peak', '#f59e0b');
  label.position.set(2.35, 2.35, 0);
  root.add(label);

  let boost = 0;

  return {
    cameraPos: [3.2, 2.8, 8.6],
    getReadout: (params) => {
      const monthly = 2000 + Math.round((params.paramA ?? 0.35) * 48000 / 1000) * 1000;
      const rate = 8 + Math.round((params.paramB ?? 0.5) * 10);
      const years = 20 + boost;
      const invested = monthly * years * 12;
      const total = sipFutureValue(monthly, rate, years);
      return `SIP ${formatINR(monthly)}/mo • ${rate}% • ${years}y → ${formatINR(total)} (Invested ${formatINR(invested)})`;
    },
    triggerAction: (action) => {
      if (action === 'boost') {
        boost = boost === 0 ? 5 : boost === 5 ? 10 : 0;
        return { readout: `Horizon switched to ${20 + boost} Years — Watch compounding skyrocket!` };
      }
      return null;
    },
    update: (t, params) => {
      const monthly = 2000 + Math.round((params.paramA ?? 0.35) * 48000 / 1000) * 1000;
      const rate = 8 + Math.round((params.paramB ?? 0.5) * 10);
      const totalYears = 20 + boost;
      const maxVal = Math.max(1, sipFutureValue(monthly, rate, totalYears));
      const scaleH = 4.6 / maxVal;

      bars.forEach((b) => {
        const y = ((b.idx + 1) / count) * totalYears;
        const inv = monthly * y * 12;
        const val = sipFutureValue(monthly, rate, y);
        const gain = Math.max(0, val - inv);
        const pH = Math.max(0.08, inv * scaleH);
        const gH = Math.max(0.04, gain * scaleH);

        b.pBar.scale.y += (pH - b.pBar.scale.y) * 0.12;
        b.pBar.position.y = -1.6 + b.pBar.scale.y / 2;

        b.gBar.scale.y += (gH - b.gBar.scale.y) * 0.12;
        b.gBar.position.y = -1.6 + b.pBar.scale.y + b.gBar.scale.y / 2;
      });
      label.position.y = -1.1 + bars[count - 1].pBar.scale.y + bars[count - 1].gBar.scale.y;
      root.rotation.y = Math.sin(t * 0.25) * 0.22;
    }
  };
}

function buildSipRace(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const earlyMat = new THREE.MeshStandardMaterial({ color: '#10b981', emissive: '#059669', emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.22 });
  const lateMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#d97706', emissiveIntensity: 0.35, metalness: 0.45, roughness: 0.25 });

  const earlyTower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 1, 24), earlyMat);
  earlyTower.position.set(-1.7, -1.6, 0);
  const lateTower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 1, 24), lateMat);
  lateTower.position.set(1.7, -1.6, 0);
  root.add(earlyTower, lateTower);

  // Decorative floating gold ring on Early winner
  const crown = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.045, 12, 64), new THREE.MeshBasicMaterial({ color: '#34d399' }));
  crown.rotation.x = Math.PI / 2;
  root.add(crown);

  const lblA = createLabel('Start Today', '#10b981');
  const lblB = createLabel('Wait 5 Years', '#f59e0b');
  lblA.position.set(-1.7, 3.0, 0);
  lblB.position.set(1.7, 1.2, 0);
  root.add(lblA, lblB);

  let delayYears = 5;

  return {
    cameraPos: [0, 2.2, 8.2],
    getReadout: (params) => {
      const monthly = 5000 + Math.round((params.paramA ?? 0.2) * 25000 / 1000) * 1000;
      const early = sipFutureValue(monthly, 12, 25);
      const late = sipFutureValue(monthly, 12, 25 - delayYears);
      return `Early (25y): ${formatINR(early)}  |  Delay ${delayYears}y: ${formatINR(late)}  |  Lost: ${formatINR(early - late)}`;
    },
    triggerAction: (action) => {
      if (action === 'delay') {
        delayYears = delayYears === 5 ? 10 : delayYears === 10 ? 3 : 5;
        return { readout: `Delay penalty set to ${delayYears} years!` };
      }
      return null;
    },
    update: (t, params) => {
      const monthly = 5000 + Math.round((params.paramA ?? 0.2) * 25000 / 1000) * 1000;
      const early = sipFutureValue(monthly, 12, 25);
      const late = sipFutureValue(monthly, 12, 25 - delayYears);
      const hEarly = 4.5;
      const hLate = Math.max(0.35, (late / early) * 4.5);

      earlyTower.scale.y += (hEarly - earlyTower.scale.y) * 0.1;
      lateTower.scale.y += (hLate - lateTower.scale.y) * 0.1;
      earlyTower.position.y = -1.6 + earlyTower.scale.y / 2;
      lateTower.position.y = -1.6 + lateTower.scale.y / 2;
      crown.position.set(-1.7, -1.6 + earlyTower.scale.y + 0.18 + Math.sin(t * 2.5) * 0.08, 0);
      lblA.position.y = -1.0 + earlyTower.scale.y;
      lblB.position.y = -1.0 + lateTower.scale.y;
      root.rotation.y = Math.sin(t * 0.3) * 0.2;
    }
  };
}

function buildInflation(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const coins = [];
  const matCash = new THREE.MeshStandardMaterial({ color: '#fb7185', emissive: '#e11d48', emissiveIntensity: 0.35, roughness: 0.25, metalness: 0.55 });
  const matInv = new THREE.MeshStandardMaterial({ color: '#10b981', emissive: '#059669', emissiveIntensity: 0.4, roughness: 0.22, metalness: 0.6 });

  for (let i = 0; i < 10; i++) {
    const x = (i - 4.5) * 0.68;
    const cashBar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1, 20), matCash);
    cashBar.position.set(x, -1.6, 0.55);
    const invBar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1, 20), matInv);
    invBar.position.set(x, -1.6, -0.55);
    root.add(cashBar, invBar);
    coins.push({ cashBar, invBar, idx: i });
  }

  const lCash = createLabel('Idle Cash', '#fb7185'); lCash.position.set(2.8, 0.4, 0.55);
  const lInv = createLabel('Invested 12%', '#10b981'); lInv.position.set(2.8, 3.2, -0.55);
  root.add(lCash, lInv);

  let infRate = 7;

  return {
    cameraPos: [1.5, 2.8, 8.8],
    getReadout: (params) => {
      const years = 10 + Math.round((params.paramA ?? 0.5) * 15);
      const realValue = 100000 / Math.pow(1 + infRate / 100, years);
      const investedReal = 100000 * Math.pow((1.12) / (1 + infRate / 100), years);
      return `₹1L Cash after ${years}y @${infRate}% inf → ${formatINR(realValue)} power  |  Invested → ${formatINR(investedReal)}`;
    },
    triggerAction: (action) => {
      if (action === 'shock') {
        infRate = infRate === 7 ? 10 : infRate === 10 ? 5 : 7;
        return { readout: `Inflation Rate set to ${infRate}% / year!` };
      }
      return null;
    },
    update: (t, params) => {
      const maxYears = 10 + Math.round((params.paramA ?? 0.5) * 15);
      coins.forEach((c) => {
        const y = ((c.idx + 1) / 10) * maxYears;
        const cashH = Math.max(0.18, 2.2 / Math.pow(1 + infRate / 100, y));
        const invH = Math.min(4.6, 1.4 * Math.pow(1.12 / (1 + infRate / 100), y));
        c.cashBar.scale.y += (cashH - c.cashBar.scale.y) * 0.12;
        c.cashBar.position.y = -1.6 + c.cashBar.scale.y / 2;
        c.invBar.scale.y += (invH - c.invBar.scale.y) * 0.12;
        c.invBar.position.y = -1.6 + c.invBar.scale.y / 2;
      });
      root.rotation.y = Math.sin(t * 0.25) * 0.24;
    }
  };
}

function buildPortfolio(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 32, 32),
    new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#d97706', emissiveIntensity: 0.8, metalness: 0.6, roughness: 0.18 })
  );
  root.add(core);

  const planets = [
    { name: 'Equity', color: '#10b981', radius: 1.8, speed: 0.9, weights: [30, 55, 75] },
    { name: 'Debt', color: '#38bdf8', radius: 2.55, speed: -0.65, weights: [45, 25, 10] },
    { name: 'Gold', color: '#f59e0b', radius: 3.25, speed: 0.5, weights: [15, 12, 8] },
    { name: 'Cash', color: '#a78bfa', radius: 3.9, speed: -0.4, weights: [10, 8, 7] }
  ].map((p) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(p.radius, 0.018, 12, 96), new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.35 }));
    ring.rotation.x = Math.PI / 2;
    root.add(ring);

    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), new THREE.MeshStandardMaterial({ color: p.color, emissive: p.color, emissiveIntensity: 0.4, roughness: 0.25 }));
    const lbl = createLabel(p.name, p.color);
    lbl.scale.set(0.95, 0.28, 1);
    lbl.position.y = 0.58;
    mesh.add(lbl);
    root.add(mesh);
    return { ...p, mesh };
  });

  let profile = 1; // 0=Safe, 1=Balanced, 2=Aggressive
  const labels = ['Safe (30/45/15/10)', 'Balanced (55/25/12/8)', 'Aggressive (75/10/8/7)'];

  return {
    cameraPos: [0, 4.2, 8.2],
    getReadout: () => `Profile: ${labels[profile]} — Equity / Debt / Gold / Cash`,
    triggerAction: (action) => {
      if (action === 'profile') {
        profile = (profile + 1) % 3;
        return { readout: `Switched to ${labels[profile]}` };
      }
      return null;
    },
    update: (t, params) => {
      const sp = params.speed ?? 1;
      core.rotation.y = t * 0.6;
      planets.forEach((p, idx) => {
        const ang = t * p.speed * sp + idx * 1.5;
        p.mesh.position.set(Math.cos(ang) * p.radius, Math.sin(t + idx) * 0.14, Math.sin(ang) * p.radius);
        const targetScale = 0.65 + p.weights[profile] / 55;
        p.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      });
    }
  };
}

function buildAiFunnel(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const stages = [
    { y: 2.0, r: 2.1, color: '#38bdf8', text: 'SEO Traffic' },
    { y: 1.0, r: 1.7, color: '#a78bfa', text: 'AI Content' },
    { y: 0.0, r: 1.32, color: '#10b981', text: 'Leads / Readers' },
    { y: -1.0, r: 0.95, color: '#f59e0b', text: 'Ads & Sponsors' }
  ];

  stages.forEach((st) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(st.r, 0.12, 18, 64),
      new THREE.MeshStandardMaterial({ color: st.color, emissive: st.color, emissiveIntensity: 0.45, roughness: 0.2, metalness: 0.6 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = st.y;
    root.add(ring);

    const lbl = createLabel(st.text, st.color);
    lbl.position.set(st.r + 1.05, st.y, 0);
    lbl.scale.set(1.25, 0.36, 1);
    root.add(lbl);
  });

  const count = 80;
  const pos = new Float32Array(count * 3);
  const meta = [];
  for (let i = 0; i < count; i++) {
    meta.push({ phase: Math.random(), ang: Math.random() * Math.PI * 2 });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#fde047', size: 0.14, transparent: true, opacity: 0.95 }));
  root.add(particles);

  let boost = 1;

  return {
    cameraPos: [1.5, 1.8, 8.6],
    getReadout: (params) => {
      const visitors = Math.round((10000 + (params.paramA ?? 0.4) * 90000) * boost);
      const estRevenue = Math.round((visitors / 1000) * 650);
      return `${visitors.toLocaleString('en-IN')} mo views → Est. RPM Potential: ${formatINR(estRevenue)}/mo`;
    },
    triggerAction: (action) => {
      if (action === 'automate') {
        boost = boost === 1 ? 2 : boost === 2 ? 3 : 1;
        return { readout: `AI Automation Leverage set to ${boost}x output!` };
      }
      return null;
    },
    update: (t, params) => {
      const sp = (params.speed ?? 1) * (0.35 + boost * 0.16);
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        const m = meta[i];
        const u = (t * sp + m.phase) % 1;
        const y = 2.4 - u * 4.0;
        const r = 2.0 * (1 - u * 0.56);
        const a = m.ang + t * 1.4;
        arr[i * 3] = Math.cos(a) * r;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = Math.sin(a) * r;
      }
      geo.attributes.position.needsUpdate = true;
      root.rotation.y = Math.sin(t * 0.25) * 0.2;
    }
  };
}

function buildDebt(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const items = [
    { name: 'Card 36%', h: 4.2, color: '#fb7185' },
    { name: 'Pers. 14%', h: 2.9, color: '#f59e0b' },
    { name: 'Car 9%', h: 2.0, color: '#38bdf8' },
    { name: 'Edu 8%', h: 1.5, color: '#10b981' }
  ];

  const bars = items.map((it, idx) => {
    const x = (idx - 1.5) * 1.45;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1, 0.95),
      new THREE.MeshStandardMaterial({ color: it.color, emissive: it.color, emissiveIntensity: 0.35, roughness: 0.25, metalness: 0.5 })
    );
    mesh.position.set(x, -1.6, 0);
    const lbl = createLabel(it.name, it.color);
    lbl.position.set(x, 0, 0);
    lbl.scale.set(1.05, 0.3, 1);
    root.add(mesh, lbl);
    return { ...it, mesh, lbl };
  });

  let attackStep = 0;

  return {
    cameraPos: [0, 2.2, 8.2],
    getReadout: () => {
      const msgs = [
        'Unpaid Balances — 36% Credit Card grows fastest!',
        'Avalanche Step 1: Crushing 36% Card saves huge interest!',
        'Avalanche Step 2: Clearing 14% Personal Loan next!',
        'Debt-Free Trajectory: Redirect EMI into SIP Wealth!'
      ];
      return msgs[attackStep];
    },
    triggerAction: (action) => {
      if (action === 'attack') {
        attackStep = (attackStep + 1) % 4;
        return { readout: `Avalanche Attack Phase ${attackStep}/3 activated!` };
      }
      return null;
    },
    update: (t) => {
      bars.forEach((b, idx) => {
        let factor = 1;
        if (attackStep >= 1 && idx === 0) factor = 0.22;
        if (attackStep >= 2 && idx === 1) factor = 0.25;
        if (attackStep >= 3 && idx >= 2) factor = 0.2;
        const h = b.h * factor;
        b.mesh.scale.y += (h - b.mesh.scale.y) * 0.1;
        b.mesh.position.y = -1.6 + b.mesh.scale.y / 2;
        b.lbl.position.y = -1.1 + b.mesh.scale.y;
      });
      root.rotation.y = Math.sin(t * 0.25) * 0.22;
    }
  };
}

export function createFinanceScene(scene, modelType, config = {}) {
  setupStage(scene, config.primaryColor || '#10b981', config.accentColor || '#f59e0b');
  switch (modelType) {
    case 'compound': return buildCompound(scene, config);
    case 'sip_race': return buildSipRace(scene, config);
    case 'inflation': return buildInflation(scene, config);
    case 'portfolio': return buildPortfolio(scene, config);
    case 'ai_funnel': return buildAiFunnel(scene, config);
    case 'debt':
    default:
      return buildDebt(scene, config);
  }
}
