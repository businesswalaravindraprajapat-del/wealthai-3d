import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Play, Pause, RotateCcw, Sparkles, Maximize2 } from 'lucide-react';
import { createFinanceScene } from '../three/financeScenes.js';

const CONTROLS = {
  compound: {
    aEn: 'Monthly SIP', aHi: 'मासिक SIP',
    bEn: 'Return %', bHi: 'रिटर्न %',
    actions: [{ id: 'boost', labelEn: 'Cycle Horizon (20/25/30y)', labelHi: 'अवधि बदलें (20/25/30 वर्ष)' }]
  },
  sip_race: {
    aEn: 'Monthly SIP', aHi: 'मासिक SIP',
    actions: [{ id: 'delay', labelEn: 'Change Delay Penalty', labelHi: 'देरी के वर्ष बदलें' }]
  },
  inflation: {
    aEn: 'Time Horizon', aHi: 'समय (वर्ष)',
    actions: [{ id: 'shock', labelEn: 'Switch Inflation %', labelHi: 'महंगाई दर बदलें' }]
  },
  portfolio: {
    aEn: 'Orbit Speed', aHi: 'गति',
    actions: [{ id: 'profile', labelEn: 'Switch Risk Profile', labelHi: 'जोखिम प्रोफ़ाइल बदलें' }]
  },
  ai_funnel: {
    aEn: 'Traffic Scale', aHi: 'ट्रैफ़िक स्केल',
    actions: [{ id: 'automate', labelEn: 'Boost AI Leverage', labelHi: 'AI ऑटोमेशन बढ़ाएँ' }]
  },
  debt: {
    aEn: 'Speed', aHi: 'गति',
    actions: [{ id: 'attack', labelEn: 'Avalanche Attack!', labelHi: 'कर्ज़ घटाएँ (Avalanche)' }]
  }
};

