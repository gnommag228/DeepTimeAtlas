window.atlasState = {
    map: null,
    routeItems: []
};

window.loadMap = (sites, initialMa = 0.045) => {
    const container = document.getElementById('map');
    if (!container) return;

    if (window.atlasState.map) {
        window.atlasState.map.remove();
    }

    const map = L.map('map', {
        zoomControl: true
    }).setView([28.0, 38.0], 3);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);

    window.atlasState.map = map;
    window.atlasState.routeItems = [];

    initMigrationRoutes(map);
    initSiteMarkers(map, sites);
    window.updateTimeline(initialMa);
};

function initSiteMarkers(map, sites) {
    if (!sites) return;

    const siteIcon = L.divIcon({
        className: '',
        html: '<div class="atlas-pin"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        tooltipAnchor: [0, -12]
    });

    sites.forEach(site => {
        const marker = L.marker([site.latitude, site.longitude], { icon: siteIcon }).addTo(map);

        const tooltipContent = `
            <div style="text-align: center;">
                <div style="font-weight: 600; font-size: 13px;">${site.name}</div>
                <div style="font-size: 11px; color: #cfc9be;">${site.age}</div>
            </div>
        `;
        marker.bindTooltip(tooltipContent, {
            direction: 'top',
            className: 'atlas-tooltip'
        });

        marker.on('click', function () {
            window.location.href = '/site/' + site.id;
        });
    });
}

function initMigrationRoutes(map) {
    const waves = [
        {
            label: '<span class="wave-item"><span class="wave-swatch" style="color:#d9534f; border-top-style:solid;"></span><span><span class="wave-title">Out of Africa I</span><span class="wave-age">1.9–0.8 Ma</span></span></span>',
            color: '#d9534f',
            dashArray: null,
            routes: [
                {
                    name: 'Northern Corridor to Caucasus & Europe',
                    species: 'Homo erectus / ergaster',
                    age: '~1.95 – 1.20 Ma',
                    startMa: 1.95,
                    endMa: 1.20,
                    desc: 'Dispersal from East Africa via the Levantine corridor to Dmanisi (1.8 Ma) and Western Europe (Atapuerca).',
                    coords: [
                        [-1.5, 36.0], [4.5, 36.5], [11.5, 41.0], [24.0, 33.0],
                        [31.5, 35.0], [38.0, 41.0], [41.3, 44.3], [41.0, 29.0],
                        [44.5, 15.0], [43.5, 3.0], [42.3, -3.5]
                    ]
                },
                {
                    name: 'Asian Dispersal (Java)',
                    species: 'Homo erectus',
                    age: '~1.66 – 1.00 Ma',
                    startMa: 1.66,
                    endMa: 1.00,
                    desc: 'Expansion from the Levantine corridor across South and Southeast Asia to Sundaland/Java (Sangiran, Mojokerto).',
                    coords: [
                        [31.5, 35.0], [27.0, 56.0], [22.0, 72.0], [17.0, 96.0],
                        [3.0, 102.0], [-7.4, 110.8]
                    ]
                },
                {
                    name: 'East Asian Branch (Northern China)',
                    species: 'Homo erectus pekinensis',
                    age: '~1.21 – 0.78 Ma',
                    startMa: 1.21,
                    endMa: 0.78,
                    desc: 'Movement into East Asia reaching Nihewan Basin and Zhoukoudian.',
                    coords: [
                        [17.0, 96.0], [25.0, 103.0], [34.0, 110.0], [39.7, 115.9]
                    ]
                }
            ]
        },
        {
            label: '<span class="wave-item"><span class="wave-swatch" style="color:#e67e22; border-top-style:dashed;"></span><span><span class="wave-title">Middle Pleistocene</span><span class="wave-age">0.8–0.4 Ma</span></span></span>',
            color: '#e67e22',
            dashArray: '6, 6',
            routes: [
                {
                    name: 'Acheulean Expansion into Northern Europe',
                    species: 'Homo heidelbergensis',
                    age: '~0.80 – 0.40 Ma',
                    startMa: 0.80,
                    endMa: 0.40,
                    desc: 'Spread of Mode 2 Acheulean handaxe technology into Central and Northwestern Europe (Mauer, Boxgrove).',
                    coords: [
                        [11.5, 41.0], [31.5, 35.0], [40.0, 32.0], [42.0, 24.0],
                        [47.5, 16.0], [49.3, 8.8], [50.8, -0.6]
                    ]
                }
            ]
        },
        {
            label: '<span class="wave-item"><span class="wave-swatch" style="color:#2980b9; border-top-style:dotted;"></span><span><span class="wave-title">Out of Africa II</span><span class="wave-age">130–45 ka</span></span></span>',
            color: '#2980b9',
            dashArray: '3, 6',
            routes: [
                {
                    name: 'Southern Coastal Dispersal',
                    species: 'Homo sapiens',
                    age: '~130 – 50 ka',
                    startMa: 0.13,
                    endMa: 0.05,
                    desc: 'Coastal dispersal via Bab-el-Mandeb across Arabia and South Asia into Southeast Asia.',
                    coords: [
                        [9.0, 40.0], [12.6, 43.3], [17.0, 54.0], [25.0, 62.0],
                        [15.0, 74.0], [8.0, 77.5], [13.0, 80.3], [6.0, 95.0], [-6.0, 106.0]
                    ]
                },
                {
                    name: 'Nile–Levantine Route into Europe',
                    species: 'Homo sapiens',
                    age: '~110 – 45 ka',
                    startMa: 0.11,
                    endMa: 0.045,
                    desc: 'Dispersal from East Africa through the Nile Valley, Levant, and Anatolia into Europe (Cro-Magnon).',
                    coords: [
                        [9.0, 40.0], [16.0, 32.5], [24.5, 32.9], [30.5, 34.5],
                        [34.0, 36.0], [39.0, 33.0], [42.5, 25.0], [46.5, 14.0], [44.9, 1.0]
                    ]
                }
            ]
        }
    ];

    const overlays = {};

    waves.forEach(wave => {
        const layerGroup = L.layerGroup();

        wave.routes.forEach(route => {
            const polyline = L.polyline([], {
                color: wave.color,
                weight: 3,
                opacity: 0.85,
                dashArray: wave.dashArray,
                smoothFactor: 1.5
            });

            polyline.bindPopup(`
                <div style="min-width: 200px;">
                    <strong>${route.name}</strong><br/>
                    <span style="color:#666; font-size: 12px;">${route.species} • ${route.age}</span>
                    <p style="margin: 6px 0 0; font-size: 13px;">${route.desc}</p>
                </div>
            `);

            let decorator = null;
            if (typeof L.polylineDecorator === 'function') {
                decorator = L.polylineDecorator([], {
                    patterns: [
                        {
                            offset: '100%',
                            repeat: 0,
                            symbol: L.Symbol.arrowHead({
                                pixelSize: 13,
                                polygon: false,
                                pathOptions: { stroke: true, color: wave.color, weight: 3 }
                            })
                        }
                    ]
                });
            }

            window.atlasState.routeItems.push({
                layerGroup,
                polyline,
                decorator,
                coords: route.coords,
                startMa: route.startMa,
                endMa: route.endMa
            });
        });

        layerGroup.addTo(map);
        overlays[wave.label] = layerGroup;
    });

    L.control.layers(null, overlays, {
        collapsed: false,
        position: 'topright'
    }).addTo(map);
}

