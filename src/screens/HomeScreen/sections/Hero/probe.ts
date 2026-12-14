import * as T from 'three';

// Long panels give each pin continuous highlights with dark gaps between reflections.
function reflections(renderer: T.WebGLRenderer, scene: T.Scene) {
  const booth = new T.Scene();
  booth.background = new T.Color('#242533');
  const panel = new T.PlaneGeometry();
  function strip(x: number, y: number, z: number, w: number, h: number, power: number, tint = '#fff') {
    const face = new T.Mesh(
      panel,
      new T.MeshBasicMaterial({ color: new T.Color(tint).multiplyScalar(power), side: T.DoubleSide }),
    );
    face.scale.set(w, h, 1);
    face.position.set(x, y, z);
    face.lookAt(0, 0, 0);
    booth.add(face);
  }
  strip(-5, 3, 2, 2.95, 9, 4.7);
  strip(-4.7, 1.3, 4, 0.24, 9, 3.8, '#deeeff');
  strip(-4, 1, -4, 4, 8, 2.7, '#c7daff');
  strip(0, 6, -0.5, 10, 4.2, 3.5);
  strip(5, 2, -3, 3.4, 8, 3.1, '#ffefe1');
  strip(5, 0, 1.3, 0.65, 9, 6.6);
  strip(4.5, 0, 2.45, 0.23, 7, 3.8, '#c8dfff');
  strip(1.7, -5, 1, 7, 3.7, 1.4, '#bed1ff');
  strip(-1, -1.7, 5, 7, 0.98, 1.55);
  strip(1.5, 3.9, 5, 4, 1.68, 2.5);
  strip(-5, -1, -1, 0.6, 6, 2.1, '#acc4ff');
  const filter = new T.PMREMGenerator(renderer);
  const target = filter.fromScene(booth, 0.005, 0.1, 30);
  scene.environment = target.texture;
  filter.dispose();
  panel.dispose();
  for (const light of booth.children) if (light instanceof T.Mesh) light.material.dispose();
  return target;
}

