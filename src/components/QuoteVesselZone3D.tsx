import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Crosshair, Plus, RotateCcw } from 'lucide-react';
import {
  afterDrawSchedule,
  buildCompositeVesselGroup,
  detectSoftwareWebGL,
} from '../utils/webglHelpers';

export type VesselZoneId = 'bow-hull' | 'cargo-deck' | 'bridge' | 'engine' | 'stern';

interface ZoneMetadata {
  id: VesselZoneId;
  label: string;
  shortLabel: string;
  scopeSnippet: string;
  hitboxCenter: [number, number, number];
  hitboxSize: [number, number, number];
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
}

const VESSEL_ZONES: ZoneMetadata[] = [
  {
    id: 'bow-hull',
    label: 'Forward Hull & Bulbous Bow',
    shortLabel: 'Bow & Hull',
    scopeSnippet:
      '[Forward Hull & Bow] Requesting ultrasonic plate thickness gauging (UTM), underwater/boot-top steel inspection, and anchor/sea-chest valve servicing.',
    hitboxCenter: [0, 0.2, 6.2],
    hitboxSize: [4.2, 3.0, 6.4],
    cameraPos: [9.5, 3.2, 12.0],
    lookAt: [0, 0.2, 5.8],
  },
  {
    id: 'cargo-deck',
    label: 'Cargo Holds & Deck Piping',
    shortLabel: 'Deck & Piping',
    scopeSnippet:
      '[Cargo Deck & Piping] Requesting hatch cover/coaming inspection, cargo manifold pressure testing, crane hydraulics check, and deck preservation.',
    hitboxCenter: [0, 1.8, 1.0],
    hitboxSize: [4.4, 2.2, 7.6],
    cameraPos: [10.5, 6.5, 5.2],
    lookAt: [0, 1.8, 0.8],
  },
  {
    id: 'bridge',
    label: 'Bridge & Marine Electrical',
    shortLabel: 'Bridge & Nav',
    scopeSnippet:
      '[Bridge & Electrical] Requesting wheelhouse console troubleshooting, main/emergency switchboard inspection, mast radar/navigation cabling, and battery/UPS checks.',
    hitboxCenter: [0, 4.0, -5.6],
    hitboxSize: [4.8, 2.8, 3.4],
    cameraPos: [8.4, 5.8, -1.8],
    lookAt: [0, 3.9, -5.5],
  },
  {
    id: 'engine',
    label: 'Engine Room & Shafting',
    shortLabel: 'Engine Room',
    scopeSnippet:
      '[Engine Room & Auxiliary Machinery] Requesting main/auxiliary diesel diagnostics, cylinder liner/head overhaul, heat exchanger cleaning, and optical laser coupling alignment.',
    hitboxCenter: [0, 1.2, -5.8],
    hitboxSize: [4.0, 3.0, 4.2],
    cameraPos: [-10.2, 4.2, -2.5],
    lookAt: [0, 1.2, -5.8],
  },
  {
    id: 'stern',
    label: 'Stern Propellers & Rudder',
    shortLabel: 'Stern Gear',
    scopeSnippet:
      '[Stern Propulsion & Rudder] Requesting tailshaft withdrawal, stern tube lip-seal & cutless bearing renewal, propeller dressing/balancing, and rudder pintle clearance gauging.',
    hitboxCenter: [0, -0.5, -8.8],
    hitboxSize: [3.6, 2.4, 2.8],
    cameraPos: [-8.2, 2.0, -13.4],
    lookAt: [0, -0.5, -8.6],
  },
];

const _desiredCam = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();

interface QuoteVesselZone3DProps {
  vesselType: string;
  onAddZoneScope: (snippet: string) => void;
}

