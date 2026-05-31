import fs from 'fs';

const rawPoints: [number, number, string][] = [
  // Swarga Bara (24 points)
  [0.540, 117.502, "Swarga Bara"], [0.539, 117.505, "Swarga Bara"], [0.538, 117.501, "Swarga Bara"],
  [0.537, 117.508, "Swarga Bara"], [0.543, 117.511, "Swarga Bara"], [0.542, 117.513, "Swarga Bara"],
  [0.544, 117.514, "Swarga Bara"], [0.539, 117.516, "Swarga Bara"], [0.537, 117.513, "Swarga Bara"],
  [0.534, 117.505, "Swarga Bara"], [0.531, 117.506, "Swarga Bara"], [0.528, 117.501, "Swarga Bara"],
  [0.522, 117.506, "Swarga Bara"], [0.528, 117.512, "Swarga Bara"], [0.523, 117.511, "Swarga Bara"],
  [0.525, 117.517, "Swarga Bara"], [0.521, 117.517, "Swarga Bara"], [0.520, 117.515, "Swarga Bara"],
  [0.518, 117.517, "Swarga Bara"], [0.515, 117.518, "Swarga Bara"], [0.514, 117.519, "Swarga Bara"],
  [0.527, 117.518, "Swarga Bara"], [0.523, 117.519, "Swarga Bara"], [0.511, 117.519, "Swarga Bara"],

  // Singa Gembara (9 points)
  [0.543, 117.524, "Singa Gembara"], [0.541, 117.523, "Singa Gembara"], [0.538, 117.524, "Singa Gembara"],
  [0.534, 117.523, "Singa Gembara"], [0.535, 117.528, "Singa Gembara"], [0.529, 117.522, "Singa Gembara"],
  [0.527, 117.524, "Singa Gembara"], [0.525, 117.523, "Singa Gembara"], [0.530, 117.531, "Singa Gembara"],

  // Teluk Lingga (17 points)
  [0.518, 117.560, "Teluk Lingga"], [0.508, 117.558, "Teluk Lingga"], [0.505, 117.550, "Teluk Lingga"],
  [0.516, 117.545, "Teluk Lingga"], [0.512, 117.545, "Teluk Lingga"], [0.506, 117.533, "Teluk Lingga"],
  [0.514, 117.533, "Teluk Lingga"], [0.516, 117.530, "Teluk Lingga"], [0.514, 117.529, "Teluk Lingga"],
  [0.517, 117.523, "Teluk Lingga"], [0.515, 117.525, "Teluk Lingga"], [0.511, 117.526, "Teluk Lingga"],
  [0.508, 117.526, "Teluk Lingga"], [0.505, 117.528, "Teluk Lingga"], [0.502, 117.529, "Teluk Lingga"],
  [0.507, 117.534, "Teluk Lingga"], [0.504, 117.535, "Teluk Lingga"],

  // Sangatta Utara (38 points)
  [0.485, 117.556, "Sangatta Utara"], [0.490, 117.558, "Sangatta Utara"], [0.488, 117.562, "Sangatta Utara"],
  [0.497, 117.535, "Sangatta Utara"], [0.495, 117.535, "Sangatta Utara"], [0.494, 117.532, "Sangatta Utara"],
  [0.492, 117.533, "Sangatta Utara"], [0.484, 117.533, "Sangatta Utara"], [0.486, 117.536, "Sangatta Utara"],
  [0.485, 117.545, "Sangatta Utara"], [0.488, 117.542, "Sangatta Utara"], [0.498, 117.519, "Sangatta Utara"],
  [0.496, 117.518, "Sangatta Utara"], [0.495, 117.525, "Sangatta Utara"], [0.492, 117.526, "Sangatta Utara"],
  [0.498, 117.512, "Sangatta Utara"], [0.496, 117.514, "Sangatta Utara"], [0.494, 117.511, "Sangatta Utara"],
  [0.493, 117.513, "Sangatta Utara"], [0.491, 117.512, "Sangatta Utara"], [0.488, 117.511, "Sangatta Utara"],
  [0.485, 117.512, "Sangatta Utara"], [0.482, 117.514, "Sangatta Utara"], [0.484, 117.517, "Sangatta Utara"],
  [0.487, 117.517, "Sangatta Utara"], [0.489, 117.518, "Sangatta Utara"], [0.491, 117.519, "Sangatta Utara"],
  [0.488, 117.521, "Sangatta Utara"], [0.486, 117.522, "Sangatta Utara"], [0.484, 117.521, "Sangatta Utara"],
  [0.482, 117.522, "Sangatta Utara"], [0.480, 117.523, "Sangatta Utara"], [0.484, 117.526, "Sangatta Utara"],
  [0.487, 117.528, "Sangatta Utara"], [0.492, 117.528, "Sangatta Utara"], [0.494, 117.530, "Sangatta Utara"],
  [0.480, 117.531, "Sangatta Utara"], [0.478, 117.531, "Sangatta Utara"]
];

function shuffle(array: any[]) {
  // Use a seeded or predictable random for consistency if we want, or just random
  // Math.random() is fine for fixing the clustering issue.
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

const desaCounts: Record<string, { active: number, inactive: number }> = {
  "Swarga Bara": { active: 9, inactive: 15 },
  "Singa Gembara": { active: 0, inactive: 9 },
  "Teluk Lingga": { active: 9, inactive: 8 },
  "Sangatta Utara": { active: 15, inactive: 23 }
};

const finalPoints: any[] = [];

for (const desa in desaCounts) {
  const points = rawPoints.filter(p => p[2] === desa);
  shuffle(points);
  const activeCount = desaCounts[desa].active;
  for (let i = 0; i < points.length; i++) {
    finalPoints.push({
      lat: points[i][0],
      lng: points[i][1],
      active: i < activeCount,
      desa: points[i][2]
    });
  }
}

let pointsText = `const posPoints = [\n`;
finalPoints.forEach((p, idx) => {
  pointsText += `  { id: ${idx + 1}, name: "Pos Kamling ${p.desa}", lat: ${p.lat}, lng: ${p.lng}, active: ${p.active} }${idx < finalPoints.length - 1 ? ',' : ''}\n`;
});
pointsText += `];`;

const filesToUpdate = ['src/pages/DistributionMap.tsx', 'src/pages/Dashboard.tsx'];
filesToUpdate.forEach(file => {
  if (fs.existsSync(file)) {
    const content = fs.readFileSync(file, 'utf-8');
    const regex = /const posPoints = \[\s*(?:.|\n)*?\];/;
    if (regex.test(content)) {
      const newContent = content.replace(regex, pointsText);
      fs.writeFileSync(file, newContent);
      console.log(`Updated ${file}`);
    } else {
      console.log(`Could not find posPoints array in ${file}`);
    }
  }
});
