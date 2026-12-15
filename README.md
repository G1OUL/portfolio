# Hariom Upadhyay | Space portfolio

This static portfolio presents six GitHub projects alongside an animated starfield and a floating astronaut.

## Preview

Run `docker compose -f docker-compose.base44.yml up -d --build` or `npx http-server . -a 127.0.0.1 -p 3000 -c-1` and visit http://127.0.0.1:3000/. Use HTTP so the browser can load ES modules.

## Editing the site

- Edit profile text and contact links in `index.html`.
- Edit projects and filters in `script.js`.
- Adjust typography and responsive layout in `styles.css`.
- The galaxy and astronaut are separate generated WebP images in `assets/`.
- `stars.js` animates the astronaut and Three.js starfield. Motion pauses offscreen and starts disabled if reduced motion is preferred. The page works without WebGL.
- The site includes Three.js r170 and Plus Jakarta Sans with license files.

GitHub Pages can serve the repository root without a build step.

## Scroll animation

The opening section pulls back from the horizon to a globe whose rotation follows scroll position. The meteor shower starts as the globe recedes. Motion can be disabled with the fixed play/pause control. Reduced-motion mode skips the sticky animation.

The globe in `earth.js` combines day, night and cloud textures by [Solar System Scope](https://www.solarsystemscope.com/textures/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The shader adds lighting and an atmospheric glow.
