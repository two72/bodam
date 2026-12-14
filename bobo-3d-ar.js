import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { USDZExporter } from "three/addons/exporters/USDZExporter.js";

const MODEL_VER = "?v=2";
let resolvedModelBasePromise = null;

async function resolveModelBasePath() {
  if (resolvedModelBasePromise) return resolvedModelBasePromise;
  resolvedModelBasePromise = (async () => {
    for (const base of ["./models", "./assets/models"]) {
      try {
        const res = await fetch(`${base}/bobo-meta.json${MODEL_VER}`);
        if (res.ok) return base;
      } catch {
        // try next candidate path
      }
    }
    return "./assets/models";
  })();
  return resolvedModelBasePromise;
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const DEFAULT_META = {
  leftEye: [-0.0271, 0.0974, 0.0541],
  rightEye: [0.0223, 0.0966, 0.0568],
  bounds: { min: [-0.085, 0, -0.08], max: [0.084, 0.22, 0.08] }
};

// Shared cached assets so 3D Studio and Live Camera AR reuse loaded GLB & masks cleanly
let sharedAssetsPromise = null;
let generatedUsdzUrl = null;

async function loadSharedAssets() {
  if (sharedAssetsPromise) return sharedAssetsPromise;

  sharedAssetsPromise = (async () => {
    const base = await resolveModelBasePath();
    const modelUrl = `${base}/bobo-lantern.glb${MODEL_VER}`;
    const metaUrl = `${base}/bobo-meta.json${MODEL_VER}`;
    const bodyMaskUrl = `${base}/body-emissive-mask.png${MODEL_VER}`;
    const eyeMaskUrl = `${base}/eye-emissive-mask.png${MODEL_VER}`;

    const mv = $("#boboModelViewer");
    if (mv && mv.getAttribute("src") !== modelUrl) {
      mv.setAttribute("src", modelUrl);
    }

    const gltfLoader = new GLTFLoader();
    const texLoader = new THREE.TextureLoader();

    const loadTex = (url) =>
      new Promise((resolve, reject) => {
        texLoader.load(
          url,
          (tex) => {
            tex.flipY = false;
            tex.colorSpace = THREE.NoColorSpace;
            tex.needsUpdate = true;
            resolve(tex);
          },
          undefined,
          reject
        );
      });

    const loadGlb = () =>
      new Promise((resolve, reject) => {
        gltfLoader.load(modelUrl, resolve, undefined, reject);
      });

    const [meta, gltf, bodyMask, eyeMask] = await Promise.all([
      fetch(metaUrl).then((r) => (r.ok ? r.json() : DEFAULT_META)).catch(() => DEFAULT_META),
      loadGlb(),
      loadTex(bodyMaskUrl),
      loadTex(eyeMaskUrl)
    ]);

    return { meta, gltf, bodyMask, eyeMask };
  })();

  return sharedAssetsPromise;
}

// Soft radial contact shadow texture generated procedurally (no extra network file)
function createSoftShadowTexture(colorRgba = "rgba(38, 24, 15,") {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  g.addColorStop(0, `${colorRgba} 0.42)`);
  g.addColorStop(0.55, `${colorRgba} 0.16)`);
  g.addColorStop(1, `${colorRgba} 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// Volumetric optical light beam cone shader material (smooth Fresnel & axial falloff)
function createBeamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(0xffe89e) },
      uOpacity: { value: 0.38 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      void main() {
        // vUv.y = 1 at eye apex, 0 at far cone end
        float axial = pow(clamp(vUv.y, 0.0, 1.0), 1.75) * smoothstep(1.0, 0.92, vUv.y);
        float edge = pow(abs(dot(normalize(vNormalW), normalize(vViewDir))), 1.35);
        float alpha = axial * edge * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `
  });
}

