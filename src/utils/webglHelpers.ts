import * as THREE from 'three';

export interface VesselModelBuildResult {
  group: THREE.Group;
  propellers: THREE.Group[];
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
}

/**
 * Probes WebGL2 renderer string to detect software rasterizers (SwiftShader, llvmpipe, WARP)
 * without relying on User-Agent strings. Used strictly to scale rendering cost safely.
 */
export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererInfo = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererInfo);
  } catch {
    return true;
  }
}

/**
 * Schedules the next frame after software-WebGL CPU rasterization finishes,
 * preventing main-thread starvation on headless or software-rendered browsers.
 */
export function afterDrawSchedule(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  registerTimerId: (id: number) => void
): void {
  try {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          registerTimerId(window.setTimeout(poll, 5));
        } else {
          if (sync) gl.deleteSync(sync);
          registerTimerId(window.setTimeout(cb, 80));
        }
      };
      registerTimerId(window.setTimeout(poll, 5));
      return;
    }
  } catch {
    // Fallback if fenceSync unavailable
  }
  registerTimerId(window.setTimeout(cb, 80));
}

export function createDeckGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#253241';
    ctx.fillRect(0, 0, 256, 256);

    // Non-skid welded plate seams
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }

    // Center safety walkway line
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 6);
  texture.anisotropy = Math.max(1, maxAnisotropy);
  return texture;
}

export function createConcreteDockTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1b2432';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle concrete slab joints
    ctx.strokeStyle = 'rgba(5, 10, 20, 0.45)';
    ctx.lineWidth = 3;
    for (let x = 0; x <= 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Subtle coping edge stripe along quay margin
    ctx.fillStyle = 'rgba(212, 175, 55, 0.48)';
    ctx.fillRect(0, 0, 14, 512);
    ctx.fillRect(498, 0, 14, 512);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 5);
  texture.anisotropy = Math.max(1, maxAnisotropy);
  return texture;
}

/**
 * Builds a multi-part commercial offshore / cargo carrier assembly (14+ distinct meshes)
 * with varied PBR roughness/metalness and zero external texture dependencies.
 */
