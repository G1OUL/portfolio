import { createEarth } from "./earth.js";
import * as THREE from "three";
const sky = document.querySelector(".sky");
const canvas = document.querySelector("#stars");
const astronaut = document.querySelector(".astronaut");
const toggle = document.querySelector("#motion");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, 1, 0.2, 80);
const points = new THREE.BufferGeometry();
const positions = new Float32Array(1500 * 3);
for (let i = 0; i < positions.length; i += 3) {
  positions[i] = (Math.random() - 0.5) * 80;
  positions[i + 1] = (Math.random() - 0.5) * 50;
  positions[i + 2] = -5 - Math.random() * 44;
}
points.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const stars = new THREE.Points(
  points,
  new THREE.PointsMaterial({
    color: 0xa9ddff,
    size: 0.046,
    transparent: true,
    opacity: 0.76,
    blending: THREE.AdditiveBlending,
  }),
);
scene.add(stars);
new ResizeObserver(() => {
  camera.aspect = sky.clientWidth / sky.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(sky.clientWidth, sky.clientHeight, false);
}).observe(sky);

let x = 0,
  y = 0;
sky.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  x = e.clientX / sky.clientWidth - 0.5;
  y = e.clientY / sky.clientHeight - 0.5;
});
sky.addEventListener("pointerleave", () => {
  x = y = 0;
});

const orbit = document.querySelector("#orbit");
const intro = sky.querySelector(".intro");
const shower = document.querySelector("#shower");
const cue = sky.querySelector(".scroll");
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (n) => Math.min(1, Math.max(0, n));
let paused = preference.matches,
  time = 0,
  previous = 0,
  frame,
  earth,
  lost = false;
let progress = 0,
  visible = true;

// Stagger the trails, with a short bright head and a longer fading tail.
const meteors = Array.from({ length: 13 }, (_, i) => {
  const node = document.createElement("i");
  shower.append(node);
  return {
    node,
    offset: i * 0.381,
    startX: 0.25 + Math.random() * 1.1,
    startY: Math.random() * 0.81 - 0.12,
    speed: 0.34 + Math.random() * 0.22,
  };
});
function starfall() {
  const intensity = clamp(
    (scrollY - sky.offsetHeight * 0.94) / (sky.offsetHeight * 1.25),
  );
  shower.style.opacity = intensity;
  if (!intensity) return;
  for (const { node, offset, startX, startY, speed } of meteors) {
    const cycle = (time * speed + offset) % 1;
    const f = cycle / 0.39;
    if (f > 1) {
      node.style.opacity = 0;
      continue;
    }
    const len = Math.min(innerWidth, innerHeight) * 0.94;
    node.style.transform =
      "translate3d(" +
      (innerWidth * startX - f * len) +
      "px," +
      (innerHeight * startY + f * len * 0.55) +
      "px,0) rotate(-29deg) scaleX(" +
      (0.5 + speed) +
      ")";
    node.style.opacity = Math.min(1, f * 7, (1 - f) * 3) * 0.85;
  }
}
function scrollScene() {
  if (paused || lost) return;
  const h = sky.offsetHeight;
  const travel = orbit.offsetHeight - h;
  visible = scrollY < orbit.offsetHeight;
  progress = travel > 0 ? clamp(scrollY / travel) : 0;
  const fade = clamp(progress * 2.9);
  sky.style.setProperty("--horizon", clamp(progress / 0.12));
  sky.style.setProperty("--exit", clamp((progress - 0.79) / 0.21) * 0.88);
  intro.style.opacity = 1 - fade;
  intro.style.translate = `0 ${-fade * 12}svh`;
  intro.inert = fade === 1;
  cue.style.opacity = 1 - fade;
  cue.inert = fade === 1;
  astronaut.style.opacity = 1 - fade;
}
function animate(now) {
  frame = requestAnimationFrame(animate);
  if (now - previous < 30) return;
  time += Math.min(now - previous, 65) * 0.001;
  previous = now;
  starfall();
  if (!visible) return;
  camera.position.x += (x - camera.position.x) * 0.055;
  camera.position.y += (-y - camera.position.y) * 0.055;
  stars.rotation.z = time * 0.004 + progress * 0.18;
  earth?.update(progress, camera.aspect);
  renderer.render(scene, camera);
  canvas.style.visibility = "visible";
  astronaut.style.transform =
    "translate(" +
    -camera.position.x * 16 +
    "px," +
    (Math.sin(time * 0.76) * 9 +
      camera.position.y * 15 -
      progress * sky.offsetHeight * 0.9) +
    "px) rotate(" +
    (Math.sin(time * 0.48) * 1.35 + progress * 33) +
    "deg)";
}
function playback() {
  cancelAnimationFrame(frame);
  const enabled = !paused && !lost;
  const oldHeight = orbit.offsetHeight;
  const offset = scrollY - oldHeight;
  orbit.classList.toggle("active", enabled && !!earth);
  // Preserve the position of the content below the sticky sequence.
  if (
    offset > -innerHeight &&
    scrollY > 0 &&
    oldHeight !== orbit.offsetHeight
  ) {
    window.scrollTo({ top: orbit.offsetHeight + offset, behavior: "instant" });
  } else if (
    !enabled &&
    offset < 0 &&
    scrollY > 0 &&
    oldHeight !== orbit.offsetHeight
  ) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  toggle.setAttribute(
    "aria-label",
    paused ? "Play animation" : "Pause animation",
  );
  toggle
    .querySelector("path")
    .setAttribute("d", paused ? "M7 5v14l11-7Z" : "M9 6v12m6-12v12");
  if (enabled) {
    scrollScene();
    frame = requestAnimationFrame(animate);
  } else {
    canvas.style.visibility = "hidden";
    shower.style.opacity = 0;
    for (const el of [sky, intro, cue, astronaut]) el.removeAttribute("style");
    intro.inert = cue.inert = false;
  }
}
toggle.hidden = false;
toggle.onclick = () => {
  paused = !paused;
  playback();
};
preference.onchange = () => {
  paused = preference.matches;
  playback();
};
addEventListener("scroll", scrollScene, { passive: true });
addEventListener("resize", scrollScene);
canvas.addEventListener("webglcontextlost", () => {
  lost = true;
  toggle.hidden = true;
  playback();
});
canvas.addEventListener("webglcontextrestored", () => {
  lost = false;
  toggle.hidden = false;
  playback();
});
playback();
createEarth()
  .then((globe) => {
    earth = globe;
    scene.add(globe);
    playback();
  })
  .catch((error) => console.warn("Earth textures unavailable", error));