// Create a Bobo Lantern 3D assembly with independent BODY LIGHT & EYE FLASHLIGHT uniforms, SpotLights, and beams
function createBoboAssembly(assets, options = {}) {
  const { withSpotLights = true } = options;
  const root = new THREE.Group();
  root.name = "BoboLanternRig";

  const modelClone = assets.gltf.scene.clone(true);

  const uniforms = {
    uBodyMask: { value: assets.bodyMask },
    uEyeMask: { value: assets.eyeMask },
    uBodyIntensity: { value: 0.65 },
    uEyeIntensity: { value: 1.5 },
    uBodyColor: { value: new THREE.Color(0xffb84d) },
    uEyeColor: { value: new THREE.Color(0xfff1a8) }
  };

  modelClone.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = true;
    child.receiveShadow = true;

    const mat = child.material.clone();
    mat.envMapIntensity = 0.85;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uBodyMask = uniforms.uBodyMask;
      shader.uniforms.uEyeMask = uniforms.uEyeMask;
      shader.uniforms.uBodyIntensity = uniforms.uBodyIntensity;
      shader.uniforms.uEyeIntensity = uniforms.uEyeIntensity;
      shader.uniforms.uBodyColor = uniforms.uBodyColor;
      shader.uniforms.uEyeColor = uniforms.uEyeColor;

      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
          uniform sampler2D uBodyMask;
          uniform sampler2D uEyeMask;
          uniform float uBodyIntensity;
          uniform float uEyeIntensity;
          uniform vec3 uBodyColor;
          uniform vec3 uEyeColor;`
        )
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
          #ifdef USE_MAP
            float boboBodyMask = texture2D(uBodyMask, vMapUv).r;
            float boboEyeMask  = texture2D(uEyeMask, vMapUv).r;
            totalEmissiveRadiance += uBodyColor * boboBodyMask * uBodyIntensity;
            totalEmissiveRadiance += uEyeColor  * boboEyeMask  * uEyeIntensity;
          #endif`
        );
    };
    mat.customProgramCacheKey = () => "bobo-dual-emissive-v1";
    child.material = mat;
  });

  root.add(modelClone);

  // Soft contact shadow directly under owl feet
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.22),
    new THREE.MeshBasicMaterial({
      map: createSoftShadowTexture("rgba(42, 26, 16,"),
      transparent: true,
      depthWrite: false,
      opacity: 0.75
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.0008;
  root.add(contactShadow);

  // Warm body floor-bounce halo (reacts to BODY LIGHT)
  const bodyGlowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.44),
    new THREE.MeshBasicMaterial({
      map: createSoftShadowTexture("rgba(255, 196, 86,"),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.28
    })
  );
  bodyGlowDisc.rotation.x = -Math.PI / 2;
  bodyGlowDisc.position.y = 0.0014;
  root.add(bodyGlowDisc);

  // BODY LIGHT real 3D PointLight (positioned gently near lower belly so floor & body glow without washing out upper walnut handle)
  const bodyLight = new THREE.PointLight(0xffbd59, 0.35, 0.72, 2.0);
  bodyLight.position.set(0, 0.042, 0.065);
  root.add(bodyLight);

  // EYE FLASHLIGHT dual articulated pivots at exact left & right eye coordinates
  const leftPos = assets.meta.leftEye || DEFAULT_META.leftEye;
  const rightPos = assets.meta.rightEye || DEFAULT_META.rightEye;
  const beamMat = createBeamMaterial();
  const eyePivots = [];
  const eyeSpots = [];

  [leftPos, rightPos].forEach((pos) => {
    const pivot = new THREE.Group();
    pivot.position.set(pos[0], pos[1], pos[2] + 0.004);

    // Volumetric cone pointing forward along +Z
    const coneLen = 0.34;
    const coneGeo = new THREE.ConeGeometry(0.088, coneLen, 28, 1, true);
    // Align apex to origin (0,0,0) and extend along +Z
    coneGeo.translate(0, -coneLen / 2, 0);
    coneGeo.rotateX(-Math.PI / 2);
    const beamMesh = new THREE.Mesh(coneGeo, beamMat);
    pivot.add(beamMesh);

    if (withSpotLights) {
      const spot = new THREE.SpotLight(0xfff0b3, 1.35, 1.4, 0.44, 0.78, 1.5);
      spot.position.set(0, 0, 0);
      spot.castShadow = false;
      const target = new THREE.Object3D();
      target.position.set(0, 0, 0.55);
      pivot.add(target);
      spot.target = target;
      pivot.add(spot);
      eyeSpots.push(spot);
    }

    root.add(pivot);
    eyePivots.push(pivot);
  });

  function applyLightingState({ bodyOn, bodyBrightness, eyeOn, eyeBrightness, eyeAngle, isNight, eyeColorMode = "yellow" }) {
    const bNorm = bodyOn ? Math.max(0, Math.min(1, bodyBrightness / 100)) : 0;
    const eNorm = eyeOn ? Math.max(0, Math.min(1, eyeBrightness / 100)) : 0;
    const nightBoost = isNight ? 1.45 : 1.0;

    const isWhiteLight = eyeColorMode === "white";
    uniforms.uEyeColor.value.setHex(isWhiteLight ? 0xf2f7ff : 0xfff1a8);
    beamMat.uniforms.uColor.value.setHex(isWhiteLight ? 0xddeaff : 0xffe89e);
    eyeSpots.forEach((s) => s.color.setHex(isWhiteLight ? 0xf0f6ff : 0xfff0b3));

    uniforms.uBodyIntensity.value = bNorm * 0.92 * nightBoost;
    uniforms.uEyeIntensity.value = eNorm * 2.1 * nightBoost;

    bodyLight.intensity = bNorm * (isNight ? 1.15 : 0.48);
    bodyGlowDisc.material.opacity = bNorm * (isNight ? 0.52 : 0.22);

    const rad = THREE.MathUtils.degToRad(eyeAngle);
    eyePivots.forEach((p) => {
      // +angle tilts beam downward (+rotation.x turns +Z toward -Y)
      p.rotation.x = rad;
      p.visible = eNorm > 0.01;
    });

    beamMat.uniforms.uOpacity.value = eNorm * (isNight ? 0.48 : 0.24);
    eyeSpots.forEach((s) => {
      s.intensity = eNorm * (isNight ? 2.4 : 1.15);
    });
  }

  return { root, applyLightingState, contactShadow };
}

// ============================================================
// STEP 2, 4, 5: 3D STUDIO CONTROLLER
// ============================================================
const studioState = {
  initialized: false,
  open: false,
  ambience: "warm",
  level: 2,
  bodyOn: true,
  bodyBrightness: 65,
  eyeOn: true,
  eyeBrightness: 85,
  eyeAngle: 15,
  eyeColorMode: "yellow"
};

let studioCtx = null;

function formatEyeAngleText(deg) {
  if (deg < -8) return `위쪽 ${deg}° (간접등)`;
  if (deg <= 8) return `정면 ${deg > 0 ? "+" + deg : deg}° (직진)`;
  if (deg <= 24) return `아래쪽 +${deg}° (무드·수면)`;
  return `바닥 +${deg}° (집중 조명)`;
}