window.updateTimeline = (currentMa) => {
    window.atlasState.routeItems.forEach(item => {
        let progress = 0;
        if (currentMa <= item.endMa) {
            progress = 1;
        } else if (currentMa < item.startMa) {
            progress = (item.startMa - currentMa) / (item.startMa - item.endMa);
        }

        const partialCoords = getInterpolatedCoords(item.coords, progress);

        if (partialCoords.length < 2) {
            if (item.layerGroup.hasLayer(item.polyline)) {
                item.layerGroup.removeLayer(item.polyline);
            }
            if (item.decorator && item.layerGroup.hasLayer(item.decorator)) {
                item.layerGroup.removeLayer(item.decorator);
            }
        } else {
            item.polyline.setLatLngs(partialCoords);
            if (!item.layerGroup.hasLayer(item.polyline)) {
                item.layerGroup.addLayer(item.polyline);
            }

            if (item.decorator) {
                item.decorator.setPaths(partialCoords);
                if (!item.layerGroup.hasLayer(item.decorator)) {
                    item.layerGroup.addLayer(item.decorator);
                }
            }
        }
    });
};

function getInterpolatedCoords(coords, progress) {
    if (progress <= 0 || coords.length < 2) return [];
    if (progress >= 1) return coords;

    const segLengths = [];
    let totalLength = 0;
    for (let i = 0; i < coords.length - 1; i++) {
        const dLat = coords[i + 1][0] - coords[i][0];
        const dLng = coords[i + 1][1] - coords[i][1];
        const len = Math.sqrt(dLat * dLat + dLng * dLng);
        segLengths.push(len);
        totalLength += len;
    }

    const targetDist = totalLength * progress;
    let accumulated = 0;
    const result = [coords[0]];

    for (let i = 0; i < segLengths.length; i++) {
        const segLen = segLengths[i];
        if (accumulated + segLen >= targetDist) {
            const ratio = segLen === 0 ? 0 : (targetDist - accumulated) / segLen;
            const lat = coords[i][0] + (coords[i + 1][0] - coords[i][0]) * ratio;
            const lng = coords[i][1] + (coords[i + 1][1] - coords[i][1]) * ratio;
            result.push([lat, lng]);
            break;
        }
        accumulated += segLen;
        result.push(coords[i + 1]);
    }

    return result;
}