function lightStudio(scene: T.Scene, compact: boolean) {
  const key = new T.DirectionalLight('#fff8eb', 2.08);
  key.position.set(-3.3, 5.6, 3.7);
  key.castShadow = true;
  const radius = 1.48;
  Object.assign(key.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius, near: 4, far: 11 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.setScalar(compact ? 1024 : 1536);
  key.shadow.normalBias = 0.0028;
  key.shadow.bias = -0.00014;
  key.shadow.radius = 2;
  const rim = new T.DirectionalLight('#b4cfff', compact ? 1.95 : 1.72);
  rim.position.set(4, 1, -4);
  scene.add(key, rim, new T.HemisphereLight('#fffdf7', '#bcc7fb', 0.32));
  scene.environmentIntensity = 0.94;
  return key;
}

// Turn the cap, shoulder and shaft as one piece. The buried end stays
// inside the core even when a wave is at its crest.
function pin(small: boolean) {
  const radius = 0.033,
    length = 0.32;
  const profile = [
    [0.8, -length, 0.14],
    [0.8, -0.091, 0.52],
    [1, -0.078, 0.7],
    [1, -0.065, 0.8],
    [0.88, -0.062, 0.45],
    [0.88, -0.055, 0.46],
    [1, -0.052, 0.83],
    [1, 0, 1],
    [0.924, 0.383 * radius],
    [0.707, 0.707 * radius],
    [0.383, 0.924 * radius],
    [0, radius],
  ].map(([x, y, a]) => [x * radius, y, a]);
  const segments = small ? 10 : 16;
  const geometry = new T.LatheGeometry(
    profile.map(([r, y]) => new T.Vector2(r, y)),
    segments,
  );
  const colors: number[] = [];
  for (let i = 0; i <= segments; i++) for (const [, , v = 1] of profile) colors.push(v, v, v);
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  return geometry;
}

const up = new T.Vector3(0, 1, 0);
const count = 850;

function finish(color: string, metalness: number, roughness: number) {
  return new T.MeshPhysicalMaterial({
    color,
    metalness,
    roughness,
    clearcoat: 0.19,
    clearcoatRoughness: 0.12,
    vertexColors: true,
  });
}

function createProbe(root: T.Group, small: boolean) {
  const dark = finish('#20232e', 0.76, 0.25);
  const steel = finish('#d6dbe2', 0.88, 0.18);
  const green = finish('#008874', 0.55, 0.18);
  const geometry = pin(small);
  const core = new T.Mesh(new T.SphereGeometry(0.68, 40, 27), dark.clone());
  core.material.vertexColors = false;
  core.castShadow = core.receiveShadow = true;
  root.add(core);
  // A Fibonacci sphere gives each pin roughly the same surface area.
  const groups = new Map<T.MeshPhysicalMaterial, T.Vector3[]>([
    [dark, []],
    [steel, []],
    [green, []],
  ]);
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const a = i * Math.PI * (3 - Math.sqrt(5));
    const r = Math.sqrt(1 - y * y);
    const x = r * Math.cos(a),
      z = r * Math.sin(a);
    const seam = y + 0.28 * Math.sin(3 * x + 2 * z);
    groups.get(Math.abs(seam) < 0.15 ? green : seam > 0 ? steel : dark)?.push(new T.Vector3(x, y, z));
  }
  // Each material takes one draw call. Only translation changes per frame.
  const batches = Array.from(groups, ([material, points]) => {
    const mesh = new T.InstancedMesh(geometry, material, points.length);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    const matrix = new T.Matrix4(),
      rotation = new T.Quaternion();
    points.forEach((point, i) =>
      mesh.setMatrixAt(i, matrix.makeRotationFromQuaternion(rotation.setFromUnitVectors(up, point))),
    );
    root.add(mesh);
    return { mesh, points };
  });
  return {
    update(time: number, turnTime: number) {
      const t = (time * Math.PI) / 4;
      const turn = (turnTime * Math.PI) / 4;
      root.rotation.set(0.07 + 0.15 * Math.sin(turn), 0.4 * Math.cos(turn), 0.42);
      for (const { mesh, points } of batches) {
        const data = mesh.instanceMatrix.array;
        for (let i = 0; i < points.length; i++) {
          const { x, y, z } = points[i];
          const distance = 0.855 + 0.078 * Math.sin(7 * y + 3 * x + t) + 0.035 * Math.sin(8 * z - t);
          const j = i * 16 + 12;
          data[j] = distance * x;
          data[j + 1] = distance * y;
          data[j + 2] = distance * z;
        }
        mesh.instanceMatrix.needsUpdate = true;
      }
    },
    dispose() {
      for (const { mesh } of batches) {
        mesh.dispose();
        mesh.material.dispose();
      }
      core.geometry.dispose();
      core.material.dispose();
      geometry.dispose();
    },
  };
}

function bindControls(canvas: HTMLCanvasElement, swivel: T.Group, signal: AbortSignal) {
  const maxTilt = T.MathUtils.degToRad(30);
  const step = T.MathUtils.degToRad(3.5);
  let yaw = 0;
  let pitch = 0;
  let drag: { id: number; x: number; y: number; size: number; active: boolean } | undefined;
  let quietUntil = 0;
  let drift = 1;

  function turn(dx: number, dy: number) {
    yaw += dx;
    pitch = T.MathUtils.clamp(pitch + dy, -maxTilt, maxTilt);
    quietUntil = performance.now() + 180;
  }

  function release(event?: PointerEvent) {
    if (!drag || (event && event.pointerId !== drag.id)) return;
    if (canvas.hasPointerCapture(drag.id)) canvas.releasePointerCapture(drag.id);
    drag = undefined;
  }

  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary || e.button !== 0 || drag) return;
      const size = Math.min(canvas.clientHeight, canvas.clientWidth);
      if (!size) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, size, active: false };
    },
    { signal },
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.active) {
        // Leave vertical swipes to the page and ignore the small movements of a tap.
        if (e.pointerType === 'touch' ? Math.abs(dx) < Math.max(8, Math.abs(dy) * 1.3) : Math.hypot(dx, dy) < 2) return;
        // A new drag takes over at the displayed angle, even during a reset.
        pitch = swivel.rotation.x;
        yaw = swivel.rotation.y;
        drag.active = true;
      }
      turn((dx * 1.05) / drag.size, (dy * (e.pointerType === 'touch' ? 0.42 : 0.72)) / drag.size);
      drag.x = e.clientX;
      drag.y = e.clientY;
    },
    { signal },
  );
  canvas.addEventListener('pointerup', release, { signal });
  canvas.addEventListener('pointercancel', release, { signal });
  canvas.addEventListener('lostpointercapture', release, { signal });
  window.addEventListener('blur', () => release(), { signal });
  canvas.addEventListener(
    'keydown',
    (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Home') {
        // Reset by the shortest arc, even after several full turns.
        yaw = Math.round(swivel.rotation.y / (2 * Math.PI)) * 2 * Math.PI;
        pitch = 0;
      } else if (e.key === 'ArrowLeft') turn(-step, 0);
      else if (e.key === 'ArrowRight') turn(step, 0);
      else if (e.key === 'ArrowDown') turn(0, step);
      else if (e.key === 'ArrowUp') turn(0, -step);
      else return;
      e.preventDefault();
    },
    { signal },
  );

  return {
    release,
    update(now: number, dt: number) {
      // Follow the hand closely, then ease through the last few degrees without overshoot.
      const tilt = pitch - swivel.rotation.x;
      const pan = yaw - swivel.rotation.y;
      const distance = Math.hypot(tilt, pan);
      if (distance > 0) {
        const response = drag?.active ? 22 : 14;
        // Cap the speed of a long reset or a fast flick at four radians per second.
        const fraction = Math.min(1 - Math.exp(-response * dt), (4 * dt) / distance);
        swivel.rotation.set(swivel.rotation.x + tilt * fraction, swivel.rotation.y + pan * fraction, 0);
      }
      const steering = drag?.active || now < quietUntil;
      drift = T.MathUtils.damp(drift, steering ? 0.08 : 1, steering ? 18 : 3, dt);
      return drift;
    },
  };
}