function getCameraPresets() {
  return {
    front: { pos: new THREE.Vector3(0, 0.13, 0.44), target: new THREE.Vector3(0, 0.105, 0) },
    semi: { pos: new THREE.Vector3(0.28, 0.15, 0.35), target: new THREE.Vector3(0, 0.105, 0) },
    side: { pos: new THREE.Vector3(0.43, 0.13, 0.02), target: new THREE.Vector3(0, 0.105, 0) },
    back: { pos: new THREE.Vector3(0, 0.14, -0.44), target: new THREE.Vector3(0, 0.105, 0) },
    top: { pos: new THREE.Vector3(0, 0.44, 0.18), target: new THREE.Vector3(0, 0.10, 0) },
    reset: { pos: new THREE.Vector3(0.14, 0.145, 0.42), target: new THREE.Vector3(0, 0.105, 0) }
  };
}

async function init3dStudio() {
  if (studioState.initialized) return;
  const wrap = $("#bobo3dCanvasWrap");
  const loading = $("#bobo3dLoading");
  const loadingText = $("#bobo3dLoadingText");
  if (!wrap) return;

  studioState.initialized = true;
  if (loading) loading.hidden = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf7f2ea);

  const width = Math.max(300, wrap.clientWidth);
  const height = Math.max(300, wrap.clientHeight);
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.02, 10);
  camera.position.set(0.22, 0.145, 0.37);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  wrap.innerHTML = "";
  wrap.appendChild(renderer.domElement);

  // Neutral cozy studio environment reflection
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  // Studio Lights
  const hemiLight = new THREE.HemisphereLight(0xfff9ef, 0xd8cab8, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff7ea, 1.45);
  keyLight.position.set(0.55, 0.95, 0.65);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.1;
  keyLight.shadow.camera.far = 2.6;
  keyLight.shadow.camera.left = -0.35;
  keyLight.shadow.camera.right = 0.35;
  keyLight.shadow.camera.top = 0.35;
  keyLight.shadow.camera.bottom = -0.35;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.radius = 4;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xf6e6d0, 0.48);
  fillLight.position.set(-0.6, 0.45, -0.4);
  scene.add(fillLight);

  // Studio Floor Plane (receives shadows & eye/body light pools)
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xf4eee4,
    roughness: 0.92,
    metalness: 0.0
  });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.6, 64), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  scene.add(floor);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.95;
  controls.enablePan = false;
  controls.minDistance = 0.24;
  controls.maxDistance = 0.92;
  controls.minPolarAngle = 0.16;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.target.set(0, 0.105, 0);
  controls.update();

  let camTween = null;

  studioCtx = {
    scene,
    camera,
    renderer,
    controls,
    hemiLight,
    keyLight,
    fillLight,
    floorMat,
    bobo: null,
    setCameraPreset(key) {
      const preset = getCameraPresets()[key];
      if (!preset) return;
      camTween = {
        startPos: camera.position.clone(),
        endPos: preset.pos.clone(),
        startTarget: controls.target.clone(),
        endTarget: preset.target.clone(),
        t: 0
      };
    },
    resize() {
      if (!wrap.clientWidth || !wrap.clientHeight) return;
      camera.aspect = wrap.clientWidth / wrap.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    },
    syncAll() {
      const isNight = studioState.ambience === "night";
      const viewport = $("#bobo3dViewport");
      if (viewport) viewport.dataset.ambience = studioState.ambience;

      scene.background.setHex(isNight ? 0x201814 : 0xf7f2ea);
      floorMat.color.setHex(isNight ? 0x2a201a : 0xf4eee4);
      hemiLight.intensity = isNight ? 0.22 : 0.95;
      keyLight.intensity = isNight ? 0.34 : 1.45;
      fillLight.intensity = isNight ? 0.14 : 0.48;
      renderer.toneMappingExposure = isNight ? 1.15 : 1.06;

      if (studioCtx.bobo) {
        studioCtx.bobo.applyLightingState({
          bodyOn: studioState.bodyOn,
          bodyBrightness: studioState.bodyBrightness,
          eyeOn: studioState.eyeOn,
          eyeBrightness: studioState.eyeBrightness,
          eyeAngle: studioState.eyeAngle,
          isNight,
          eyeColorMode: studioState.eyeColorMode
        });
      }
    }
  };

  controls.addEventListener("start", () => {
    camTween = null;
  });

  // Render loop (only renders when modal is open to save battery)
  function animate() {
    requestAnimationFrame(animate);
    if (!studioState.open) return;

    if (camTween) {
      camTween.t = Math.min(1, camTween.t + 0.075);
      const ease = 1 - Math.pow(1 - camTween.t, 3);
      camera.position.lerpVectors(camTween.startPos, camTween.endPos, ease);
      controls.target.lerpVectors(camTween.startTarget, camTween.endTarget, ease);
      if (camTween.t >= 1) camTween = null;
    }

    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    if (studioState.open && studioCtx) studioCtx.resize();
  });

  try {
    const assets = await loadSharedAssets();
    const bobo = createBoboAssembly(assets, { withSpotLights: true });
    scene.add(bobo.root);
    studioCtx.bobo = bobo;
    studioCtx.syncAll();
    if (loading) loading.hidden = true;
  } catch (err) {
    console.error("[3D STUDIO] Model load failed:", err);
    if (loadingText) {
      loadingText.textContent = "3D 모델을 불러오지 못했습니다. 새로고침 후 다시 시도해 주세요.";
    }
  }
}

