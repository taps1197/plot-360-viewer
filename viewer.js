pannellum.viewer('panorama', {
    "default": {
        "firstScene": "scene1",
        "author": "360 Tour",
        "sceneFadeDuration": 1000,
        "autoLoad": true,
        "showZoomCtrl": true,
        "showFullscreenCtrl": true,
        "orientationOnDeviceHelp": false
    },

    "scenes": {
        "scene1": {
            "title": "Main Entrance",
            "hfov": 110,
            "pitch": -3,
            "yaw": 117,
            "type": "equirectangular",
            "panorama": "images/download.jpeg",
            "hotSpots": [
                {
                    "pitch": -2.1,
                    "yaw": 132.9,
                    "type": "scene",
                    "text": "Go to Garden Area",
                    "sceneId": "scene2"
                }
            ]
        },

        "scene2": {
            "title": "Garden Area",
            "hfov": 110,
            "yaw": 5,
            "type": "equirectangular",
            "panorama": "images/pano_1761293435570.jpg",
            "hotSpots": [
                {
                    "pitch": -0.6,
                    "yaw": 37.1,
                    "type": "scene",
                    "text": "Go to Plot View",
                    "sceneId": "scene3"
                }
            ]
        },

        "scene3": {
            "title": "Plot View",
            "hfov": 110,
            "yaw": 5,
            "type": "equirectangular",
            "panorama": "images/pano_1761293936407.jpg",
            "hotSpots": [
                {
                    "pitch": -0.6,
                    "yaw": 61.1,
                    "type": "scene",
                    "text": "Go to Boundary View",
                    "sceneId": "scene4"
                }
            ]
        },

        "scene4": {
            "title": "Boundary View",
            "hfov": 110,
            "yaw": 5,
            "type": "equirectangular",
            "panorama": "images/pano_1761301794306.jpg",
            "hotSpots": [
                {
                    "pitch": -0.6,
                    "yaw": -132.1,
                    "type": "scene",
                    "text": "Back to Entrance",
                     "sceneId": "scene1"
                }
            ]
        }
    }
});
