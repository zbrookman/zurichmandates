// --- Data from PDF ---
// Note: Geocoding is approximate and done via web search.

const mandate1647 = [
    { town: "Kyburg", copies: 51, lat: 47.45, lon: 8.74 },
    { town: "Grüningen", copies: 16, lat: 47.28, lon: 8.76 },
    { town: "Knonau", copies: 11, lat: 47.23, lon: 8.46 },
    { town: "Steinegg", copies: 2, lat: 47.63, lon: 8.83 }, // Steinegg, Thurgau
    { town: "Eglisau", copies: 6, lat: 47.58, lon: 8.52 },
    { town: "Greifensee", copies: 7, lat: 47.37, lon: 8.67 },
    { town: "Regensberg", copies: 7, lat: 47.48, lon: 8.44 },
    { town: "Andelfingen", copies: 8, lat: 47.59, lon: 8.68 },
    { town: "Wädenswil", copies: 3, lat: 47.22, lon: 8.66 },
    { town: "Sax", copies: 4, lat: 47.24, lon: 9.45 }, // Sax, St. Gallen
    { town: "Altstätten", copies: 1, lat: 47.37, lon: 9.54 },
    { town: "Bülach", copies: 2, lat: 47.52, lon: 8.54 },
    { town: "Schwamendingen", copies: 1, lat: 47.4, lon: 8.58 },
    { town: "Höngg", copies: 1, lat: 47.4, lon: 8.49 },
    { town: "Spanweid/St. Jakob", copies: 1, lat: 47.36, lon: 8.55 }, // Assumed near St. Jakob church, Zurich
    { town: "Thalwil/Kilchberg", copies: 2, lat: 47.3, lon: 8.56 },
    { town: "Diessenhofen", copies: 3, lat: 47.69, lon: 8.75 },
    { town: "Frauenfeld (Deaconate)", copies: 17, lat: 47.55, lon: 8.9 },
    { town: "Oberthurgau (Deaconate)", copies: 13, lat: 47.55, lon: 9.2 }, // Approximate center of Oberthurgau
    { town: "Steckborn (Deaconate)", copies: 20, lat: 47.67, lon: 8.98 },
    { town: "Rheintal (Deaconate)", copies: 6, lat: 47.4, lon: 9.6 }, // Approximate center of Rheintal
    { town: "Meilen", copies: 1, lat: 47.27, lon: 8.64 },
    { town: "Dübendorf", copies: 1, lat: 47.39, lon: 8.61 },
    { town: "Bonstetten", copies: 1, lat: 47.33, lon: 8.47 },
    { town: "Regensdorf", copies: 2, lat: 47.43, lon: 8.48 },
    { town: "Neuamt", copies: 4, lat: 47.46, lon: 8.5 }, // Assumed near Regensdorf
    { town: "Rümlang", copies: 1, lat: 47.45, lon: 8.55 },
    { town: "Rieden/Dietlikon", copies: 1, lat: 47.41, lon: 8.63 },
    { town: "Männedorf", copies: 1, lat: 47.25, lon: 8.69 },
    { town: "Herrliberg", copies: 1, lat: 47.29, lon: 8.61 },
    { town: "Küssnacht", copies: 1, lat: 47.28, lon: 8.59 },
    { town: "Birmensdorf/Urdorf", copies: 1, lat: 47.36, lon: 8.43 },
    { town: "Albisrieden", copies: 1, lat: 47.37, lon: 8.48 },
    { town: "Wettswil am Albis", copies: 1, lat: 47.34, lon: 8.48 },
    { town: "Weinigen/Wülflingen/Uetikon", copies: 2, lat: 47.42, lon: 8.45 }, // Weinigen
    { town: "Winterthur", copies: 4, lat: 47.5, lon: 8.72 },
    { town: "Stein am Rhein", copies: 3, lat: 47.66, lon: 8.86 }
];