function syncStudioControlsUI() {
  const bodyBtn = $("#studioBodyToggle");
  if (bodyBtn) {
    bodyBtn.classList.toggle("is-on", studioState.bodyOn);
    bodyBtn.setAttribute("aria-checked", String(studioState.bodyOn));
    const lbl = $(".bobo-toggle__label", bodyBtn);
    if (lbl) lbl.textContent = studioState.bodyOn ? "ON" : "OFF";
  }
  const eyeBtn = $("#studioEyeToggle");
  if (eyeBtn) {
    eyeBtn.classList.toggle("is-on", studioState.eyeOn);
    eyeBtn.setAttribute("aria-checked", String(studioState.eyeOn));
    const lbl = $(".bobo-toggle__label", eyeBtn);
    if (lbl) lbl.textContent = studioState.eyeOn ? "ON" : "OFF";
  }

  const bVal = $("#studioBodyBrightnessVal");
  if (bVal) bVal.textContent = `${studioState.bodyBrightness}%`;
  const eVal = $("#studioEyeBrightnessVal");
  if (eVal) eVal.textContent = `${studioState.eyeBrightness}%`;
  const aVal = $("#studioEyeAngleVal");
  if (aVal) aVal.textContent = formatEyeAngleText(studioState.eyeAngle);

  const aSlider = $("#studioEyeAngle");
  if (aSlider) aSlider.value = String(studioState.eyeAngle);

  $$("[data-eye-angle]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.eyeAngle) === studioState.eyeAngle);
  });

  $$("[data-studio-env]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.studioEnv === studioState.ambience);
  });

  $$("[data-studio-level]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.studioLevel) === studioState.level);
  });

  $$("[data-studio-light-color]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.studioLightColor === studioState.eyeColorMode);
  });

  const hudSvg = $("#studioHudSvg");
  const hudCap = $("#studioHudCaption");
  if (hudSvg) {
    const lit = studioState.level > 0 && studioState.eyeOn;
    const isWhite = studioState.eyeColorMode === "white";
    const glowFill = isWhite ? "#EAF3FF" : "#FFEFA8";
    const coneFill = isWhite ? "rgba(218, 236, 255, 0.45)" : "rgba(255, 226, 130, 0.48)";
    hudSvg.innerHTML = `
      <g transform="translate(52, 43)">
        <circle cx="0" cy="0" r="24" fill="#F2ECE2" stroke="#8C7463" stroke-width="1.5"/>
        <g transform="rotate(${studioState.eyeAngle})">
          ${lit ? `<polygon points="10,-11 54,-22 54,22 10,11" fill="${coneFill}"/>` : ""}
          <circle cx="3" cy="0" r="15" fill="${lit ? glowFill : "#E2DBD0"}" stroke="#A69484" stroke-width="1.2"/>
          <path d="M-12,-4 A16,16 0 0,1 14,-11 L16,0 L-12,0 Z" fill="#6D4B38" opacity="0.88"/>
        </g>
      </g>
    `;
  }
  if (hudCap) {
    hudCap.textContent = `눈꺼풀 틸트 ${studioState.eyeAngle > 0 ? "+" + studioState.eyeAngle : studioState.eyeAngle}°`;
  }

  if (studioCtx) studioCtx.syncAll();
}

const expModalState = {
  open: false,
  tab: "3d"
};

function setExpTab(tab) {
  const nextTab = tab === "ar" ? "ar" : "3d";
  expModalState.tab = nextTab;

  const tab3d = $("#expTab3d");
  const tabAr = $("#expTabAr");
  const pane3d = $("#expPane3d");
  const paneAr = $("#expPaneAr");

  if (tab3d) {
    tab3d.classList.toggle("is-active", nextTab === "3d");
    tab3d.setAttribute("aria-selected", nextTab === "3d" ? "true" : "false");
  }
  if (tabAr) {
    tabAr.classList.toggle("is-active", nextTab === "ar");
    tabAr.setAttribute("aria-selected", nextTab === "ar" ? "true" : "false");
  }
  if (pane3d) pane3d.hidden = nextTab !== "3d";
  if (paneAr) paneAr.hidden = nextTab !== "ar";

  if (nextTab === "3d") {
    stopCameraStream();
    init3dStudio().then(() => {
      requestAnimationFrame(() => {
        if (studioCtx) {
          studioCtx.resize();
          studioCtx.syncAll();
        }
      });
    });
  } else {
    setArMode(arExpState.mode || "native");
  }
}

function openExperienceModal(initialTab = "3d", initialArMode = "native") {
  const productModal = $("#productModal");
  if (productModal) productModal.hidden = true;

  const modal = $("#boboExpModal");
  if (!modal) return;
  modal.hidden = false;
  expModalState.open = true;
  studioState.open = true;
  arExpState.mode = initialArMode;
  document.body.style.overflow = "hidden";

  setExpTab(initialTab);
}

function closeExperienceModal() {
  stopCameraStream();
  const modal = $("#boboExpModal");
  if (modal) modal.hidden = true;
  expModalState.open = false;
  studioState.open = false;
  arExpState.open = false;
  document.body.style.overflow = "";
}

function open3dStudio() {
  openExperienceModal("3d");
}

function close3dStudio() {
  closeExperienceModal();
}

// ============================================================
// STEP 3: AR EXPERIENCE CONTROLLER (Native AR + Live Camera AR)
// ============================================================
const arExpState = {
  open: false,
  mode: "native", // "native" | "camera"
  stream: null,
  placed: false,
  posX: 0,
  posY: -0.09,
  posZ: -0.45,
  rotDeg: 0,
  scalePct: 100,
  bodyOn: true,
  eyeOn: true,
  dragging: false
};

let camArCtx = null;

async function prepareIosUsdzIfNeeded() {
  const mv = $("#boboModelViewer");
  if (!mv || generatedUsdzUrl) return;
  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!isIos) return;

  try {
    const assets = await loadSharedAssets();
    const exporter = new USDZExporter();
    const usdzBytes = await exporter.parseAsync(assets.gltf.scene);
    const blob = new Blob([usdzBytes], { type: "model/vnd.usdz+zip" });
    generatedUsdzUrl = URL.createObjectURL(blob);
    mv.setAttribute("ios-src", generatedUsdzUrl);
  } catch (err) {
    console.warn("[AR] Client-side USDZ export skipped:", err);
  }
}