export default function Finance3DViewer({ modelType = 'compound', modelConfig = {}, lang = 'en', compact = false, externalTrigger = null }) {
  const mountRef = useRef(null);
  const controllerRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const initialCamRef = useRef([3.2, 2.8, 8.6]);

  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [paramA, setParamA] = useState(0.35);
  const [paramB, setParamB] = useState(0.45);
  const [readout, setReadout] = useState('');
  const [webglError, setWebglError] = useState(false);

  const paramsRef = useRef({ speed: 1, paramA: 0.35, paramB: 0.45 });
  const playingRef = useRef(true);

  useEffect(() => {
    paramsRef.current = { speed, paramA, paramB };
    if (controllerRef.current?.getReadout) {
      setReadout(controllerRef.current.getReadout(paramsRef.current));
    }
  }, [speed, paramA, paramB]);

  useEffect(() => { playingRef.current = isPlaying; }, [isPlaying]);

  useEffect(() => {
    if (!externalTrigger || !controllerRef.current) return;
    if (typeof externalTrigger.paramA === 'number') setParamA(externalTrigger.paramA);
    if (typeof externalTrigger.paramB === 'number') setParamB(externalTrigger.paramB);
    if (externalTrigger.action) {
      const res = controllerRef.current.triggerAction?.(externalTrigger.action);
      if (res?.readout) setReadout(res.readout);
      else if (controllerRef.current.getReadout) setReadout(controllerRef.current.getReadout(paramsRef.current));
    }
  }, [externalTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    let renderer; let frameId; let disposed = false;

    try {
      const scene = new THREE.Scene();
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.minDistance = 4;
      controls.maxDistance = 16;
      controlsRef.current = controls;

      const ctrl = createFinanceScene(scene, modelType, modelConfig);
      controllerRef.current = ctrl;
      initialCamRef.current = ctrl.cameraPos || [2, 2.5, 8.5];
      camera.position.set(...initialCamRef.current);
      controls.update();
      if (ctrl.getReadout) setReadout(ctrl.getReadout(paramsRef.current));

      const ro = new ResizeObserver(() => {
        if (!container || disposed) return;
        const nw = container.clientWidth || 640;
        const nh = container.clientHeight || 420;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      });
      ro.observe(container);

      const clock = new THREE.Clock();
      let elapsed = 0;
      const animate = () => {
        if (disposed) return;
        frameId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        if (playingRef.current) elapsed += dt;
        ctrl.update(elapsed, paramsRef.current);
        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      return () => { disposed = true; cancelAnimationFrame(frameId); ro.disconnect(); controls.dispose(); renderer.dispose(); };
    } catch {
      setWebglError(true);
    }
  }, [modelType, modelConfig?.primaryColor, modelConfig?.accentColor]);

  const meta = CONTROLS[modelType] || CONTROLS.compound;
  const isHi = lang === 'hi';

  const handleAction = (id) => {
    const res = controllerRef.current?.triggerAction?.(id);
    if (controllerRef.current?.getReadout) setReadout(controllerRef.current.getReadout(paramsRef.current));
    else if (res?.readout) setReadout(res.readout);
  };

  if (webglError) {
    return <div style={{ height: 340, display: 'grid', placeItems: 'center', color: '#94a3b8' }}>3D viewer unavailable on this device.</div>;
  }

  return (
    <div className={compact ? '' : 'viewer-card'}>
      <div className={compact ? '' : 'viewer-canvas-wrap'} style={compact ? { position: 'relative', width: '100%', height: 390 } : undefined}>
        <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />
        <div className="viewer-hud-top">
          <div className="hud-pill">
            <span className="pulse-dot" />
            <span>{isHi ? '3D घुमाने के लिए ड्रैग करें • ज़ूम करें' : 'Drag to Rotate • Scroll to Zoom'}</span>
          </div>
          <div style={{ display: 'flex', gap: 6, pointerEvents: 'auto' }}>
            <button className="hud-pill" style={{ cursor: 'pointer' }} onClick={() => setIsPlaying((p) => !p)}>{isPlaying ? <Pause size={14} /> : <Play size={14} />}</button>
            <button className="hud-pill" style={{ cursor: 'pointer' }} onClick={() => { cameraRef.current?.position.set(...initialCamRef.current); controlsRef.current?.target.set(0,0,0); controlsRef.current?.update(); }}><RotateCcw size={14} /></button>
            {!compact && <button className="hud-pill" style={{ cursor: 'pointer' }} onClick={() => { const el = mountRef.current?.parentElement; document.fullscreenElement ? document.exitFullscreen?.() : el?.requestFullscreen?.(); }}><Maximize2 size={14} /></button>}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="viewer-controls-bar">
          <div className="control-group">
            {meta.actions.map((act) => (
              <button key={act.id} className="btn btn-primary btn-sm" onClick={() => handleAction(act.id)}>
                <Sparkles size={14} /> {isHi ? act.labelHi : act.labelEn}
              </button>
            ))}
          </div>
          <div className="control-group">
            <label className="slider-control">
              <span>{isHi ? meta.aHi : meta.aEn}</span>
              <input type="range" min="0" max="1" step="0.02" value={paramA} onChange={(e) => setParamA(parseFloat(e.target.value))} />
            </label>
            {meta.bEn && (
              <label className="slider-control">
                <span>{isHi ? meta.bHi : meta.bEn}</span>
                <input type="range" min="0" max="1" step="0.02" value={paramB} onChange={(e) => setParamB(parseFloat(e.target.value))} />
              </label>
            )}
            <label className="slider-control">
              <span>{isHi ? 'गति' : 'Speed'}</span>
              <input type="range" min="0.2" max="2" step="0.1" value={speed} onChange={(e) => setSpeed(parseFloat(e.target.value))} />
            </label>
          </div>
          {readout && <div className="live-readout">{readout}</div>}
        </div>
      )}
    </div>
  );
}
