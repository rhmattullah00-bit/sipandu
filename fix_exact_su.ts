import fs from 'fs';

const gridPoints = [
  // Green
  { x: 72, y: 4, active: true },
  { x: 61, y: 36, active: true },
  { x: 43, y: 75, active: true },
  { x: 30, y: 80, active: true },
  { x: 38, y: 86, active: true },
  // Red
  { x: 68, y: 15, active: false },
  { x: 93, y: 21, active: false },
  { x: 35, y: 20, active: false },
  { x: 49, y: 44, active: false },
  { x: 50, y: 50, active: false },
  { x: 69, y: 31, active: false },
  { x: 27, y: 58, active: false },
  { x: 27, y: 72, active: false },
  { x: 49, y: 69, active: false }, 
  { x: 67, y: 70, active: false },
  { x: 59, y: 79, active: false },
  { x: 61, y: 95, active: false },
];

let points: string[] = [];
let idCounter = 1;

gridPoints.forEach((p) => {
  let lng = 117.5250 + (p.x / 100) * 0.02;
  let lat = 0.5050 - (p.y / 100) * 0.02;
  points.push(`  { id: ${idCounter++}, name: "Pos Sangatta Utara ${idCounter}", lat: ${lat.toFixed(5)}, lng: ${lng.toFixed(5)}, active: ${p.active} }`);
});

const content = fs.readFileSync('src/pages/Dashboard.tsx', 'utf-8');
const regex = /const posPoints = \[\s*(?:.|\n)*?\];/;
const newStr = `const posPoints = [\n${points.join(",\n")}\n];`;
const newContent = content.replace(regex, newStr);

fs.writeFileSync('src/pages/Dashboard.tsx', newContent);
console.log("Deleted all old points and applied EXACT points for Sangatta Utara map fragment.");