async function detectArEnvironment() {
  const titleEl = $("#boboArEnvTitle");
  const descEl = $("#boboArEnvDesc");
  const triggerBtn = $("#arTriggerNativeBtn");
  const mv = $("#boboModelViewer");
  if (!titleEl || !descEl) return;

  const ua = navigator.userAgent;
  const isAndroid = /Android/i.test(ua);
  const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isMobile = isAndroid || isIos;
  const isSecure = window.isSecureContext;

  let webxrSupported = false;
  if (navigator.xr && typeof navigator.xr.isSessionSupported === "function") {
    try {
      webxrSupported = await navigator.xr.isSessionSupported("immersive-ar");
    } catch {
      webxrSupported = false;
    }
  }

  if (!isSecure) {
    titleEl.textContent = "HTTPS 보안 연결 필요 안내";
    descEl.textContent = "실제 스마트폰 카메라 AR(WebXR · Scene Viewer · Quick Look)은 HTTPS 환경에서 정상 동작합니다. 현재 환경에서는 아래 3D 뷰어나 3D STUDIO를 이용하실 수 있습니다.";
    if (triggerBtn) triggerBtn.textContent = "📷 네이티브 AR 실행 (HTTPS 권장)";
    return;
  }

  if (isIos) {
    titleEl.textContent = "iPhone / iPad — iOS AR Quick Look 지원";
    descEl.textContent = "네이티브 AR 실행 버튼을 누르면 Apple AR Quick Look으로 실제 공간에 보보 랜턴(22cm 실측 크기)을 배치할 수 있습니다.";
    if (triggerBtn) triggerBtn.textContent = "📷 iOS AR Quick Look 실행";
  } else if (isAndroid) {
    titleEl.textContent = webxrSupported
      ? "Android — WebXR & Google Scene Viewer 지원"
      : "Android — Google Scene Viewer AR 지원";
    descEl.textContent = "네이티브 AR 실행 버튼을 누르면 카메라로 바닥·책상을 인식해 보보 랜턴을 실제 크기로 배치할 수 있습니다.";
    if (triggerBtn) triggerBtn.textContent = "📷 Android AR 공간 배치 실행";
  } else {
    titleEl.textContent = "PC 브라우저 감지 — 스마트폰에서 네이티브 AR 지원";
    descEl.textContent = "PC 환경에서는 Google Scene Viewer / iOS Quick Look이 지원되지 않습니다. 아래 3D 모델 회전 확인, '웹 카메라 실시간 공간 배치'(웹캠 보유 시), 또는 '3D STUDIO'를 이용하세요.";
    if (triggerBtn) triggerBtn.textContent = "📱 모바일 전용 AR (현재 PC 환경)";
  }

  if (mv && isMobile) {
    prepareIosUsdzIfNeeded();
  }
}

function stopCameraStream() {
  if (arExpState.stream) {
    arExpState.stream.getTracks().forEach((t) => t.stop());
    arExpState.stream = null;
  }
  const video = $("#boboCamVideo");
  if (video) video.srcObject = null;
}

function showCameraFallback(title, desc) {
  const fb = $("#boboCamFallback");
  const fbTitle = $("#boboCamFallbackTitle");
  const fbDesc = $("#boboCamFallbackDesc");
  const reticle = $("#boboCamReticle");
  const statusEl = $("#boboCamStatusText");
  if (fbTitle) fbTitle.textContent = title;
  if (fbDesc) fbDesc.textContent = desc;
  if (fb) fb.hidden = false;
  if (reticle) reticle.hidden = true;
  if (statusEl) statusEl.textContent = title;
}

async function ensureCameraWebgl() {
  if (camArCtx) return camArCtx;
  const wrap = $("#boboCamWebglWrap");
  if (!wrap) return null;

  const scene = new THREE.Scene();
  const w = Math.max(300, wrap.clientWidth);
  const h = Math.max(300, wrap.clientHeight);
  const camera = new THREE.PerspectiveCamera(42, w / h, 0.05, 20);
  camera.position.set(0, 0.14, 0.42);
  camera.lookAt(0, 0.05, -0.45);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  wrap.innerHTML = "";
  wrap.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  scene.add(new THREE.HemisphereLight(0xfffaf0, 0xcabca9, 1.05));
  const dir = new THREE.DirectionalLight(0xfff6e5, 1.35);
  dir.position.set(0.6, 1.2, 0.7);
  scene.add(dir);

  const assets = await loadSharedAssets();
  const bobo = createBoboAssembly(assets, { withSpotLights: false });
  bobo.root.visible = false;
  scene.add(bobo.root);

  const raycaster = new THREE.Raycaster();
  const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.11); // virtual table/floor plane at y = -0.11

  camArCtx = {
    scene,
    camera,
    renderer,
    bobo,
    raycaster,
    groundPlane,
    resize() {
      if (!wrap.clientWidth || !wrap.clientHeight) return;
      camera.aspect = wrap.clientWidth / wrap.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    },
    syncBobo() {
      bobo.root.visible = arExpState.placed;
      bobo.root.position.set(arExpState.posX, arExpState.posY, arExpState.posZ);
      bobo.root.rotation.y = THREE.MathUtils.degToRad(arExpState.rotDeg);
      const s = arExpState.scalePct / 100;
      bobo.root.scale.set(s, s, s);
      bobo.applyLightingState({
        bodyOn: arExpState.bodyOn,
        bodyBrightness: 70,
        eyeOn: arExpState.eyeOn,
        eyeBrightness: 90,
        eyeAngle: 15,
        isNight: false
      });
    },
    projectClientToPlane(clientX, clientY) {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, hit)) {
        return {
          x: THREE.MathUtils.clamp(hit.x, -0.35, 0.35),
          y: -0.11,
          z: THREE.MathUtils.clamp(hit.z, -1.1, -0.18)
        };
      }
      return { x: 0, y: -0.11, z: -0.45 };
    }
  };

  function tick() {
    requestAnimationFrame(tick);
    if (!arExpState.open || arExpState.mode !== "camera") return;
    renderer.render(scene, camera);
  }
  tick();

  window.addEventListener("resize", () => {
    if (arExpState.open && arExpState.mode === "camera" && camArCtx) {
      camArCtx.resize();
    }
  });

  return camArCtx;
}

