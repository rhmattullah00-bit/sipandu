import fs from 'fs';

let points: string[] = [];
let idCounter = 1;

function addPoint(name: string, lat: number, lng: number, active: boolean) {
  points.push(`  { id: ${idCounter++}, name: "${name} ${idCounter}", lat: ${lat}, lng: ${lng}, active: ${active} }`);
}

// Swarga Bara (24 points: 9 green, 15 red)
const sbReds = [
  [0.537, 117.518], [0.538, 117.519], [0.535, 117.514], [0.532, 117.515], [0.530, 117.513],
  [0.529, 117.519], [0.525, 117.518], [0.531, 117.520], [0.537, 117.524], [0.536, 117.529],
  [0.533, 117.530], [0.530, 117.532], [0.529, 117.527], [0.535, 117.526], [0.528, 117.522]
];
const sbGreens = [
  [0.525, 117.525], [0.526, 117.524], [0.524, 117.525], [0.523, 117.526], [0.524, 117.527],
  [0.521, 117.527], [0.520, 117.526], [0.522, 117.528], [0.521, 117.529]
];

sbReds.forEach(p => addPoint("Pos Swarga Bara", p[0], p[1], false));
sbGreens.forEach(p => addPoint("Pos Swarga Bara", p[0], p[1], true));

// Singa Gembara (9 points: 0 green, 9 red)
const sgReds = [
  [0.541, 117.536], [0.540, 117.538], [0.539, 117.539], [0.536, 117.540], [0.534, 117.542],
  [0.534, 117.537], [0.530, 117.535], [0.528, 117.536], [0.529, 117.538]
];
sgReds.forEach(p => addPoint("Pos Singa Gembara", p[0], p[1], false));

// Teluk Lingga (17 points: 8 green, 9 red)
const tlReds = [
  [0.523, 117.535], [0.522, 117.536], [0.519, 117.534], [0.518, 117.536], [0.517, 117.545],
  [0.514, 117.550], [0.510, 117.540], [0.505, 117.538], [0.508, 117.539]
];
const tlGreens = [
  [0.522, 117.538], [0.520, 117.539], [0.519, 117.540], [0.518, 117.532], [0.515, 117.535],
  [0.514, 117.536], [0.516, 117.538], [0.512, 117.556]
];
tlReds.forEach(p => addPoint("Pos Teluk Lingga", p[0], p[1], false));
tlGreens.forEach(p => addPoint("Pos Teluk Lingga", p[0], p[1], true));

// Sangatta Utara (New visually matching scatter exact to screenshot)
const suPointsRaw = [
  // Green (active) - 15 total
  { x: -4.5, y: 7.5, active: true }, { x: -1.7, y: 7.8, active: true },
  { x: 3.5, y: 9.2, active: true }, { x: 8.5, y: 8.5, active: true },
  { x: -4.2, y: -0.5, active: true }, { x: -8.0, y: -4.0, active: true },
  { x: -7.5, y: -6.5, active: true }, { x: -8.8, y: -8.2, active: true },
  { x: 1.5, y: -1.2, active: true }, { x: 4.5, y: -1.8, active: true },
  { x: 8.5, y: -2.2, active: true }, { x: 3.5, y: -8.5, active: true },
  { x: -2.0, y: 4.0, active: true }, { x: 0.5, y: 6.2, active: true },
  { x: -5.2, y: -2.5, active: true },

  // Red (inactive) - 24 total
  { x: -3.8, y: 5.5, active: false }, { x: -2.8, y: 1.5, active: false },
  { x: 0.8, y: 8.2, active: false }, { x: 1.8, y: 7.5, active: false },
  { x: 4.8, y: 8.5, active: false }, { x: 3.2, y: 3.5, active: false },
  { x: -1.2, y: -1.5, active: false }, { x: -3.5, y: -1.2, active: false },
  { x: -8.2, y: -3.0, active: false }, { x: -7.6, y: -5.2, active: false },
  { x: -6.2, y: -3.8, active: false }, { x: -4.5, y: -4.2, active: false },
  { x: -5.5, y: -5.5, active: false }, { x: -5.5, y: -6.5, active: false },
  { x: -4.2, y: -7.2, active: false }, { x: -6.2, y: -7.5, active: false },
  { x: -4.5, y: -8.5, active: false }, { x: -3.2, y: -8.5, active: false },
  { x: -2.5, y: -9.5, active: false }, { x: 2.2, y: -6.5, active: false },
  { x: 2.5, y: -8.2, active: false }, { x: 2.5, y: -9.5, active: false },
  { x: -1.5, y: -8.2, active: false }, { x: -6.5, y: -5.2, active: false },
];

suPointsRaw.forEach((p) => {
    let lat = (0.4950 + (p.y * 0.0013)).toFixed(4); // Adjust stretching slightly
    let lng = (117.5350 + (p.x * 0.0017)).toFixed(4);
    addPoint("Pos Sangatta Utara", parseFloat(lat), parseFloat(lng), p.active);
});

const content = fs.readFileSync('src/pages/Dashboard.tsx', 'utf-8');
const regex = /const posPoints = \[\s*(?:.|\n)*?\];/;
const newStr = `const posPoints = [\n${points.join(",\n")}\n];`;
const newContent = content.replace(regex, newStr);

fs.writeFileSync('src/pages/Dashboard.tsx', newContent);
console.log("Sangatta Utara points accurately updated to match layout.");
