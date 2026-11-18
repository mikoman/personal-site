// The hero network: a transit map of the career, extruded into 3D with Three.js.
// Map units: x runs east, z runs south. Every turn is 45 degrees.

import * as THREE from "three";

const canvas = document.querySelector("[data-network-canvas]");
const hero = document.querySelector("[data-hero]");
const labelLayer = document.querySelector("[data-map-labels]");

const css = getComputedStyle(document.documentElement);
const token = (name, fallback) => (css.getPropertyValue(name).trim() || fallback);

const COLORS = {};

// Read the scene colours from the CSS tokens. The tokens change with the theme.
function readColors() {
  COLORS.main = token("--l-main", "#121212");
  COLORS.net = token("--l-net", "#2457E6");
  COLORS.ai = token("--l-ai", "#E0452B");
  COLORS.web = token("--l-web", "#13945F");
  COLORS.tools = token("--l-tools", "#7A4FD8");
  COLORS.ink = token("--ink", "#121212");
  COLORS.disc = token("--disc", "#FFFFFF");
  COLORS.shadow = Number.parseFloat(token("--map-shadow", "0.13")) || 0.13;
}

readColors();

const LINES = [
  { id: "main", points: [[-16, 0], [13, 0]], trains: 2, ends: [true, true], delay: 0 },
  { id: "tools", points: [[-6, 0], [-6, -2], [-9, -5], [-13, -5]], trains: 1, ends: [false, true], delay: 0.55 },
  { id: "net", points: [[-3, 5], [0, 2], [0, -3], [2, -5], [4, -5]], trains: 1, ends: [true, false], delay: 0.7 },
  { id: "ai", points: [[6, 0], [6, -2], [9, -5], [13, -5]], trains: 1, ends: [false, true], delay: 0.85 },
  { id: "web", points: [[-6, 0], [-6, 2], [-9, 5], [-13, 5]], trains: 1, ends: [false, true], delay: 1.0 },
];

const STATIONS = [
  { id: "codetank", line: "main", at: [-12.5, 0], interchange: true },
  { id: "rockstar", line: "main", at: [-6, 0], interchange: true },
  { id: "cvwallet", line: "main", at: [0, 0], interchange: true },
  { id: "fanbase", line: "main", at: [6, 0], interchange: true },
  { id: "macosindex", line: "tools", at: [-7.5, -3.5] },
  { id: "homebrew", line: "tools", at: [-11, -5] },
  { id: "resx", line: "net", at: [4, -5] },
  { id: "agentic", line: "ai", at: [7.5, -3.5] },
  { id: "homecatalogue", line: "ai", at: [11.5, -5] },
  { id: "comfyride", line: "web", at: [-11, 5] },
];

const TUBE_RADIUS = 0.17;
const BASE_Y = TUBE_RADIUS + 0.02;
const LIFT = 1.5;
const CORNER = 0.3;
const RADIAL = 12;
// Camera angles at rest, in degrees. Polar is measured from straight down.
const REST_POLAR = 56;
const REST_AZIMUTH = -24;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function webglAvailable() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(window.WebGL2RenderingContext && probe.getContext("webgl2"));
  } catch (error) {
    return false;
  }
}

if (canvas && hero && webglAvailable()) {
  try {
    start();
  } catch (error) {
    document.documentElement.classList.remove("has-webgl");
    console.warn("Network map: WebGL start failed.", error);
  }
}

function buildPath(points) {
  const v = points.map(([x, z]) => new THREE.Vector3(x, 0, z));
  const path = new THREE.CurvePath();
  let cursor = v[0].clone();

  for (let i = 1; i < v.length; i += 1) {
    const corner = v[i];
    const isLast = i === v.length - 1;

    if (isLast) {
      path.add(new THREE.LineCurve3(cursor, corner.clone()));
      break;
    }

    const next = v[i + 1];
    const inDir = corner.clone().sub(v[i - 1]).normalize();
    const outDir = next.clone().sub(corner).normalize();
    const radius = Math.min(
      CORNER,
      corner.distanceTo(v[i - 1]) / 2,
      next.distanceTo(corner) / 2
    );
    const entry = corner.clone().addScaledVector(inDir, -radius);
    const exit = corner.clone().addScaledVector(outDir, radius);

    path.add(new THREE.LineCurve3(cursor, entry));
    path.add(new THREE.QuadraticBezierCurve3(entry, corner.clone(), exit));
    cursor = exit;
  }

  return path;
}

