var APP_DATA = {
  "scenes": [
    {
      "id": "scene_butibori_estate",
      "name": "Butibori Estate",
      "imageUrl": "panos/butibori_estate.jpg",
      "hotspots": [
        { "yaw": 0.0, "pitch": -0.2, "target": "scene_mihan", "text": "Mihan Intersection" },
        { "yaw": 1.2, "pitch": -0.2, "target": "scene_butibori_factory", "text": "Avaada Super Factory" }
      ],
      "mapX": 60,
      "mapY": 70
    },
    {
      "id": "scene_mihan",
      "name": "Mihan Intersection",
      "imageUrl": "panos/mihan_intersection.jpg",
      "hotspots": [
        { "yaw": 1.1, "pitch": -0.1, "target": "scene_samruddhi", "text": "Samruddhi Intersection" },
        { "yaw": -1.1, "pitch": -0.1, "target": "scene_butibori_estate", "text": "Butibori Estate" }
      ],
      "mapX": 30,
      "mapY": 25
    },
    {
      "id": "scene_samruddhi",
      "name": "Samruddhi Intersection",
      "imageUrl": "panos/samruddhi_intersection.jpg",
      "hotspots": [
        { "yaw": 0.5, "pitch": -0.1, "target": "scene_vca", "text": "VCA Stadium" },
        { "yaw": -1.3, "pitch": -0.1, "target": "scene_mihan", "text": "Mihan Intersection" }
      ],
      "mapX": 50,
      "mapY": 45
    },
    {
      "id": "scene_vca",
      "name": "VCA Stadium",
      "imageUrl": "panos/vca_stadium.jpg",
      "hotspots": [
        { "yaw": 1.0, "pitch": -0.2, "target": "scene_mohgaon", "text": "Mohgaon Metro Way" },
        { "yaw": -1.0, "pitch": -0.2, "target": "scene_samruddhi", "text": "Samruddhi Intersection" }
      ],
      "mapX": 40,
      "mapY": 60
    },
    {
      "id": "scene_mohgaon",
      "name": "Mohgaon Metro Way",
      "imageUrl": "panos/mohgaon_metro.jpg",
      "hotspots": [
        { "yaw": 0.3, "pitch": -0.1, "target": "scene_iiit", "text": "IIIT / NLU" },
        { "yaw": -1.5, "pitch": -0.1, "target": "scene_vca", "text": "VCA Stadium" }
      ],
      "mapX": 70,
      "mapY": 30
    },
    {
      "id": "scene_iiit",
      "name": "IIIT / NLU",
      "imageUrl": "panos/iiit_nlu.jpg",
      "hotspots": [
        { "yaw": 1.6, "pitch": -0.1, "target": "scene_butibori_estate", "text": "Butibori Estate" },
        { "yaw": -0.2, "pitch": -0.1, "target": "scene_mohgaon", "text": "Mohgaon Metro Way" }
      ],
      "mapX": 85,
      "mapY": 15
    },
    {
      "id": "scene_butibori_factory",
      "name": "Avaada Super Factory",
      "imageUrl": "panos/butibori_factory.jpg",
      "hotspots": [
        { "yaw": -0.6, "pitch": -0.2, "target": "scene_butibori_estate", "text": "Back to Estate" }
      ],
      "mapX": 80,
      "mapY": 80
    }
  ],
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true
  }
};