let camReqSeq = 0;

function getUserMediaWithTimeout(constraints, timeoutMs = 5500) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      const err = new Error("Camera permission or device initialization timed out");
      err.name = "TimeoutError";
      reject(err);
    }, timeoutMs);

    navigator.mediaDevices
      .getUserMedia(constraints)
      .then((stream) => {
        clearTimeout(timer);
        if (settled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        settled = true;
        resolve(stream);
      })
      .catch((err) => {
        clearTimeout(timer);
        if (settled) return;
        settled = true;
        reject(err);
      });
  });
}

async function startLiveCameraAr() {
  const myReq = ++camReqSeq;
  const fb = $("#boboCamFallback");
  const statusEl = $("#boboCamStatusText");
  const reticle = $("#boboCamReticle");
  if (fb) fb.hidden = true;
  if (statusEl) statusEl.textContent = "카메라 연결 및 권한 확인 중... (최대 5초)";

  if (!window.isSecureContext) {
    showCameraFallback(
      "HTTPS 환경이 필요합니다",
      "웹 브라우저는 보안 정책상 HTTPS(또는 localhost) 환경에서만 카메라 접근을 허용합니다. 3D STUDIO에서 보보 랜턴을 자유롭게 조작해 보세요."
    );
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showCameraFallback(
      "카메라 API 미지원 브라우저",
      "현재 브라우저에서는 실시간 카메라 접근을 지원하지 않습니다. 스마트폰의 최신 Chrome/Safari 또는 3D STUDIO를 이용해 주세요."
    );
    return;
  }

  try {
    stopCameraStream();
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const primaryConstraints = isMobile
      ? { video: { facingMode: { ideal: "environment" } }, audio: false }
      : { video: true, audio: false };

    let stream;
    try {
      stream = await getUserMediaWithTimeout(primaryConstraints, 5500);
    } catch (firstErr) {
      if (isMobile && firstErr.name !== "NotAllowedError" && firstErr.name !== "TimeoutError") {
        stream = await getUserMediaWithTimeout({ video: true, audio: false }, 4000);
      } else {
        throw firstErr;
      }
    }

    if (myReq !== camReqSeq || !arExpState.open || arExpState.mode !== "camera") {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }

    arExpState.stream = stream;
    const video = $("#boboCamVideo");
    if (video) {
      video.srcObject = stream;
      video.play().catch(() => {});
    }

    if (statusEl) statusEl.textContent = "카메라 연결됨 · 3D 모델 준비 중...";
    try {
      const ctx = await ensureCameraWebgl();
      if (myReq !== camReqSeq) return;
      if (ctx) {
        ctx.resize();
        ctx.syncBobo();
      }
    } catch (modelErr) {
      if (myReq !== camReqSeq) return;
      console.error("[AR Camera] 3D model load failed:", modelErr);
      showCameraFallback(
        "3D 모델 파일을 불러오지 못했습니다",
        "카메라는 연결되었지만 보보 랜턴 3D 모델(assets/models/bobo-lantern.glb)을 찾을 수 없습니다. 서버에 assets/models 폴더가 올라가 있는지 확인해 주세요."
      );
      return;
    }

    if (reticle) reticle.hidden = arExpState.placed;
    if (statusEl) {
      statusEl.textContent = arExpState.placed
        ? "배치 완료 · 드래그로 위치 이동, 하단 슬라이더로 회전·크기 조절"
        : "카메라 연결됨 · 배치할 바닥이나 책상을 터치해 제품을 놓으세요";
    }
  } catch (err) {
    if (myReq !== camReqSeq) return;
    console.warn("[AR Camera] Error:", err);
    if (err.name === "TimeoutError") {
      showCameraFallback(
        "카메라 권한 응답이 없습니다",
        "현재 내장 미리보기 창이나 브라우저에서 카메라 권한 팝업이 차단되어 연결이 지연되고 있습니다. 일반 Chrome · Edge · Safari 브라우저에서 열거나 아래 '3D STUDIO에서 체험하기'를 이용해 주세요."
      );
    } else if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
      showCameraFallback(
        "카메라 접근 권한이 거부되었습니다",
        "브라우저 주소창의 카메라 아이콘 또는 기기 설정에서 카메라 권한을 허용한 뒤 다시 시도해 주세요. 권한 없이도 3D STUDIO에서 제품을 체험할 수 있습니다."
      );
    } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
      showCameraFallback(
        "연결된 카메라를 찾을 수 없습니다",
        "현재 기기에 사용 가능한 카메라가 감지되지 않았습니다. 스마트폰에서 접속하거나 3D STUDIO로 제품을 확인해 보세요."
      );
    } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
      showCameraFallback(
        "카메라가 다른 앱에서 사용 중입니다",
        "다른 프로그램이나 탭에서 카메라를 사용 중인지 확인한 뒤 다시 시도해 주세요."
      );
    } else {
      showCameraFallback(
        "카메라를 시작할 수 없습니다",
        `카메라 장치에 접근하지 못했습니다 (${err.name || "UnknownError"}). 3D STUDIO로 전환해 3D 모델을 조작해 보세요.`
      );
    }
  }
}