// Find the path parameter (0..1) nearest to a map point.
function paramAt(path, x, z) {
  const target = new THREE.Vector3(x, 0, z);
  let best = 0;
  let bestDist = Infinity;

  for (let i = 0; i <= 400; i += 1) {
    const t = i / 400;
    const d = path.getPointAt(t).distanceToSquared(target);

    if (d < bestDist) {
      bestDist = d;
      best = t;
    }
  }

  return best;
}

function start() {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfcfc8, 2.2));

  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(-10, 26, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -20;
  sun.shadow.camera.right = 20;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 80;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120),
    new THREE.ShadowMaterial({ color: 0x1a1a14, opacity: COLORS.shadow })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const lines = new Map();
  // Station pucks stand taller than the trains, so a passing train never hides a station.
  const stationGeo = {
    outer: new THREE.CylinderGeometry(0.4, 0.4, 0.72, 48),
    inner: new THREE.CylinderGeometry(0.24, 0.24, 0.74, 48),
    outerX: new THREE.CylinderGeometry(0.54, 0.54, 0.76, 48),
    innerX: new THREE.CylinderGeometry(0.34, 0.34, 0.78, 48),
  };
  const trainGeo = new THREE.CapsuleGeometry(0.27, 0.8, 6, 16);
  const trainOutlineGeo = new THREE.CapsuleGeometry(0.34, 0.8, 6, 16);
  const UP = new THREE.Vector3(0, 1, 0);

  // Points that frame the map: every line vertex, with a margin for stations and bars.
  const fitPoints = [];
  LINES.forEach((spec) => {
    spec.points.forEach(([x, z]) => {
      fitPoints.push(new THREE.Vector3(x, 0, z), new THREE.Vector3(x, 0.8, z));
      fitPoints.push(new THREE.Vector3(x + 0.7, 0, z), new THREE.Vector3(x - 0.7, 0, z));
      fitPoints.push(new THREE.Vector3(x, 0, z + 0.7), new THREE.Vector3(x, 0, z - 0.7));
    });
  });
  const fitBox = new THREE.Box2();
  const fitView = new THREE.Vector3();
  const fitFlat = new THREE.Vector2();

  LINES.forEach((spec) => {
    const group = new THREE.Group();
    const path = buildPath(spec.points);
    const length = path.getLength();
    const segments = Math.ceil(length * 10);
    const color = new THREE.Color(COLORS[spec.id]);

    const lineMat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.5,
      metalness: 0,
      emissive: color,
      emissiveIntensity: 0.18,
      transparent: true,
    });
    const inkMat = new THREE.MeshStandardMaterial({ color: COLORS.ink, roughness: 0.55, transparent: true });
    const whiteMat = new THREE.MeshStandardMaterial({ color: COLORS.disc, roughness: 0.35, transparent: true });
    const trainMat = new THREE.MeshStandardMaterial({
      color: COLORS.disc,
      emissive: COLORS.disc,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      transparent: true,
    });
    const trainOutlineMat = new THREE.MeshBasicMaterial({
      color: COLORS.ink,
      side: THREE.BackSide,
      transparent: true,
    });

    const tubeGeo = new THREE.TubeGeometry(path, segments, TUBE_RADIUS, RADIAL, false);
    const tube = new THREE.Mesh(tubeGeo, lineMat);
    tube.castShadow = true;
    tube.position.y = BASE_Y;
    group.add(tube);

    // Terminus bars and rounded caps at the line ends.
    const ends = [];
    [0, 1].forEach((side) => {
      const t = side === 0 ? 0 : 1;
      const point = path.getPointAt(t);
      const tangent = path.getTangentAt(t);
      let mesh;

      if (spec.ends[side]) {
        mesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 1.2), lineMat);
        mesh.rotation.y = Math.atan2(tangent.x, tangent.z) + Math.PI / 2;
      } else {
        mesh = new THREE.Mesh(new THREE.SphereGeometry(TUBE_RADIUS, 20, 12), lineMat);
      }

      mesh.position.set(point.x, BASE_Y, point.z);
      mesh.castShadow = true;
      mesh.userData.t = t;
      group.add(mesh);
      ends.push(mesh);
    });

    // Trains: white pills with an ink outline that ride on top of the line.
    const trains = [];
    for (let i = 0; i < spec.trains; i += 1) {
      const train = new THREE.Group();
      const body = new THREE.Mesh(trainGeo, trainMat);
      const outline = new THREE.Mesh(trainOutlineGeo, trainOutlineMat);
      body.castShadow = true;
      train.add(outline, body);
      train.userData.offset = i / spec.trains + spec.delay * 0.37;
      group.add(train);
      trains.push(train);
    }

    scene.add(group);
    lines.set(spec.id, {
      spec,
      group,
      path,
      length,
      tube,
      ends,
      trains,
      materials: [lineMat, inkMat, whiteMat, trainMat, trainOutlineMat],
      inkMat,
      whiteMat,
      trainMat,
      indexCount: tubeGeo.index.count,
      progress: 0,
      lift: 0,
      liftTarget: 0,
      fade: 1,
      fadeTarget: 1,
      stations: [],
    });
  });

  const labels = new Map();
  if (labelLayer) {
    labelLayer.querySelectorAll("[data-station]").forEach((el) => {
      labels.set(el.dataset.station, el);
    });
  }

  STATIONS.forEach((spec) => {
    const line = lines.get(spec.line);
    const big = Boolean(spec.interchange);
    const puck = new THREE.Group();
    const outer = new THREE.Mesh(big ? stationGeo.outerX : stationGeo.outer, line.inkMat);
    const inner = new THREE.Mesh(big ? stationGeo.innerX : stationGeo.inner, line.whiteMat);

    outer.castShadow = true;
    puck.add(outer, inner);
    puck.position.set(spec.at[0], big ? 0.38 : 0.36, spec.at[1]);
    puck.scale.setScalar(0.0001);
    line.group.add(puck);

    line.stations.push({
      spec,
      puck,
      t: paramAt(line.path, spec.at[0], spec.at[1]),
      label: labels.get(spec.id) || null,
      appear: 0,
    });
  });

  // State driven by pointer, scroll, and focus events.
  const state = {
    width: 1,
    height: 1,
    halfW: 10,
    halfH: 10,
    centerX: 0,
    centerY: 0,
    tilt: new THREE.Vector2(0, 0),
    tiltTarget: new THREE.Vector2(0, 0),
    scroll: 0,
    hovered: null,
    pinned: null,
    visible: true,
    startTime: performance.now(),
    elapsed: 0,
  };

  function resize() {
    const rect = hero.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const aspect = w / h;
    const wide = aspect >= 1.05;

    state.width = w;
    state.height = h;
    renderer.setSize(w, h, false);

    // Measure the map in view space with the camera at rest.
    orientCamera(REST_POLAR, REST_AZIMUTH);
    camera.updateMatrixWorld(true);
    fitBox.makeEmpty();
    fitPoints.forEach((point) => {
      fitView.copy(point).applyMatrix4(camera.matrixWorldInverse);
      fitBox.expandByPoint(fitFlat.set(fitView.x, fitView.y));
    });

    const mapW = fitBox.max.x - fitBox.min.x;
    const mapH = fitBox.max.y - fitBox.min.y;

    // Wide screens: fit the map into the space right of the hero copy.
    // Narrow screens: run the map edge to edge near the top.
    const copy = hero.querySelector(".hero-copy");
    const copyRight = wide && copy ? copy.getBoundingClientRect().right + 24 : 0;
    const free = Math.max(0.45, (w - copyRight) / w);
    const frac = wide ? free * 0.9 : 0.94;
    const targetX = wide ? ((copyRight + (w - copyRight) / 2) / w) * 2 - 1 : 0;
    const targetY = wide ? 0.1 : 0.42;

    let halfW = mapW / 2 / frac;
    let halfH = halfW / aspect;
    const minHalfH = mapH / 2 / (wide ? 0.62 : 0.34);

    if (halfH < minHalfH) {
      halfH = minHalfH;
      halfW = halfH * aspect;
    }

    state.halfW = halfW;
    state.halfH = halfH;

    // When the map draws small, show only the job labels, in a smaller size.
    if (labelLayer) {
      labelLayer.classList.toggle("is-compact", w / (2 * halfW) < 20);
    }
    state.centerX = (fitBox.min.x + fitBox.max.x) / 2 - targetX * halfW;
    state.centerY = (fitBox.min.y + fitBox.max.y) / 2 - targetY * halfH;
  }

  function orientCamera(polarDeg, azimuthDeg) {
    const polar = THREE.MathUtils.degToRad(polarDeg);
    const azimuth = THREE.MathUtils.degToRad(azimuthDeg);
    const radius = 80;

    camera.position.set(
      radius * Math.sin(polar) * Math.sin(azimuth),
      radius * Math.cos(polar),
      radius * Math.sin(polar) * Math.cos(azimuth)
    );
    camera.up.set(0, 1, 0);
    camera.lookAt(0, 0, 0);
  }

  function updateCamera() {
    const sway = reducedMotion.matches ? 0 : Math.sin(state.elapsed * 0.12) * 2.5;

    orientCamera(
      THREE.MathUtils.lerp(REST_POLAR, 18, state.scroll) - state.tilt.y * 7,
      REST_AZIMUTH + state.tilt.x * 14 + sway
    );

    camera.left = state.centerX - state.halfW;
    camera.right = state.centerX + state.halfW;
    camera.top = state.centerY + state.halfH;
    camera.bottom = state.centerY - state.halfH;
    camera.zoom = 1 + state.scroll * 0.18;
    camera.updateProjectionMatrix();
  }

  function activeLine() {
    return state.hovered || state.pinned;
  }

  function applyFocus() {
    const active = activeLine();

    lines.forEach((line, id) => {
      const isActive = active === id;
      line.liftTarget = isActive ? LIFT : 0;
      line.fadeTarget = active && !isActive ? (id === "main" ? 0.34 : 0.16) : 1;
    });
  }

  window.addEventListener("network:focus", (event) => {
    state.hovered = event.detail ? event.detail.line : null;
    applyFocus();
  });

  window.addEventListener("network:pin", (event) => {
    state.pinned = event.detail ? event.detail.line : null;
    applyFocus();
  });

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches) {
      return;
    }

    state.tiltTarget.set(
      (event.clientX / state.width) * 2 - 1,
      (event.clientY / state.height) * 2 - 1
    );
  });

  hero.addEventListener("pointerleave", () => {
    state.tiltTarget.set(0, 0);
  });

  function readScroll() {
    state.scroll = Math.min(1, Math.max(0, window.scrollY / (state.height * 0.9)));
  }

  window.addEventListener("scroll", readScroll, { passive: true });
  window.addEventListener("resize", () => {
    resize();
    readScroll();
  });

  const projected = new THREE.Vector3();

  // Offset each label from its station so it clears the lines around it.
  function labelAnchor(el) {
    const gap = el.classList.contains("is-career") ? 20 : 16;

    if (el.classList.contains("is-above")) {
      return `translate(-50%, calc(-100% - ${gap}px))`;
    }

    if (el.classList.contains("is-below")) {
      return `translate(-50%, ${gap}px)`;
    }

    if (el.classList.contains("is-below-right")) {
      return `translate(${gap}px, ${Math.round(gap * 0.5)}px)`;
    }

    if (el.classList.contains("is-above-left")) {
      return `translate(calc(-100% - ${gap}px), calc(-100% - ${Math.round(gap * 0.4)}px))`;
    }

    if (el.classList.contains("is-left")) {
      return `translate(calc(-100% - ${gap}px), -50%)`;
    }

    return `translate(${gap}px, -50%)`;
  }

  function toScreen(x, y, z, out) {
    projected.set(x, y, z).project(camera);
    out.x = (projected.x * 0.5 + 0.5) * state.width;
    out.y = (-projected.y * 0.5 + 0.5) * state.height;
    return out;
  }

  const screenA = { x: 0, y: 0 };
  const screenB = { x: 0, y: 0 };

  function placeLabels() {
    lines.forEach((line) => {
      line.stations.forEach((station) => {
        if (!station.label) {
          return;
        }

        const [sx, sz] = station.spec.at;
        const y3 = BASE_Y + line.lift + 0.3;
        const el = station.label;
        toScreen(sx, y3, sz, screenA);

        if (el.classList.contains("is-career")) {
          // Career labels run along the main line on its south side and end at their station.
          // No branch leaves a career station toward the south-west, so this side stays clear.
          // A label with "is-north" sits centred on its station, on the north side, because
          // the label of the next station east fills the south side. Centred, it stays clear
          // of the branches that leave that next station.
          toScreen(sx + 1, y3, sz, screenB);
          const dx = screenB.x - screenA.x;
          const dy = screenB.y - screenA.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          const angle = Math.atan2(uy, ux);
          const north = el.classList.contains("is-north");
          const along = north ? 0 : -14;
          const compact = labelLayer.classList.contains("is-compact");
          const side = north ? (compact ? -9 : -16) : 11;
          const ax = screenA.x + ux * along - uy * side;
          const ay = screenA.y + uy * along + ux * side;

          el.style.transform =
            `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0) rotate(${angle.toFixed(4)}rad) ` +
            (north ? "translate(-50%, -100%)" : "translateX(-100%)");
        } else {
          if (!el.dataset.anchor) {
            el.dataset.anchor = labelAnchor(el);
          }

          el.style.transform =
            `translate3d(${screenA.x.toFixed(1)}px, ${screenA.y.toFixed(1)}px, 0) ${el.dataset.anchor}`;
        }

        el.style.opacity = String(Math.min(station.appear, line.fade < 0.5 ? 0.35 : 1));
      });
    });
  }

  function smooth(current, target, rate, dt) {
    return current + (target - current) * (1 - Math.exp(-rate * dt));
  }

  let last = performance.now();
  const tangent = new THREE.Vector3();

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    state.elapsed = (now - state.startTime) / 1000;

    state.tilt.x = smooth(state.tilt.x, state.tiltTarget.x, 3, dt);
    state.tilt.y = smooth(state.tilt.y, state.tiltTarget.y, 3, dt);

    lines.forEach((line) => {
      const { spec } = line;

      // Draw the line in on load.
      if (reducedMotion.matches) {
        line.progress = 1;
      } else {
        const t = (state.elapsed - 0.15 - spec.delay) / 1.3;
        line.progress = Math.min(1, Math.max(0, 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)));
      }

      const segs = Math.floor(line.progress * (line.indexCount / (RADIAL * 6)));
      line.tube.geometry.setDrawRange(0, segs * RADIAL * 6);

      line.ends[0].visible = line.progress > 0.001;
      line.ends[1].visible = line.progress > 0.995;

      line.lift = smooth(line.lift, line.liftTarget, 6, dt);
      line.fade = smooth(line.fade, line.fadeTarget, 6, dt);
      line.group.position.y = line.lift;
      line.materials.forEach((mat) => {
        mat.opacity = line.fade;
        mat.depthWrite = line.fade > 0.6;
      });

      line.stations.forEach((station) => {
        const target = line.progress >= station.t - 0.001 ? 1 : 0;
        station.appear = reducedMotion.matches ? target : smooth(station.appear, target, 9, dt);
        const s = Math.max(0.0001, station.appear);
        station.puck.scale.set(s, s, s);
      });

      // Trains run once the line is complete.
      line.trains.forEach((train) => {
        const visible = line.progress > 0.999 && !reducedMotion.matches;
        train.visible = visible;

        if (!visible) {
          return;
        }

        const speed = 2.2 / line.length;
        const u = (train.userData.offset + state.elapsed * speed) % 1;
        const p = line.path.getPointAt(u);
        line.path.getTangentAt(u, tangent);
        // Shrink the train near each end, so it never covers a terminus bar.
        const edge = Math.min(1, u / 0.05, (1 - u) / 0.05);
        train.scale.setScalar(Math.max(0.001, edge));
        train.position.set(p.x, BASE_Y + 0.12, p.z);
        train.quaternion.setFromUnitVectors(UP, tangent);
      });
    });

    updateCamera();
    renderer.render(scene, camera);
    placeLabels();
  }

  // Recolour the scene when the theme changes: lines, ink pucks, disc cores, trains, and shadow.
  function applyTheme() {
    readColors();
    ground.material.opacity = COLORS.shadow;

    lines.forEach((line, id) => {
      const [lineMat, inkMat, whiteMat, trainMat, trainOutlineMat] = line.materials;
      lineMat.color.set(COLORS[id]);
      lineMat.emissive.set(COLORS[id]);
      inkMat.color.set(COLORS.ink);
      whiteMat.color.set(COLORS.disc);
      trainMat.color.set(COLORS.disc);
      trainMat.emissive.set(COLORS.disc);
      trainOutlineMat.color.set(COLORS.ink);
    });
  }

  new MutationObserver(applyTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

  function setRunning(run) {
    if (run) {
      last = performance.now();
      renderer.setAnimationLoop(frame);
    } else {
      renderer.setAnimationLoop(null);
    }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      state.visible = entries[0].isIntersecting;
      setRunning(state.visible && !document.hidden);
    }).observe(hero);
  }

  document.addEventListener("visibilitychange", () => {
    setRunning(state.visible && !document.hidden);
  });

  resize();
  readScroll();
  applyFocus();
  document.documentElement.classList.add("has-webgl");
  setRunning(true);
}