export function mountProbe(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  const small = matchMedia('(pointer:coarse)').matches || innerWidth < 460;
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 18);
  camera.position.z = 6;
  const key = lightStudio(scene, small);
  let target = reflections(renderer, scene);
  const swivel = new T.Group(),
    root = new T.Group();
  scene.add(swivel);
  swivel.add(root);
  const probe = createProbe(root, small);
  const events = new AbortController();
  const { signal } = events;
  const controls = bindControls(canvas, swivel, signal);
  const start = performance.now();
  let previous = start;
  let turnTime = 0;
  let frame = 0,
    visible = true;
  function draw(now: number) {
    const t = (now - start) / 1000;
    const dt = Math.max(0, now - previous) / 1000;
    previous = now;
    // The pin waves and reflections stay on their original clock during a drag.
    turnTime += dt * controls.update(now, dt);
    probe.update(t, turnTime);
    const angle = 0.12 * Math.sin(t * 0.51);
    scene.environmentRotation.y = angle;
    key.position.set(-3.3, 5.6, 3.7).applyAxisAngle(up, angle);
    renderer.render(scene, camera);
    if (canvas.tabIndex !== 0) {
      canvas.style.opacity = '1';
      canvas.tabIndex = 0;
    }
    frame = requestAnimationFrame(draw);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(Math.max(1.5, devicePixelRatio), (small ? 740 : 1160) / Math.max(w, h));
    const width = Math.round(w * dpr),
      height = Math.round(h * dpr);
    if (canvas.width === width && canvas.height === height) return;
    renderer.setSize(width, height, false);
    camera.top = 1.045 * Math.max(1, h / w);
    camera.right = 1.045 * Math.max(1, w / h);
    camera.bottom = -camera.top;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    // Resizing clears the WebGL buffer. Repaint before the browser composites it.
    if (visible && !renderer.getContext().isContextLost()) {
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  // Keep the clock running while the canvas is offscreen, skipping only GPU work.
  const visibility = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !context.isContextLost()) frame = requestAnimationFrame(draw);
    },
    { rootMargin: '160px' },
  );
  visibility.observe(canvas);
  canvas.addEventListener(
    'webglcontextlost',
    (event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      controls.release();
      canvas.style.opacity = '0';
      canvas.tabIndex = -1;
    },
    { signal },
  );
  canvas.addEventListener(
    'webglcontextrestored',
    () => {
      // The environment texture lived only on the GPU.
      target.dispose();
      target = reflections(renderer, scene);
      resize();
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    },
    { signal },
  );
  resize();
  return () => {
    controls.release();
    events.abort();
    cancelAnimationFrame(frame);
    sizes.disconnect();
    visibility.disconnect();
    probe.dispose();
    key.shadow.dispose();
    target.dispose();
    renderer.dispose();
  };
}