export function buildCompositeVesselGroup(
  isSoftwareGl: boolean,
  maxAnisotropy: number
): VesselModelBuildResult {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const propellers: THREE.Group[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const deckTex = createDeckGridTexture(maxAnisotropy);
  textures.push(deckTex);

  // Calibrated PBR Material Palette (varied roughness >= 0.25 between adjacent assemblies)
  const hullRedMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x8f2226,
      roughness: 0.68,
      metalness: 0.18,
    })
  );

  const hullNavyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0d213a,
      roughness: 0.42,
      metalness: 0.32,
    })
  );

  const deckSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: deckTex,
      roughness: 0.82,
      metalness: 0.25,
    })
  );

  const superstructureWhiteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe8eef5,
      roughness: 0.36,
      metalness: 0.08,
    })
  );

  const brassPropMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 0.3,
    })
  );

  const pakCrimsonMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc8102e,
      roughness: 0.48,
      metalness: 0.2,
    })
  );

  const pipeSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.28,
      metalness: 0.84,
    })
  );

  const bridgeGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.08,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 1,
      ior: 1.52,
      thickness: 0.4,
      depthWrite: false,
    })
  );

  // 1. Lower Tapered Anti-Fouling Hull
  const lowerHullGeo = trackGeo(new THREE.BoxGeometry(4.1, 1.35, 17.8, 12, 4, 22));
  const lPos = lowerHullGeo.attributes.position;
  for (let i = 0; i < lPos.count; i++) {
    const z = lPos.getZ(i);
    const y = lPos.getY(i);
    let x = lPos.getX(i);
    if (z > 3.8) {
      const f = (z - 3.8) / 5.1;
      x *= Math.max(0.06, 1 - f * 0.82);
    }
    if (z < -4.8) {
      const f = (-z - 4.8) / 4.2;
      x *= Math.max(0.26, 1 - f * 0.56);
    }
    if (y < 0) x *= 0.84;
    lPos.setX(i, x);
  }
  lowerHullGeo.computeVertexNormals();
  const lowerHull = new THREE.Mesh(lowerHullGeo, hullRedMat);
  lowerHull.position.y = -0.68;
  lowerHull.castShadow = true;
  lowerHull.receiveShadow = true;
  lowerHull.userData.zone = 'bow-hull';
  group.add(lowerHull);

  // 2. Hydrodynamic Bulbous Bow
  const bulbousGeo = trackGeo(new THREE.SphereGeometry(0.66, 18, 16));
  bulbousGeo.scale(0.8, 0.72, 2.05);
  const bulbousBow = new THREE.Mesh(bulbousGeo, hullRedMat);
  bulbousBow.position.set(0, -0.78, 9.2);
  bulbousBow.castShadow = true;
  bulbousBow.userData.zone = 'bow-hull';
  group.add(bulbousBow);

  // 3. Upper Freeboard Navy Hull
  const upperHullGeo = trackGeo(new THREE.BoxGeometry(4.35, 1.55, 18.2, 12, 4, 22));
  const uPos = upperHullGeo.attributes.position;
  for (let i = 0; i < uPos.count; i++) {
    const z = uPos.getZ(i);
    let x = uPos.getX(i);
    if (z > 3.8) {
      const f = (z - 3.8) / 5.3;
      x *= Math.max(0.09, 1 - f * 0.78);
    }
    if (z < -4.8) {
      const f = (-z - 4.8) / 4.3;
      x *= Math.max(0.36, 1 - f * 0.46);
    }
    uPos.setX(i, x);
  }
  upperHullGeo.computeVertexNormals();
  const upperHull = new THREE.Mesh(upperHullGeo, hullNavyMat);
  upperHull.position.y = 0.76;
  upperHull.castShadow = true;
  upperHull.receiveShadow = true;
  upperHull.userData.zone = 'bow-hull';
  group.add(upperHull);

  // 4. Brushed Gold Waterline Bootstripe
  const bootstripeGeo = trackGeo(new THREE.BoxGeometry(4.38, 0.12, 18.22, 12, 1, 22));
  const bPos = bootstripeGeo.attributes.position;
  for (let i = 0; i < bPos.count; i++) {
    const z = bPos.getZ(i);
    let x = bPos.getX(i);
    if (z > 3.8) {
      const f = (z - 3.8) / 5.3;
      x *= Math.max(0.09, 1 - f * 0.78);
    }
    if (z < -4.8) {
      const f = (-z - 4.8) / 4.3;
      x *= Math.max(0.36, 1 - f * 0.46);
    }
    bPos.setX(i, x);
  }
  bootstripeGeo.computeVertexNormals();
  const bootstripe = new THREE.Mesh(bootstripeGeo, brassPropMat);
  bootstripe.position.y = 0.04;
  group.add(bootstripe);

  // 5. Textured Steel Main Cargo Deck
  const deckGeo = trackGeo(new THREE.BoxGeometry(3.9, 0.08, 16.5, 8, 1, 16));
  const dPos = deckGeo.attributes.position;
  for (let i = 0; i < dPos.count; i++) {
    const z = dPos.getZ(i);
    let x = dPos.getX(i);
    if (z > 3.8) {
      const f = (z - 3.8) / 4.8;
      x *= Math.max(0.15, 1 - f * 0.72);
    }
    if (z < -4.8) {
      const f = (-z - 4.8) / 3.8;
      x *= Math.max(0.45, 1 - f * 0.4);
    }
    dPos.setX(i, x);
  }
  deckGeo.computeVertexNormals();
  const deck = new THREE.Mesh(deckGeo, deckSteelMat);
  deck.position.y = 1.56;
  deck.receiveShadow = true;
  deck.userData.zone = 'cargo-deck';
  group.add(deck);

  // 6. Raised Forecastle Bulwark & Anchor Windlass
  const windlassGeo = trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 1.3, 12));
  windlassGeo.rotateZ(Math.PI / 2);
  const windlass = new THREE.Mesh(windlassGeo, pipeSteelMat);
  windlass.position.set(0, 1.88, 6.7);
  windlass.castShadow = true;
  group.add(windlass);

  // 7. Cargo Hold Coamings & Modular Cargo Containers / Pipe Runs
  const bayPalette = [0x991b1b, 0x075985, 0x065f46, 0x92400e];
  const bayMats = bayPalette.map((hex) =>
    trackMat(
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.58,
        metalness: 0.22,
      })
    )
  );
  const containerGeo = trackGeo(new THREE.BoxGeometry(3.1, 1.05, 1.45));
  const coamingGeo = trackGeo(new THREE.BoxGeometry(3.3, 0.14, 1.58));

  for (let idx = 0; idx < 4; idx++) {
    const bayZ = -1.6 + idx * 1.9;
    const coaming = new THREE.Mesh(coamingGeo, hullNavyMat);
    coaming.position.set(0, 1.66, bayZ);
    coaming.userData.zone = 'cargo-deck';
    group.add(coaming);

    const cargoBox = new THREE.Mesh(containerGeo, bayMats[idx % bayMats.length]);
    cargoBox.position.set(0, 2.24, bayZ);
    cargoBox.castShadow = true;
    cargoBox.receiveShadow = true;
    cargoBox.userData.zone = 'cargo-deck';
    group.add(cargoBox);
  }

  // Deck Piping Manifold Runs (Port & Starboard)
  const manifoldPipeGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 8.8, 10));
  manifoldPipeGeo.rotateX(Math.PI / 2);
  for (const side of [-1, 1]) {
    const pipe = new THREE.Mesh(manifoldPipeGeo, pipeSteelMat);
    pipe.position.set(side * 1.82, 1.72, 1.1);
    pipe.userData.zone = 'cargo-deck';
    group.add(pipe);
  }

  // 8. Multi-Tier Aft Bridge Superstructure & Wheelhouse
  const lowerDeckhouse = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.5, 1.5, 3.0)),
    superstructureWhiteMat
  );
  lowerDeckhouse.position.set(0, 2.34, -5.8);
  lowerDeckhouse.castShadow = true;
  lowerDeckhouse.receiveShadow = true;
  lowerDeckhouse.userData.zone = 'bridge';
  group.add(lowerDeckhouse);

  const upperDeckhouse = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.1, 1.0, 2.4)),
    superstructureWhiteMat
  );
  upperDeckhouse.position.set(0, 3.56, -5.7);
  upperDeckhouse.castShadow = true;
  upperDeckhouse.userData.zone = 'bridge';
  group.add(upperDeckhouse);

  const bridgeWings = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(4.65, 0.78, 1.5)),
    superstructureWhiteMat
  );
  bridgeWings.position.set(0, 4.38, -5.4);
  bridgeWings.castShadow = true;
  bridgeWings.userData.zone = 'bridge';
  group.add(bridgeWings);

  // Physical Glass Wheelhouse Ribbon
  const bridgeGlass = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(4.7, 0.36, 1.32)),
    bridgeGlassMat
  );
  bridgeGlass.position.set(0, 4.42, -5.36);
  bridgeGlass.renderOrder = 2;
  bridgeGlass.userData.zone = 'bridge';
  group.add(bridgeGlass);

  // Radar Mast & Satcom Dome
  const mast = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.06, 0.1, 2.1, 10)),
    superstructureWhiteMat
  );
  mast.position.set(0, 5.75, -5.4);
  mast.castShadow = true;
  group.add(mast);

  const radarBar = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.4, 0.08, 0.14)),
    superstructureWhiteMat
  );
  radarBar.position.set(0, 6.42, -5.4);
  group.add(radarBar);

  // 9. Exhaust Funnel Stack with PAK Crimson Signature Band
  const funnel = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.42, 0.54, 1.65, 16)),
    hullNavyMat
  );
  funnel.position.set(0, 4.72, -6.95);
  funnel.rotation.x = -0.1;
  funnel.castShadow = true;
  funnel.userData.zone = 'engine';
  group.add(funnel);

  const funnelBand = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.455, 0.49, 0.36, 16)),
    pakCrimsonMat
  );
  funnelBand.position.set(0, 4.95, -6.98);
  funnelBand.rotation.x = -0.1;
  group.add(funnelBand);

  // 10. Twin Stern Bronze 4-Blade Propellers & Semi-Balanced Rudders
  const hubGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.52, 12));
  hubGeo.rotateX(Math.PI / 2);
  const bladeGeo = trackGeo(new THREE.BoxGeometry(0.46, 0.14, 0.04));
  const rudderGeo = trackGeo(new THREE.BoxGeometry(0.15, 1.3, 0.95));

  for (const side of [-1, 1]) {
    const propGroup = new THREE.Group();
    propGroup.position.set(side * 0.72, -0.92, -8.55);

    const hub = new THREE.Mesh(hubGeo, brassPropMat);
    propGroup.add(hub);

    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(bladeGeo, brassPropMat);
      blade.rotation.z = (b * Math.PI) / 2 + 0.32;
      blade.translateX(0.32);
      propGroup.add(blade);
    }
    propellers.push(propGroup);
    group.add(propGroup);

    const rudder = new THREE.Mesh(rudderGeo, hullRedMat);
    rudder.position.set(side * 0.72, -0.82, -9.28);
    rudder.castShadow = true;
    rudder.userData.zone = 'stern';
    group.add(rudder);
  }

  return {
    group,
    propellers,
    disposables: { geometries, materials, textures },
  };
}
