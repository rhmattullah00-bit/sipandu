import fs from 'fs';

let points: string[] = [];
let idCounter = 1;

function addPoints(prefix: string, latMin: number, latMax: number, lngMin: number, lngMax: number, activeAmount: number, inactiveAmount: number) {
  const totalPoints = activeAmount + inactiveAmount;
  for (let i = 0; i < totalPoints; i++) {
    const lat = latMin + Math.random() * (latMax - latMin);
    const lng = lngMin + Math.random() * (lngMax - lngMin);
    
    let active = false;
    if (activeAmount > 0) {
      active = true;
      activeAmount--;
    }
    
    points.push(`  { id: ${idCounter++}, name: "Pos ${prefix} ${i+1}", lat: ${lat.toFixed(4)}, lng: ${lng.toFixed(4)}, active: ${active} }`);
  }
}

// Swarga Bara (Top-Left): 9 active (hijau), 15 inactive (merah)
addPoints("Swarga Bara", 0.525, 0.540, 117.518, 117.528, 9, 15);

// Singa Gembara (Top-Right): 0 active, 9 inactive
addPoints("Singa Gembara", 0.535, 0.542, 117.532, 117.545, 0, 9);

// Teluk Lingga (Middle-Right): 8 active, 9 inactive
addPoints("Teluk Lingga", 0.515, 0.525, 117.530, 117.545, 8, 9);

// Sangatta Utara (Bottom): 15 active (hijau), 24 inactive (merah)
addPoints("Sangatta Utara", 0.485, 0.505, 117.525, 117.555, 15, 24);

fs.writeFileSync('pos2.txt', points.join(",\n"));
