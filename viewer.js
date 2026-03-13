/**
 * 360° Virtual Tour Viewer
 * Powered by Pannellum
 */

// Scene Configuration
const tourConfig = {
    default: {
        firstScene: "scene_butibori_estate",
        sceneFadeDuration: 2000,
        autoLoad: true,
        showZoomCtrl: false, 
        showFullscreenCtrl: true,
        compass: true,
        autoRotate: -2,
        autoRotateInactivityDelay: 3000,
    },
    scenes: {
        "scene_pano_1761301794306": {
            title: "Boundary View",
            type: "equirectangular",
            panorama: "images/pano_1761301794306.jpg",
            hotSpots: [
                { pitch: -10, yaw: 170, type: "scene", text: "Back to Estate", sceneId: "scene_butibori_estate" }
            ]
        },
        "scene_mihan": { 
            title: "Mihan Intersection", 
            panorama: "images/mihan_intersection.jpg", 
            type: "equirectangular",
            hotSpots: [
                { pitch: -5, yaw: 110, type: "scene", text: "Samruddhi Intersection", sceneId: "scene_samruddhi" },
                { pitch: -5, yaw: -110, type: "scene", text: "Butibori Estate", sceneId: "scene_butibori_estate" }
            ]
        },
        "scene_samruddhi": { 
            title: "Samruddhi Intersection", 
            panorama: "images/samruddhi_intersection.jpg", 
            type: "equirectangular",
            hotSpots: [
                { pitch: -5, yaw: 45, type: "scene", text: "VCA Stadium", sceneId: "scene_vca" },
                { pitch: -5, yaw: -135, type: "scene", text: "Mihan Intersection", sceneId: "scene_mihan" }
            ]
        },
        "scene_vca": { 
            title: "VCA Stadium", 
            panorama: "images/vca_stadium.jpg", 
            type: "equirectangular",
            hotSpots: [
                { pitch: -10, yaw: 90, type: "scene", text: "Mohgaon Metro Way", sceneId: "scene_mohgaon" },
                { pitch: -10, yaw: -90, type: "scene", text: "Samruddhi Intersection", sceneId: "scene_samruddhi" }
            ]
        },
        "scene_mohgaon": { 
            title: "Mohgaon Metro Way", 
            panorama: "images/mohgaon_metro.jpg", 
            type: "equirectangular",
            hotSpots: [
                { pitch: -5, yaw: 30, type: "scene", text: "IIIT / NLU", sceneId: "scene_iiit" },
                { pitch: -5, yaw: -150, type: "scene", text: "VCA Stadium", sceneId: "scene_vca" }
            ]
        },
        "scene_iiit": { 
            title: "IIIT / NLU", 
            panorama: "images/iiit_nlu.jpg", 
            type: "equirectangular",
            hotSpots: [
                { pitch: -5, yaw: 160, type: "scene", text: "Butibori Estate", sceneId: "scene_butibori_estate" },
                { pitch: -5, yaw: -20, type: "scene", text: "Mohgaon Metro Way", sceneId: "scene_mohgaon" }
            ]
        },
        "scene_butibori_estate": { 
            title: "Butibori Estate", 
            panorama: "images/butibori_estate.jpg", 
            type: "equirectangular",
            hotSpots: [
                { pitch: -15, yaw: 0, type: "scene", text: "Mihan Intersection", sceneId: "scene_mihan" },
                { pitch: -15, yaw: 120, type: "scene", text: "Avaada Super Factory", sceneId: "scene_butibori_factory" },
                { pitch: -15, yaw: -120, type: "scene", text: "Boundary View", sceneId: "scene_pano_1761301794306" }
            ]
        },
        "scene_butibori_factory": { 
            title: "Avaada Super Factory", 
            panorama: "images/butibori_factory.jpg", 
            type: "equirectangular",
            hotSpots: [
                { pitch: -10, yaw: -60, type: "scene", text: "Back to Estate", sceneId: "scene_butibori_estate" }
            ]
        },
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
    const btnHome = document.getElementById('go-home');

    const rotateSpeed = -2;
    isAutoRotate = true; // Match default config

    if (btnRotate) {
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

    if (btnHome) {
        btnHome.onclick = () => {
            switchScene(tourConfig.default.firstScene);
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
