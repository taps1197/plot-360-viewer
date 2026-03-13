## 360° Virtual Tour Viewer

A lightweight, static web app for viewing 360° (equirectangular) panoramas using the Pannellum JS library. The sidebar lists available scenes and the main viewer shows the currently selected panorama with basic navigation and zoom controls.

### Features

- **Multiple scenes**: Switch between predefined locations from the left sidebar.
- **Custom thumbnails**: Each scene uses its panorama as a thumbnail background.
- **Viewer controls**: Pan up/down/left/right, zoom in/out, and toggle auto-rotation.
- **Responsive layout**: Sidebar and controls work on both desktop and mobile.

### Screenshots

![Butibori Estate View](screenshots/butibori_estate.png)
*Default view: Butibori Estate*

![Avaada Super Factory View](screenshots/avaada_super_factory.png)
*Avaada Super Factory Scene*

### Project structure

- **index.html**: Base HTML page loading Pannellum and the viewer script.
- **viewer.js**: Initializes Pannellum with `tourConfig`, populates the sidebar, and wires up custom controls.
- **style.css**: Layout and styling for the sidebar, viewer area, and control overlay.
- **images/**: Expected folder containing all panorama `.jpg` files referenced in `tourConfig.scenes`.

### Getting started locally

1. **Clone the repository**

   ```bash
   git clone <your-github-repo-url> plot-360-viewer
   cd plot-360-viewer
   ```

2. **Add your images**

   - Create an `images` folder (next to `index.html` if it does not exist).
   - Place your equirectangular panorama images inside it.
   - Update `tourConfig.scenes` in `viewer.js` so each scene points to the correct file path and has a readable title.

3. **Run a simple local server**

   Many browsers block local file access, so use a small static server:

   ```bash
   # Python 3
   python -m http.server 8000
   ```

   Then open `http://localhost:8000` in your browser and click through the scenes in the sidebar.

> [!NOTE]
> The default scene is set to **Butibori Estate** to ensure immediate visibility of the premium industrial plots.

### Editing the tour

- **Default scene**: Change `default.firstScene` in `viewer.js` to the ID of the scene that should load first.
- **Adding scenes**: Add new keys under `tourConfig.scenes` with `title`, `type: "equirectangular"`, and `panorama` path.
- **Controls behavior**: Adjust zoom steps, pan steps, or auto-rotation speed in `viewer.js` if needed.

