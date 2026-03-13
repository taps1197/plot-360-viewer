/**
 * 360° Virtual Tour Viewer
 * Powered by Pannellum
 */

// Scene Configuration
const tourConfig = {
    default: {
        firstScene: "scene_butibori_estate",
        sceneFadeDuration: 1000,
        autoLoad: true,
        showZoomCtrl: true, 
        showFullscreenCtrl: true,
        compass: false,
        autoRotate: 0,
    },
    scenes: {
        "scene_pano_1761301794306": {
            title: "Boundary View",
            type: "equirectangular",
            panorama: "images/pano_1761301794306.jpg"
        },
        "scene_mihan": { 
            title: "Mihan Intersection", 
            panorama: "images/mihan_intersection.jpg", 
            type: "equirectangular" 
        },
        "scene_samruddhi": { 
            title: "Samruddhi Intersection", 
            panorama: "images/samruddhi_intersection.jpg", 
            type: "equirectangular" 
        },
        "scene_vca": { 
            title: "VCA Stadium", 
            panorama: "images/vca_stadium.jpg", 
            type: "equirectangular" 
        },
        "scene_mohgaon": { 
            title: "Mohgaon Metro Way", 
            panorama: "images/mohgaon_metro.jpg", 
            type: "equirectangular" 
        },
        "scene_iiit": { 
            title: "IIIT / NLU", 
            panorama: "images/iiit_nlu.jpg", 
            type: "equirectangular" 
        },
        "scene_butibori_estate": { 
            title: "Butibori Estate", 
            panorama: "images/butibori_estate.jpg", 
            type: "equirectangular" 
        },
        "scene_butibori_factory": { 
            title: "Avaada Super Factory", 
            panorama: "images/butibori_factory.jpg", 
            type: "equirectangular" 
        },
        // Unsplash Panoramas
        "scene_unsplash_bojan": { title: "Alpine View", panorama: "images/unsplash_bojan.jpg", type: "equirectangular" },
        "scene_unsplash_bryan": { title: "Starry Sky", panorama: "images/unsplash_bryan.jpg", type: "equirectangular" },
        "scene_unsplash_kris": { title: "Forest Road", panorama: "images/unsplash_kris.jpg", type: "equirectangular" },
        "scene_unsplash_lok": { title: "Cityscape", panorama: "images/unsplash_lok.jpg", type: "equirectangular" },
        "scene_unsplash_timothy": { title: "Mountain Trail", panorama: "images/unsplash_timothy.jpg", type: "equirectangular" },
        "scene_unsplash_tomas1": { title: "Panoramic Vista 1", panorama: "images/unsplash_tomas1.jpg", type: "equirectangular" },
        "scene_unsplash_tomas2": { title: "Panoramic Vista 2", panorama: "images/unsplash_tomas2.jpg", type: "equirectangular" },
        "scene_unsplash_tomas3": { title: "Panoramic Vista 3", panorama: "images/unsplash_tomas3.jpg", type: "equirectangular" }
    }
};

// Initialize Viewer
let viewer = null;
let isAutoRotate = false; // Turned off by default

function initTour() {
    viewer = pannellum.viewer('panorama', tourConfig);
    
    populateSidebar();
    setupEventListeners();
}

function populateSidebar() {
    const sceneList = document.getElementById('scene-list');
    if (!sceneList) return;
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

        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.remove('open');
        }
    }
}

function setupEventListeners() {
    const toggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    if (toggle && sidebar) {
        toggle.onclick = () => {
            sidebar.classList.toggle('open');
        };
    }

    viewer.on('scenechange', (sceneId) => {
        document.querySelectorAll('.scene-item').forEach(el => {
            el.classList.toggle('active', el.dataset.id === sceneId);
        });
    });

    // Custom Controls
    const btnRotate = document.getElementById('toggle-rotate');
    const btnZoomIn = document.getElementById('zoom-in');
    const btnZoomOut = document.getElementById('zoom-out');
    const btnUp = document.getElementById('pan-up');
    const btnDown = document.getElementById('pan-down');
    const btnLeft = document.getElementById('pan-left');
    const btnRight = document.getElementById('pan-right');

    const rotateSpeed = -2;

    if (btnRotate) {
        // Remove active class initially since isAutoRotate is false
        btnRotate.classList.remove('active');
        
        btnRotate.onclick = () => {
            isAutoRotate = !isAutoRotate;
            if (isAutoRotate) {
                viewer.startAutoRotate(rotateSpeed);
                btnRotate.classList.add('active');
            } else {
                viewer.stopAutoRotate();
                btnRotate.classList.remove('active');
            }
        };
    }

    if (btnZoomIn) {
        btnZoomIn.onclick = () => {
            viewer.setHfov(viewer.getHfov() - 10);
        };
    }

    if (btnZoomOut) {
        btnZoomOut.onclick = () => {
            viewer.setHfov(viewer.getHfov() + 10);
        };
    }

    const panStep = 10;
    if (btnUp) {
        btnUp.onclick = () => {
            viewer.setPitch(viewer.getPitch() + panStep);
        };
    }
    if (btnDown) {
        btnDown.onclick = () => {
            viewer.setPitch(viewer.getPitch() - panStep);
        };
    }
    if (btnLeft) {
        btnLeft.onclick = () => {
            viewer.setYaw(viewer.getYaw() - panStep);
        };
    }
    if (btnRight) {
        btnRight.onclick = () => {
            viewer.setYaw(viewer.getYaw() + panStep);
        };
    }
}

// Start once DOM is ready
document.addEventListener('DOMContentLoaded', initTour);
