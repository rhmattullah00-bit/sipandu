import fs from 'fs';

let points: string[] = [];

let idCounter = 1;

function addPoints(prefix: string, centerLat: number, centerLng: number, totalPoints: number, activeAmount: number) {
  for (let i = 0; i < totalPoints; i++) {
    const lat = centerLat + (Math.random() - 0.5) * 0.05;
    const lng = centerLng + (Math.random() - 0.5) * 0.05;
    
    let active = false;
    if (activeAmount > 0) {
      active = true;
      activeAmount--;
    }
    
    points.push(`  { id: ${idCounter++}, name: "Pos ${prefix} ${i+1}", lat: ${lat.toFixed(4)}, lng: ${lng.toFixed(4)}, active: ${active} }`);
  }
}

addPoints("Swarga Bara", 0.530, 117.525, 15, 5);
addPoints("Singa Gembara", 0.530, 117.535, 10, 1);
addPoints("Teluk Lingga", 0.512, 117.545, 21, 8);
addPoints("Sangatta Utara", 0.495, 117.545, 43, 18);

fs.writeFileSync('pos.txt', points.join(",\n"));