const mandate1663 = [
    { town: "Kyburg", copies: 52, lat: 47.45, lon: 8.74 },
    { town: "Grüningen", copies: 16, lat: 47.28, lon: 8.76 },
    { town: "Knonau", copies: 8, lat: 47.23, lon: 8.46 },
    { town: "Stammheim/Steinegg", copies: 2, lat: 47.65, lon: 8.8 }, // Stammheim
    { town: "Eglisau", copies: 6, lat: 47.58, lon: 8.52 },
    { town: "Greifensee", copies: 2, lat: 47.37, lon: 8.67 },
    { town: "Regensberg", copies: 7, lat: 47.48, lon: 8.44 },
    { town: "Andelfingen", copies: 8, lat: 47.59, lon: 8.68 },
    { town: "Wädenswil", copies: 3, lat: 47.22, lon: 8.66 },
    { town: "Sax/Forstegg", copies: 2, lat: 47.24, lon: 9.45 }, // Sax
    { town: "Altstätten", copies: 1, lat: 47.37, lon: 9.54 },
    { town: "Bülach", copies: 2, lat: 47.52, lon: 8.54 },
    { town: "Schwamendingen", copies: 1, lat: 47.4, lon: 8.58 },
    { town: "Höngg", copies: 1, lat: 47.4, lon: 8.49 },
    { town: "Wipkingen", copies: 1, lat: 47.39, lon: 8.52 },
    { town: "Thalwil/Kilchberg", copies: 3, lat: 47.3, lon: 8.56 },
    { town: "Riesbach", copies: 1, lat: 47.35, lon: 8.56 },
    { town: "Hottingen", copies: 1, lat: 47.37, lon: 8.56 },
    { town: "Unterstrass", copies: 1, lat: 47.39, lon: 8.54 },
    { town: "Oberstrass", copies: 1, lat: 47.38, lon: 8.55 },
    { town: "Wiedikon", copies: 1, lat: 47.37, lon: 8.51 },
    { town: "Meilen", copies: 1, lat: 47.27, lon: 8.64 },
    { town: "Erlenbach", copies: 1, lat: 47.31, lon: 8.59 },
    { town: "Zollikon", copies: 1, lat: 47.34, lon: 8.57 },
    { town: "Dübendorf", copies: 1, lat: 47.39, lon: 8.61 },
    { town: "Birmensdorf", copies: 2, lat: 47.36, lon: 8.43 },
    { town: "Bonstetten", copies: 1, lat: 47.33, lon: 8.47 },
    { town: "Regensdorf", copies: 2, lat: 47.43, lon: 8.48 },
    { town: "Stadel", copies: 1, lat: 47.53, lon: 8.48 },
    { town: "Neuamt", copies: 4, lat: 47.46, lon: 8.5 }, // Assumed near Regensdorf
    { town: "Rümlang", copies: 1, lat: 47.45, lon: 8.55 },
    { town: "Rieden/Dietlikon", copies: 1, lat: 47.41, lon: 8.63 },
    { town: "Horgen", copies: 2, lat: 47.26, lon: 8.6 },
    { town: "Hirslanden", copies: 1, lat: 47.36, lon: 8.57 },
    { town: "Fluntern", copies: 1, lat: 47.38, lon: 8.57 },
    { town: "Wollishofen", copies: 1, lat: 47.34, lon: 8.54 },
    { town: "Männedorf", copies: 1, lat: 47.25, lon: 8.69 },
    { town: "Herrliberg", copies: 1, lat: 47.29, lon: 8.61 },
    { town: "Küssnacht", copies: 1, lat: 47.28, lon: 8.59 },
    { town: "Stäfa", copies: 1, lat: 47.24, lon: 8.72 },
    { town: "Albisrieden", copies: 1, lat: 47.37, lon: 8.48 },
    { town: "Wettswil am Albis", copies: 1, lat: 47.34, lon: 8.48 },
    { town: "Aesch", copies: 1, lat: 47.3, lon: 8.48 },
    { town: "Winterthur", copies: 4, lat: 47.5, lon: 8.72 },
    { town: "Stein am Rhein", copies: 3, lat: 47.66, lon: 8.86 },
    { town: "Wülflingen", copies: 2, lat: 47.51, lon: 8.68 }
];


// --- Map Initialization ---

