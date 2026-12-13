/* =========================================================
   🚗 ROAD TRIPS
   Each road trip has:
   - name:   shown on the story card ("Gaspésie · Stop 2")
   - color:  the colour of its route line and pins
   - date:   used for every stop unless a stop has its own date
   - route:  a .gpx or .geojson file that follows the real roads,
             e.g. "routes/gaspesie.gpx". Leave it as "" and the
             stops are joined by a dashed line instead.
   - stops:  in the order you drove them. Same format as your
             other places (title, lat, lng, emoji, photos, story).
   ========================================================= */
const ROAD_COLOR = "#6f4f1c";   // default colour if a trip has none

const roadTrips = [
  {
    name: "Iceland",
    color: "#6f4f1c",
    date: "October 2024",
    route: "",   // e.g. "routes/iceland.gpx"
    stops: [
      {
        title: "Reykjavik",
        lat: 64.1355, lng: -21.8954,
        emoji: "🇮🇸",
        photos: ["photos/Reykavik.jpg", "photos/Reykavik1.jpg"],
        story: `Write about this stop.`
      },
      {
        title: "Landmannalaugar",
        lat: 63.9881817, lng: -19.0727105,
        emoji: "♨️",
        photos: ["photos/Landmannalaugar.jpg"],
        story: `Write about this stop.`
      },
      {
        title: "Kerlingarfjoll",
        lat: 64.6500, lng: -19.2500,
        emoji: "🏔️",
        photos: ["photos/Kerlingarfjoll.jpg", "photos/Kerlingarfjoll1.jpg"],
        story: `Write about this stop.`
      },
      {
        title: "Svinafellsjökull",
        lat: 64.0086, lng: -16.8744,
        emoji: "🧊",
        photos: ["photos/Svinafellsjökull.jpg"],
        story: `Write about this stop.`
      }
    ]
  },
  {
    name: "Charlevoix",
    color: "#c0773a",
    date: "October 2024",
    route: "",   // e.g. "routes/charlevoix.gpx"
    stops: [
      {
        title: "Leaving Montreal",
        lat: 45.5019, lng: -73.5674,
        emoji: "🚗",
        photos: [],
        story: `Write about this stop.`
      },
      {
        title: "Parc national des Grands-Jardins",
        lat: 47.6833329, lng: -70.8499999,
        emoji: "⛺",
        photos: [],
        story: `Write about this stop.`
      },
      {
        title: "Saguenay",
        lat: 48.4280, lng: -71.0686,
        emoji: "🍺",
        photos: [],
        story: `Write about this stop.`
      }
    ]
  },
  {
    name: "Tadoussac",
    color: "#3f7f8c",
    date: "October 2024",
    route: "",   // e.g. "routes/tadoussac.gpx"
    stops: [
      {
        title: "Tadoussac dunes",
        lat: 48.15, lng: -69.716667,
        emoji: "🐋",
        photos: [],
        story: `Write about this stop.`
      },
      {
        title: "Sainte-Rose-du-Nord",
        lat: 48.3906, lng: -70.5361,
        emoji: "🏘️",
        photos: [],
        story: `Write about this stop.`
      },
      {
        title: "Hautes-Gorges-de-la-Rivière-Malbaie",
        lat: 47.9167, lng: -70.4833,
        emoji: "🥾",
        photos: [],
        story: `Write about this stop.`
      }
    ]
  }
];


/* ================= road trip machinery ================= */

// All stops of all road trips, in order, each knowing its trip
function roadStops() {
  return roadTrips.flatMap(t =>
    t.stops.map((s, n) => ({ ...s, trip: t, stopNum: n + 1, date: s.date || t.date }))
  );
}

// Draws every road trip's route onto the map layer
function drawRoutes(layer) {
  // Own sub-group: if you switch maps before a route finishes
  // loading, it quietly lands nowhere instead of on the wrong map.
  const group = L.layerGroup().addTo(layer);

  roadTrips.forEach(t => {
    const color = t.color || ROAD_COLOR;
    const dashed = () => L.polyline(t.stops.map(s => [s.lat, s.lng]), {
      color, weight: 3, dashArray: "2 10", lineCap: "round", opacity: .85
    }).addTo(group);

    if (!t.route) { dashed(); return; }

    loadRoute(t.route)
      .then(lines => {
        L.polyline(lines, { color: "white", weight: 8, opacity: .9, lineJoin: "round" }).addTo(group);
        L.polyline(lines, { color, weight: 4.5, opacity: .95, lineJoin: "round" }).addTo(group);
      })
      .catch(err => {
        console.warn(`Couldn't load the route "${t.route}", using a dashed line instead.`, err);
        dashed();
      });
  });

  // Legend with each trip's colour (only when there's more than one)
  const legend = document.getElementById("legend");
  if (roadTrips.length > 1) {
    legend.innerHTML = roadTrips
      .map(t => `<span><i style="background:${t.color || ROAD_COLOR}"></i>${t.name}</span>`).join("");
    legend.classList.remove("hidden");
  }
}

// Loads a route file once and remembers it
const routeCache = {};
function loadRoute(url) {
  if (!routeCache[url]) {
    routeCache[url] = fetch(url)
      .then(r => { if (!r.ok) throw new Error("File not found (" + r.status + ")"); return r.text(); })
      .then(text => url.toLowerCase().endsWith(".gpx") ? parseGPX(text) : parseGeoJSON(JSON.parse(text)));
    routeCache[url].catch(() => delete routeCache[url]);
  }
  return routeCache[url];
}

// GPX files (gpx.studio, Strava, AllTrails, GPS watches…)
function parseGPX(text) {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  const toLine = (parent, tag) =>
    [...parent.getElementsByTagName(tag)].map(pt => [+pt.getAttribute("lat"), +pt.getAttribute("lon")]);

  let lines = [...doc.getElementsByTagName("trkseg")].map(seg => toLine(seg, "trkpt"));
  if (!lines.some(l => l.length > 1)) {
    lines = [...doc.getElementsByTagName("rte")].map(rte => toLine(rte, "rtept"));
  }
  lines = lines.filter(l => l.length > 1);
  if (!lines.length) throw new Error("No route found in the GPX file");
  return lines;
}

// GeoJSON files (geojson.io, etc.)
function parseGeoJSON(gj) {
  const lines = [];
  const flip = coords => coords.map(c => [c[1], c[0]]);  // GeoJSON is [lng, lat]
  const add = g => {
    if (!g) return;
    if (g.type === "LineString") lines.push(flip(g.coordinates));
    else if (g.type === "MultiLineString") g.coordinates.forEach(l => lines.push(flip(l)));
    else if (g.type === "GeometryCollection") g.geometries.forEach(add);
  };
  const items = gj.type === "FeatureCollection" ? gj.features : [gj];
  items.forEach(f => add(f.type === "Feature" ? f.geometry : f));
  if (!lines.length) throw new Error("No line found in the GeoJSON file");
  return lines;
}
