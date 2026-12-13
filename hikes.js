/* =========================================================
   🥾 HIKES
   Works just like roadtrips.js. Each hike has:
   - name:   the hike's name
   - nickname: (optional) a fun name, shown in the list of hikes
   - color:  (optional) its line colour. Leave it out to use the
             Hikes colour from PEOPLE in app.js
   - date:   used for every stop unless a stop has its own date
   - route:  the trail as a GPX file, e.g. "routes/acropole.gpx".
             From AllTrails: alltrails.com → your profile → the
             recorded hike → ⋯ → Export → GPX.
             Leave it "" until you have it (stops get a dashed line).
   - stats:  (optional) shown on the card. Leave any of them out.
             If there's a GPX route, distance and climb are worked
             out from it automatically when you leave them out.
   - stops:  one or more pins along the trail (trailhead, summit,
             a lake…), in order. Same format as all your places.
   ========================================================= */
const hikes = [
  {
    name: "Adirondaks: Cascade and Porter via Cascade Mountain trail",
    date: "June 13th, 2026",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Double peaks in the adirondaks",
        lat: 44.2189217, lng: -73.887363,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: `First hike together! Hard 9.3km hike in the woods. 2 summits, Cascade and Porter. Beautiful views of the Adirondaks. We enjoyed a little snack at the top of Cascade and then continued to Porter. The descent was a bit tricky with all the little bugs swarming around us. Overall a great hike!`
      }
    ]
  },
  {
    name: "L'Acropole des Draveurs",
    date: "October 2026",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Summit of L'Acropole des Draveurs",
        lat: 47.8767192, lng: -70.481418,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: `On our way back from Tadoussac, we decided to do a hike in the Parc National des Grands-Jardins. We chose L'Acropole des Draveurs, which is known for its steep climb and breathtaking views. The first 2km of the trail were the steepest and VERY challenging (well for Mya who may or may not have cried a little), but it was worth it with stunning views of the surrounding mountains and valleys. We took our time to enjoy the scenery and capture some photos sat the top. The summit offered a panoramic view that made the effort worthwhile (I guess). Overall, it was an unforgettable experience!`
      }
    ]
  },
  {
    name: "Kerlingarfjöll: Hveradalir to Hveravellir",
    date: "August 26th, 2026",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Geothermal area of Hveradalir",
        lat: 64.6839115, lng: -19.30376,
        emoji: "⛰️",
        photos: [],
        story: 'We started from our campsite early in the mroning and went through magnificant geothermal areas with rivers and snow al arount. We had an amzing view on Kerlingarfjoll mountain and a big glacier in the distance. This was our first real big hike of Iceland (not counting Thingvillir as we kind of just explored everywhere) and the moment we realized that this would be the most amazing and breathtaking trip ever. There was so many colours in the mountains and rocks, truly a must if you go into the highlands and love geohermal activity'
      }
    ]
  },
   {
    name: "Kerlingarfjöll: hot springs (swimming)",
    date: "August 26th, 2026",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Swimming in the hot springs",
        lat: 64.673874, lng: -19.294064,   
        emoji: "⛰️",
        photos: [],
        story: `Fun day starting from our campsite in Landmannalaugar. This was a moderate to hard 16.1km hike. We enjoyed the beautiful views of the surrounding mountains and valleys. The highlight of the hike was definitely the summit of Mount Skalli, which offered a panoramic view of the area with vast mountains all around us and our campsite at the bottom . Overall, a great hike with stunning scenery!`
      }
    ]
  },
   {
    name: "Mount Skalli Loop",
    date: "August 29th, 2024",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Mount Skalli summit",
        lat: 47.9446, lng: -70.4963,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: `Fun day starting from our campsite in Landmannalaugar. This was a moderate to hard 16.1km hike. We enjoyed the beautiful views of the surrounding mountains and valleys. The highlight of the hike was definitely the summit of Mount Skalli, which offered a panoramic view of the area with vast mountains all around us and our campsite at the bottom . Overall, a great hike with stunning scenery!`
      }
    ]
  },
  {
    name: "Haifoss waterfall",
    date: "August 30th, 2026",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Haifoss waterfall",
        lat: 47.9446, lng: -70.4963,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: 'Most beautiful pair of waterfalls we have ever seen. You can either stay at the top to view both waterfalls from above or go down a moderate hike to be at the feet of these massive falls... Of course we needed to go down. We took our time to enjoy the scenery and capture some photos. A need to see if you go to Iceland!'
      }
    ]
  },
    {
    name: "Fimmvörðuháls trail",
    date: "August 31st, 2026",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Skógar to Þórsmörk",
        lat: 47.9446, lng: -70.4963,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: `Write about this hike.`
      }
    ]
  },
   {
    name: "Múlaglijúfur canyon",
    date: "September 1st, 2026",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Summit of L'Acropole des Draveurs",
        lat: 47.9446, lng: -70.4963,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: `A pretty fun and moderate 7.7km hike in the canyon. The trail was well marked and easy to follow. We enjoyed the beautiful views of the canyon and the surrounding mountains. The highlight of the hike was definitely the waterfalls that you can see along the trail. Thomas took a bunch of photos of Mya that were absolutely phenomenal. Overall, such a recommendable hike which breathtaking views the whole time!`
      }
    ]
  },
   {
    name: "Mont du Lac des Cygnes",
    date: "October 12th, 2024",
    route: "",   // e.g. "routes/lac-des-cygnes.gpx"
    stats: { distance: "9.58km", elevation: "458m", time: "2 h 31 min" },
    stops: [
      {
        title: "Summit of Mont du Lac des Cygnes",
        lat: 47.6977, lng: -70.8327,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: `Write about this hike.`
      }
    ]
  },
   {
    name: "Mont du Dome",
    date: "October 2024",
    route: "",   // e.g. "routes/acropole.gpx"
    stats: { distance: "", elevation: "", time: "" },   // e.g. "10 km", "800 m", "5 h"
    stops: [
      {
        title: "Summit of L'Acropole des Draveurs",
        lat: 47.9446, lng: -70.4963,   // approximate: check in Google Maps
        emoji: "⛰️",
        photos: [],
        story: `Write about this hike.`
      }
    ]
  },
];