const map = L.map('map', {
    center: [46.8, 8.2], // Centered on Switzerland
    zoom: 8,
    maxBounds: [
        [45.8, 5.9], // Southwest corner
        [47.8, 10.5]  // Northeast corner
    ]
});

// --- Tile Layer ---

const carto = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
});




// --- Store markers and rows ---
const markers = {};
const tableRows = {};

// --- Create Layer Groups ---
const mandate1647Layer = L.layerGroup();
const mandate1663Layer = L.layerGroup();


// --- Create Tables ---
function createTable(data, tableId, mandateYear) {
    const tableContainer = document.getElementById(tableId);
    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    // Create table header
    const headerRow = document.createElement('tr');
    const th1 = document.createElement('th');
    th1.textContent = 'Town';
    const th2 = document.createElement('th');
    th2.textContent = 'Number of Copies';
    headerRow.appendChild(th1);
    headerRow.appendChild(th2);
    thead.appendChild(headerRow);

    // Create table body
    data.forEach(item => {
        const row = document.createElement('tr');
        row.dataset.town = item.town; // Add data attribute for town name
        const td1 = document.createElement('td');
        td1.textContent = item.town;
        const td2 = document.createElement('td');
        td2.textContent = item.copies;
        row.appendChild(td1);
        row.appendChild(td2);
        tbody.appendChild(row);

        // Store table row
        tableRows[`${item.town}-${mandateYear}`] = row;

        // Add event listeners for highlighting
        row.addEventListener('mouseover', () => {
            const marker = markers[`${item.town}-${mandateYear}`];
            if (marker) {
                marker.setStyle({ fillColor: 'yellow', fillOpacity: 1 });
            }
        });
        row.addEventListener('mouseout', () => {
            const marker = markers[`${item.town}-${mandateYear}`];
            if (marker) {
                marker.setStyle({ fillColor: marker.options.color, fillOpacity: 0.5 });
            }
        });
    });

    table.appendChild(thead);
    table.appendChild(tbody);
    tableContainer.appendChild(table);
}

// --- Markers ---
mandate1647.forEach(item => {
    const marker = L.circleMarker([item.lat, item.lon], {
        color: 'blue',
        fillColor: 'blue',
        fillOpacity: 0.5,
        radius: Math.sqrt(item.copies) * 2
    }).bindPopup(`<b>${item.town} (1647)</b><br>${item.copies} copies`);

    mandate1647Layer.addLayer(marker);

    // Store marker
    markers[`${item.town}-1647`] = marker;

    // Add click event listener for table highlighting
    marker.on('click', () => {
        // Remove highlight from other rows
        Object.values(tableRows).forEach(row => row.classList.remove('highlighted-row'));
        // Highlight current row
        const row = tableRows[`${item.town}-1647`];
        if (row) {
            row.classList.add('highlighted-row');
            row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
});

mandate1663.forEach(item => {
    const marker = L.circleMarker([item.lat, item.lon], {
        color: 'red',
        fillColor: 'red',
        fillOpacity: 0.5,
        radius: Math.sqrt(item.copies) * 2
    }).bindPopup(`<b>${item.town} (1663)</b><br>${item.copies} copies`);

    mandate1663Layer.addLayer(marker);

    // Store marker
    markers[`${item.town}-1663`] = marker;

    // Add click event listener for table highlighting
    marker.on('click', () => {
        // Remove highlight from other rows
        Object.values(tableRows).forEach(row => row.classList.remove('highlighted-row'));
        // Highlight current row
        const row = tableRows[`${item.town}-1663`];
        if (row) {
            row.classList.add('highlighted-row');
            row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
});


// --- Add layers to map ---
carto.addTo(map);
mandate1647Layer.addTo(map);
mandate1663Layer.addTo(map);

// --- Layer Control ---
const overlayMaps = {
    "Prayer Day Mandate (21 April 1647)": mandate1647Layer,
    "Wine Ordinance (12 March 1663)": mandate1663Layer
};

L.control.layers(null, overlayMaps).addTo(map);


// --- Create tables after markers are created ---
createTable(mandate1647, 'table1647', 1647);
createTable(mandate1663, 'table1663', 1663);