export default function QuoteVesselZone3D({
  vesselType,
  onAddZoneScope,
}: QuoteVesselZone3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedZone, setSelectedZone] = useState<VesselZoneId>('engine');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const triggerZoneFocusRef = useRef<((zoneId: VesselZoneId) => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);

  const activeZone =
    VESSEL_ZONES.find((z) => z.id === selectedZone) || VESSEL_ZONES[3];

  const handleSelectZone = (zoneId: VesselZoneId) => {
    setSelectedZone(zoneId);
    triggerZoneFocusRef.current?.(zoneId);
  };

  useEffect(() => {
    if (webglUnavailable) return;
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(220, container.clientHeight);
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.className = 'w-full h-full block';

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a14);
    scene.fog = new THREE.FogExp2(0x050a14, 0.02);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.2, 140);
    camera.position.set(14.5, 6.2, 13.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.6, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 7;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI / 2 + 0.2;

    // 3-Point Rig
    const hemi = new THREE.HemisphereLight(0x7dd3fc, 0x0f172a, 0.9);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfffaed, 2.0);
    sun.position.set(14, 20, 14);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0xd4af37, 1.1);
    rim.position.set(-14, 8, -14);
    scene.add(rim);

    // Subtle Drydock Reference Grid
    const grid = new THREE.GridHelper(28, 28, 0xd4af37, 0x1e293b);
    grid.position.y = -1.65;
    scene.add(grid);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const vesselBuild = buildCompositeVesselGroup(isSoftwareGl, maxAniso);
    scene.add(vesselBuild.group);

    // Layer 1 Proxy Hitboxes for fast raycasting + Selection Highlight Wireframe Box
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    const hitMeshes: THREE.Mesh[] = [];
    const hitGeos: THREE.BufferGeometry[] = [];
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    VESSEL_ZONES.forEach((zone) => {
      const boxGeo = new THREE.BoxGeometry(...zone.hitboxSize);
      const hitMesh = new THREE.Mesh(boxGeo, hitMat);
      hitMesh.position.set(...zone.hitboxCenter);
      hitMesh.layers.set(1);
      hitMesh.userData.zoneId = zone.id;
      scene.add(hitMesh);
      hitMeshes.push(hitMesh);
      hitGeos.push(boxGeo);
    });

    // Wireframe gold highlight box around the currently selected compartment
    const highlightGeo = new THREE.BoxGeometry(1, 1, 1);
    const highlightEdges = new THREE.EdgesGeometry(highlightGeo);
    const highlightMat = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.92,
    });
    const highlightBox = new THREE.LineSegments(highlightEdges, highlightMat);
    scene.add(highlightBox);

    const positionHighlightBox = (zone: ZoneMetadata) => {
      highlightBox.position.set(...zone.hitboxCenter);
      highlightBox.scale.set(...zone.hitboxSize);
    };
    positionHighlightBox(VESSEL_ZONES[3]);

    // On-demand render coalescer (zero idle background CPU usage!)
    let frameId = 0;
    let timerId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    const transition = {
      active: false,
      camPos: new THREE.Vector3(14.5, 6.2, 13.5),
      lookAt: new THREE.Vector3(0, 0.6, 0),
    };

    const clock = new THREE.Clock();

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const delta = Math.min(clock.getDelta(), 0.1);

        if (transition.active) {
          _desiredCam.copy(transition.camPos);
          _desiredTarget.copy(transition.lookAt);

          camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredCam.x, 7, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredCam.y, 7, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredCam.z, 7, delta);

          controls.target.x = THREE.MathUtils.damp(controls.target.x, _desiredTarget.x, 7, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _desiredTarget.y, 7, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _desiredTarget.z, 7, delta);

          if (
            camera.position.distanceTo(_desiredCam) < 0.06 &&
            controls.target.distanceTo(_desiredTarget) < 0.06
          ) {
            transition.active = false;
          } else {
            renderDirty = true;
          }
        }

        if (controls.update()) {
          renderDirty = true;
        }
        renderer.render(scene, camera);

        const finish = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) {
          afterDrawSchedule(renderer, finish, (id) => {
            timerId = id;
          });
        } else {
          finish();
        }
      });
    };

    triggerZoneFocusRef.current = (zoneId: VesselZoneId) => {
      const z = VESSEL_ZONES.find((item) => item.id === zoneId);
      if (!z) return;
      positionHighlightBox(z);
      transition.camPos.set(...z.cameraPos);
      transition.lookAt.set(...z.lookAt);
      transition.active = true;
      clock.getDelta();
      requestRender();
    };

    resetViewRef.current = () => {
      transition.camPos.set(14.5, 6.2, 13.5);
      transition.lookAt.set(0, 0.6, 0);
      transition.active = true;
      clock.getDelta();
      requestRender();
    };

    const onControlsChange = () => requestRender();
    const onControlsStart = () => {
      transition.active = false;
    };
    controls.addEventListener('change', onControlsChange);
    controls.addEventListener('start', onControlsStart);

    // Pointer click-to-select zone (distinguishes drag from click via pointerdown delta)
    let downX = 0;
    let downY = 0;
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const hitZone = hits[0].object.userData.zoneId as VesselZoneId | undefined;
        if (hitZone) {
          setSelectedZone(hitZone);
          triggerZoneFocusRef.current?.(hitZone);
        }
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(280, container.clientWidth);
      const h = Math.max(220, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', onControlsChange);
      controls.removeEventListener('start', onControlsStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      [...vesselBuild.disposables.geometries, ...hitGeos, highlightGeo, highlightEdges].forEach((g) =>
        g.dispose()
      );
      [...vesselBuild.disposables.materials, hitMat, highlightMat].forEach((m) => m.dispose());
      vesselBuild.disposables.textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, [webglUnavailable]);

  const handleAppendScope = () => {
    onAddZoneScope(activeZone.scopeSnippet);
    setAddedNotice(activeZone.shortLabel);
    window.setTimeout(() => setAddedNotice(null), 2200);
  };

  return (
    <div className="bg-slate-950 border border-white/10 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono text-pak-gold">
          <Crosshair size={14} />
          <span>Interactive 3D Zone Tagging ({vesselType})</span>
        </div>
        <button
          type="button"
          onClick={() => resetViewRef.current?.()}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] font-mono text-slate-300 transition-colors cursor-pointer"
        >
          <RotateCcw size={11} />
          <span>Reset View</span>
        </button>
      </div>

      {!webglUnavailable && (
        <div ref={containerRef} className="relative w-full h-56 sm:h-64 bg-[#050A14]">
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
          <div className="absolute bottom-2.5 left-3 px-2.5 py-1 rounded bg-[#0A1526]/95 border border-white/10 text-[11px] font-mono text-slate-300 pointer-events-none">
            Click a hull section or select a zone below
          </div>
        </div>
      )}

      {/* Accessible Zone Buttons + One-Click Add to Project Description */}
      <div className="p-4 space-y-3 border-t border-white/10 bg-[#0A1526]/50">
        <div className="flex flex-wrap gap-1.5">
          {VESSEL_ZONES.map((zone) => {
            const active = zone.id === selectedZone;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => handleSelectZone(zone.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-pak-gold text-slate-950 font-semibold'
                    : 'bg-slate-950 text-slate-300 border border-white/10 hover:border-pak-gold/50'
                }`}
              >
                {zone.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="text-xs text-slate-300 font-light leading-relaxed">
            <span className="text-pak-gold font-medium block">{activeZone.label}</span>
            <span>{activeZone.scopeSnippet}</span>
          </div>
          <button
            type="button"
            onClick={handleAppendScope}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-white/10 hover:bg-pak-gold hover:text-slate-950 text-white text-xs font-mono font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus size={13} />
            <span>{addedNotice === activeZone.shortLabel ? 'Added to Scope' : 'Add Zone to Scope'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
