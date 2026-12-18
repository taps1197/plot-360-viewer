# 360° Virtual Tour Viewer

A static web app for viewing 360° (equirectangular) panoramas, built on [Pannellum](https://pannellum.org/). A sidebar lists the scenes; the main view shows the selected panorama with pan, zoom and auto-rotate controls, and hotspots on the panorama move you between linked scenes.

**[Live demo](https://taps1197.github.io/plot-360-viewer/)**

## What it is

The scenes are aerial 360° captures of industrial and infrastructure sites around Nagpur — the Butibori industrial estate, Mihan, the Samruddhi corridor, VCA Stadium, Mohgaon metro way, and the IIIT / NLU campus — plus a handful of stock panoramas from Unsplash used as sample content.

It is a single-page viewer with no build step and no dependencies of its own: `index.html`, `viewer.js`, `style.css`, and a folder of panoramas. Pannellum is loaded from jsDelivr.

## Features

- **16 scenes** with a scrollable, thumbnail sidebar.
- **Scene hotspots**: arrows on the panorama that link to neighbouring scenes, so the tour can be walked instead of picked from a list.
- **Controls**: pan up/down/left/right, zoom in/out, go-home, and auto-rotate toggle, in a glass control panel over the viewer.
- **Responsive**: the sidebar collapses behind a toggle on narrow screens.
- **No build, no server-side code**: any static file host will serve it.

## Run it locally

```bash
git clone https://github.com/taps1197/plot-360-viewer.git
cd plot-360-viewer
python3 -m http.server 8000
```

Open <http://localhost:8000>. Any static server works; the page needs to be served over HTTP rather than opened as a `file://` URL so the panorama images load.

## Screenshots

![Butibori Estate](screenshots/butibori_estate.png)
*Butibori Estate, the default scene*

![Avaada Super Factory](screenshots/avaada_super_factory.png)
*Avaada Super Factory*

## Project structure

```
index.html      Page shell: sidebar, viewer container, control panel; loads Pannellum and viewer.js
viewer.js       tourConfig (scenes, hotspots, defaults) plus sidebar, scene switching and control wiring
style.css       Layout, sidebar, glass control panel, hotspot and icon styles
images/         Panorama JPEGs referenced by tourConfig
screenshots/    Screenshots used in this README
```

## Editing the tour

- **Default scene**: `default.firstScene` in `viewer.js`.
- **Add a scene**: add an entry under `tourConfig.scenes` with `title`, `type: "equirectangular"` and `panorama` (path under `images/`), then add it to any hotspots that should link to it.
- **Link scenes**: `hotSpots` entries of `type: "scene"` take a `pitch`, `yaw`, `text` and the target `sceneId`.
- **Controls**: pan step, zoom step and auto-rotate speed are set in `viewer.js`.

## Notes on the images

The panoramas are stored at 4096×2048 and encoded as JPEG (quality 82), which is a sensible size for a full-screen equirectangular view without making the page slow to load. They were downsampled from the original 8192×4096 and 12000×6000 captures for the web. The `unsplash_*` scenes are stock panoramas from Unsplash used as demo content.

## License

MIT — see [LICENSE](LICENSE).
