/**
 * 360° Virtual Tour Viewer
 * Powered by Pannellum
 */

// Scene Configuration
const tourConfig = {
    default: {
        firstScene: "scene_download",
        sceneFadeDuration: 1000,
        autoLoad: true,
        showZoomCtrl: true,
        showFullscreenCtrl: true,
        compass: false,
        autoRotate: -2,
    },
    scenes: {
        "scene_download": {
            title: "Main Entrance",
            panorama: "images/download.jpeg",
            pitch: -3,
            yaw: 117,
            hotSpots: [
                {
                    pitch: -2.1,
                    yaw: 132.9,
                    type: "scene",
                    text: "Go to Garden Area",
                    sceneId: "scene_pano_1761293435570"
                }
            ]
        },
        "scene_pano_1761293435570": {
            title: "Garden Area",
            panorama: "images/pano_1761293435570.jpg",
            hotSpots: [
                {
                    pitch: -0.6,
                    yaw: 37.1,
                    type: "scene",
                    text: "Go to Plot View",
                    sceneId: "scene_pano_1761293936407"
                }
            ]
        },
        "scene_pano_1761293936407": {
            title: "Plot View",
            panorama: "images/pano_1761293936407.jpg",
            hotSpots: [
                {
                    pitch: -0.6,
                    yaw: 61.1,
                    type: "scene",
                    text: "Go to Boundary View",
                    sceneId: "scene_pano_1761301794306"
                }
            ]
        },
        "scene_pano_1761301794306": {
            title: "Boundary View",
            panorama: "images/pano_1761301794306.jpg",
            hotSpots: [
                {
                    pitch: -0.6,
                    yaw: -132.1,
                    type: "scene",
                    text: "Back to Entrance",
                    sceneId: "scene_download"
                }
            ]
        },
        // Additional Images
        "scene_4_mihan": { title: "Mihan Intersection", panorama: "images/4. Mihan intersec on wardha rd.jpg" },
        "scene_5_samruddhi": { title: "Samruddhi Intersection", panorama: "images/5. Samruddhi intersec.on wardha rd.jpg" },
        "scene_6_vca": { title: "VCA Stadium", panorama: "images/6. VCA Stadium.jpg" },
        "scene_7_mohgaon": { title: "Mohgaon Metro Way", panorama: "images/7. Mohgaon metro st._ DRDO_ D-Mart_ way to project.jpg" },
        "scene_8_iiit": { title: "IIIT / NLU", panorama: "images/8. IIIT_ NLU.jpg" },
        "scene_9_butibori": { title: "Butibori Estate", panorama: "images/9. Butibori industrial estate.jpg" },
        "scene_10_butibori_factory": { title: "Avaada Super Factory", panorama: "images/10. Addl.butibori (Avaada super factory in progress).jpg" },
        "scene_nav_map": { title: "Navigation Map", panorama: "images/Navigation map (consolidated).PNG" },
        "scene_nav_map_part1": { title: "Navigation Map - Part 1", panorama: "images/Navigation map-part 1 (updated) .jpg" },
        "scene_nav_map_part2": { title: "Navigation Map - Part 2", panorama: "images/Navigation map-part 2.PNG" },
        // Unsplash Panoramas
        "scene_unsplash_aj": { title: "Aerial View (aj-colores)", panorama: "images/aj-colores-ai5VAG9UOUM-unsplash.jpg" },
        "scene_unsplash_bojan": { title: "Bojan Savnik Scene", panorama: "images/bojan-savnik-roQ-L6UBUgA-unsplash.jpg" },
        "scene_unsplash_bryan": { title: "Bryan Goff Scene", panorama: "images/bryan-goff-IuyhXAia8EA-unsplash.jpg" },
        "scene_unsplash_hisham": { title: "Hisham Alhoot Scene", panorama: "images/hisham-alhoot-Xcs3ylT7P0Q-unsplash.jpg" },
        "scene_unsplash_kris": { title: "Kris Guico Scene", panorama: "images/kris-guico-rsB-he-ye7w-unsplash.jpg" },
        "scene_unsplash_lok": { title: "Lok Yiu Cheung Scene", panorama: "images/lok-yiu-cheung-o6k0ZH1eOwg-unsplash.jpg" },
        "scene_unsplash_one_zen": { title: "One Zen Scene", panorama: "images/one-zen-6vSM9aVfiyA-unsplash.jpg" },
        "scene_unsplash_timothy": { title: "Timothy Oldfield Scene", panorama: "images/timothy-oldfield-luufnHoChRU-unsplash.jpg" },
        "scene_unsplash_tomas1": { title: "Tomas CocaCola Scene 1", panorama: "images/tomas-cocacola-4AxeQEi0gQc-unsplash.jpg" },
        "scene_unsplash_tomas2": { title: "Tomas CocaCola Scene 2", panorama: "images/tomas-cocacola-B7_M9yg-wfs-unsplash.jpg" },
        "scene_unsplash_tomas3": { title: "Tomas CocaCola Scene 3", panorama: "images/tomas-cocacola-CSho4ziiwLo-unsplash.jpg" }
    }
};

// Initialize Viewer
let viewer = null;

function initTour() {
    // Explicitly set equirectangular type and FOV bounds to help with seam issues
    Object.keys(tourConfig.scenes).forEach(id => {
        tourConfig.scenes[id].type = "equirectangular";
        tourConfig.scenes[id].haov = 360;
        tourConfig.scenes[id].vaov = 180;
    });

    viewer = pannellum.viewer('panorama', tourConfig);
    
    populateSidebar();
    setupEventListeners();
}

function populateSidebar() {
    const sceneList = document.getElementById('scene-list');
    sceneList.innerHTML = '';

    Object.keys(tourConfig.scenes).forEach(sceneId => {
        const scene = tourConfig.scenes[sceneId];
        
        const item = document.createElement('div');
        item.className = 'scene-item';
        if (sceneId === tourConfig.default.firstScene) item.classList.add('active');
        item.dataset.id = sceneId;

        item.innerHTML = `
            <div class="scene-thumbnail" style="background-image: url('${scene.panorama}')"></div>
            <div class="scene-info">
                <div class="scene-name">${scene.title || sceneId}</div>
            </div>
        `;

        item.onclick = () => switchScene(sceneId);
        sceneList.appendChild(item);
    });
}

function switchScene(sceneId) {
    if (viewer) {
        viewer.loadScene(sceneId);
        
        // Update active class in sidebar
        document.querySelectorAll('.scene-item').forEach(el => {
            el.classList.toggle('active', el.dataset.id === sceneId);
        });

        // Close sidebar on mobile after selection
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.remove('open');
        }
    }
}

function setupEventListeners() {
    const toggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    toggle.onclick = () => {
        sidebar.classList.toggle('open');
    };

    viewer.on('scenechange', (sceneId) => {
        document.querySelectorAll('.scene-item').forEach(el => {
            el.classList.toggle('active', el.dataset.id === sceneId);
        });
    });
}

// Start once DOM is ready
document.addEventListener('DOMContentLoaded', initTour);
