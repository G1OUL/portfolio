# Hariom Upadhyay | Space portfolio

This portfolio features six GitHub projects and two ways to explore space. Switch between Earth, Venus and Mars on the homepage, or open Planet Jump to travel from Mars to Earth and Venus. Mercury is the final preview. Select Restart to travel again or press Escape to return to the portfolio.

## Preview

Open `index.html` directly or run `npx http-server . -a 127.0.0.1 -p 3000 -c-1` and visit http://127.0.0.1:3000/.

Open `/#jump` for the portfolio tour. Mars introduces Hariom and his skills, Earth links to the six projects, and Venus offers contact options. Use the top navigation to skip to any stop, or select the circular portal to fly to the next one. Each stop also has a Planet facts view.

## Editing the site

- All active HTML, CSS and JavaScript are in `index.html`. Edit the `projects` array for work samples, `descriptions` for hero text and `states` for the portal destinations.
- The page uses Google Fonts and remote media. Embedded stills and WebM portal clips provide fallbacks. The rotating globe uses native WebGL when available.

GitHub Pages can serve the repository root without a build step.

## Scroll animation

The opening section pulls back from the selected planet’s horizon to a globe whose rotation follows scroll position. Earth uses blue accents, Venus uses gold and Mars uses orange-red. The meteor shower starts as the globe recedes. Motion can be disabled with the fixed play/pause control. Reduced-motion mode skips the sticky animation.

The globes use resized Earth day, night and cloud maps, the Venus atmosphere map and the Mars surface map by [Solar System Scope](https://www.solarsystemscope.com/textures/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The shader adds lighting and an atmospheric glow.