function setArMode(mode) {
  arExpState.mode = mode;
  const nativePane = $("#boboArNativePane");
  const cameraPane = $("#boboArCameraPane");
  const tabNative = $("#arTabNative");
  const tabCamera = $("#arTabCamera");

  if (nativePane) nativePane.hidden = mode !== "native";
  if (cameraPane) cameraPane.hidden = mode !== "camera";
  if (tabNative) {
    tabNative.classList.toggle("is-active", mode === "native");
    tabNative.setAttribute("aria-selected", String(mode === "native"));
  }
  if (tabCamera) {
    tabCamera.classList.toggle("is-active", mode === "camera");
    tabCamera.setAttribute("aria-selected", String(mode === "camera"));
  }

  if (mode === "camera") {
    startLiveCameraAr();
  } else {
    stopCameraStream();
    detectArEnvironment();
  }
}

function openArExperience(initialMode = "native") {
  openExperienceModal("ar", initialMode);
}

function closeArExperience() {
  closeExperienceModal();
}

// ============================================================
// EVENT WIRING
// ============================================================
function bindEvents() {
  // Open triggers (Product Modal + Top Navigation)
  $("#modal3dArBtn")?.addEventListener("click", () => openExperienceModal("3d"));

  $$("[data-open-3d-studio]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mobileNav = $("#mobileNav");
      if (mobileNav) mobileNav.hidden = true;
      openExperienceModal("3d");
    });
  });

  $$("[data-open-ar-exp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mobileNav = $("#mobileNav");
      if (mobileNav) mobileNav.hidden = true;
      openExperienceModal("ar", "native");
    });
  });

  // Unified Modal Close & 3D / AR Tabs
  $("#boboExpCloseBtn")?.addEventListener("click", closeExperienceModal);
  $("#boboExpModal")?.addEventListener("click", (e) => {
    if (e.target === $("#boboExpModal")) closeExperienceModal();
  });
  $$("[data-exp-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setExpTab(btn.dataset.expTab));
  });

  // 3D STUDIO Ambience & Camera Presets
  $$("[data-studio-env]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.ambience = btn.dataset.studioEnv;
      syncStudioControlsUI();
    });
  });

  $$("[data-cam-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-cam-view]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (studioCtx) studioCtx.setCameraPreset(btn.dataset.camView);
    });
  });

  // 3D STUDIO BODY LIGHT controls
  $("#studioBodyToggle")?.addEventListener("click", () => {
    studioState.bodyOn = !studioState.bodyOn;
    if (studioState.bodyOn && studioState.bodyBrightness === 0) {
      studioState.bodyBrightness = 65;
      const sl = $("#studioBodyBrightness");
      if (sl) sl.value = "65";
    }
    syncStudioControlsUI();
  });

  $("#studioBodyBrightness")?.addEventListener("input", (e) => {
    studioState.bodyBrightness = Number(e.target.value);
    studioState.bodyOn = studioState.bodyBrightness > 0;
    syncStudioControlsUI();
  });

  // 3D STUDIO EYE FLASHLIGHT controls
  $("#studioEyeToggle")?.addEventListener("click", () => {
    studioState.eyeOn = !studioState.eyeOn;
    if (studioState.eyeOn && studioState.eyeBrightness === 0) {
      studioState.eyeBrightness = 85;
      const sl = $("#studioEyeBrightness");
      if (sl) sl.value = "85";
    }
    syncStudioControlsUI();
  });

  $("#studioEyeBrightness")?.addEventListener("input", (e) => {
    studioState.eyeBrightness = Number(e.target.value);
    studioState.eyeOn = studioState.eyeBrightness > 0;
    syncStudioControlsUI();
  });

  $("#studioEyeAngle")?.addEventListener("input", (e) => {
    studioState.eyeAngle = Number(e.target.value);
    if (!studioState.eyeOn) {
      studioState.eyeOn = true;
      if (studioState.eyeBrightness === 0) studioState.eyeBrightness = 85;
    }
    syncStudioControlsUI();
  });

  $$("[data-eye-angle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.eyeAngle = Number(btn.dataset.eyeAngle);
      studioState.eyeOn = true;
      if (studioState.level === 0) studioState.level = 2;
      if (studioState.eyeBrightness === 0) studioState.eyeBrightness = 85;
      syncStudioControlsUI();
    });
  });

  $$("[data-studio-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lvl = Number(btn.dataset.studioLevel);
      studioState.level = lvl;
      if (lvl === 0) {
        studioState.bodyOn = false;
        studioState.eyeOn = false;
        studioState.bodyBrightness = 0;
        studioState.eyeBrightness = 0;
      } else {
        const map = { 1: [32, 42], 2: [65, 85], 3: [95, 100] };
        const [bVal, eVal] = map[lvl] || [65, 85];
        studioState.bodyOn = true;
        studioState.eyeOn = true;
        studioState.bodyBrightness = bVal;
        studioState.eyeBrightness = eVal;
      }
      syncStudioControlsUI();
    });
  });

  $$("[data-studio-light-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.eyeColorMode = btn.dataset.studioLightColor === "white" ? "white" : "yellow";
      if (studioState.level === 0) {
        studioState.level = 2;
        studioState.bodyOn = true;
        studioState.eyeOn = true;
        studioState.bodyBrightness = 65;
        studioState.eyeBrightness = 85;
      }
      syncStudioControlsUI();
    });
  });

  // AR EXPERIENCE Switch & Tabs
  $("#arFallbackStudioBtn")?.addEventListener("click", () => setExpTab("3d"));
  $("#boboCamToStudioBtn")?.addEventListener("click", () => setExpTab("3d"));

  $$("[data-ar-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setArMode(btn.dataset.arMode));
  });

  $("#arSwitchCameraBtn")?.addEventListener("click", () => setArMode("camera"));
  $("#boboCamRetryBtn")?.addEventListener("click", startLiveCameraAr);

  // Native AR launch trigger
  $("#arTriggerNativeBtn")?.addEventListener("click", () => {
    const mv = $("#boboModelViewer");
    if (mv && mv.canActivateAR) {
      mv.activateAR();
    } else {
      const desc = $("#boboArEnvDesc");
      if (desc) {
        desc.textContent =
          "현재 기기/브라우저는 네이티브 AR(Scene Viewer · AR Quick Look · WebXR)을 지원하지 않습니다. '웹 카메라 실시간 배치' 또는 '3D STUDIO'를 이용해 주세요.";
      }
    }
  });

  // Live Camera AR Tap-to-place & Drag-to-move
  const camStage = $("#boboCamArStage");
  if (camStage) {
    camStage.addEventListener("pointerdown", (e) => {
      if (!arExpState.stream || !camArCtx || e.target.closest(".bobo-cam-fallback")) return;
      arExpState.dragging = true;
      const pt = camArCtx.projectClientToPlane(e.clientX, e.clientY);
      arExpState.placed = true;
      arExpState.posX = pt.x;
      arExpState.posY = pt.y;
      arExpState.posZ = pt.z;
      camArCtx.syncBobo();
      const reticle = $("#boboCamReticle");
      if (reticle) reticle.hidden = true;
      const statusEl = $("#boboCamStatusText");
      if (statusEl) statusEl.textContent = "제품 배치 완료 · 드래그로 이동, 하단에서 회전·크기·조명 조절";
    });

    camStage.addEventListener("pointermove", (e) => {
      if (!arExpState.dragging || !arExpState.placed || !camArCtx) return;
      const pt = camArCtx.projectClientToPlane(e.clientX, e.clientY);
      arExpState.posX = pt.x;
      arExpState.posY = pt.y;
      arExpState.posZ = pt.z;
      camArCtx.syncBobo();
    });

    const endDrag = () => {
      arExpState.dragging = false;
    };
    camStage.addEventListener("pointerup", endDrag);
    camStage.addEventListener("pointercancel", endDrag);
  }

  // Live Camera AR controls (Rotate, Scale, Lights, Remove, Reset)
  $("#arCamRotSlider")?.addEventListener("input", (e) => {
    arExpState.rotDeg = Number(e.target.value);
    const el = $("#arCamRotVal");
    if (el) el.textContent = `${arExpState.rotDeg}°`;
    if (camArCtx) camArCtx.syncBobo();
  });

  $("#arCamScaleSlider")?.addEventListener("input", (e) => {
    arExpState.scalePct = Number(e.target.value);
    const el = $("#arCamScaleVal");
    if (el) el.textContent = `${arExpState.scalePct}%`;
    if (camArCtx) camArCtx.syncBobo();
  });

  $("#arCamBodyLightBtn")?.addEventListener("click", (e) => {
    arExpState.bodyOn = !arExpState.bodyOn;
    e.currentTarget.classList.toggle("is-active", arExpState.bodyOn);
    if (camArCtx) camArCtx.syncBobo();
  });

  $("#arCamEyeLightBtn")?.addEventListener("click", (e) => {
    arExpState.eyeOn = !arExpState.eyeOn;
    e.currentTarget.classList.toggle("is-active", arExpState.eyeOn);
    if (camArCtx) camArCtx.syncBobo();
  });

  $("#arCamRemoveBtn")?.addEventListener("click", () => {
    arExpState.placed = false;
    if (camArCtx) camArCtx.syncBobo();
    const reticle = $("#boboCamReticle");
    if (reticle && arExpState.stream) reticle.hidden = false;
    const statusEl = $("#boboCamStatusText");
    if (statusEl) statusEl.textContent = "제품을 제거했습니다 · 화면을 터치해 다시 배치하세요";
  });

  $("#arCamResetBtn")?.addEventListener("click", () => {
    arExpState.placed = true;
    arExpState.posX = 0;
    arExpState.posY = -0.11;
    arExpState.posZ = -0.45;
    arExpState.rotDeg = 0;
    arExpState.scalePct = 100;
    const rSl = $("#arCamRotSlider");
    if (rSl) rSl.value = "0";
    const sSl = $("#arCamScaleSlider");
    if (sSl) sSl.value = "100";
    const rVal = $("#arCamRotVal");
    if (rVal) rVal.textContent = "0°";
    const sVal = $("#arCamScaleVal");
    if (sVal) sVal.textContent = "100%";
    const reticle = $("#boboCamReticle");
    if (reticle) reticle.hidden = true;
    if (camArCtx) camArCtx.syncBobo();
    const statusEl = $("#boboCamStatusText");
    if (statusEl) statusEl.textContent = "위치 · 회전 · 크기를 초기화했습니다";
  });

  // Escape key closes experience modal
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (expModalState.open) closeExperienceModal();
  });
}

bindEvents();
syncStudioControlsUI();
if (new URLSearchParams(window.location.search).get("open") === "3d") {
  open3dStudio();
}
resolveModelBasePath().then((base) => {
  const mv = $("#boboModelViewer");
  const modelUrl = `${base}/bobo-lantern.glb${MODEL_VER}`;
  if (mv && mv.getAttribute("src") !== modelUrl) {
    mv.setAttribute("src", modelUrl);
  }
});
