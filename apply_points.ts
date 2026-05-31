import fs from 'fs';

const rawPoints: [number, number, boolean, string][] = [
  // Swarga Bara - Red (15)
  [0.540, 117.502, false, "Swarga Bara"], [0.539, 117.505, false, "Swarga Bara"], [0.538, 117.501, false, "Swarga Bara"],
  [0.537, 117.508, false, "Swarga Bara"], [0.543, 117.511, false, "Swarga Bara"], [0.542, 117.513, false, "Swarga Bara"],
  [0.544, 117.514, false, "Swarga Bara"], [0.539, 117.516, false, "Swarga Bara"], [0.537, 117.513, false, "Swarga Bara"],
  [0.534, 117.505, false, "Swarga Bara"], [0.531, 117.506, false, "Swarga Bara"], [0.528, 117.501, false, "Swarga Bara"],
  [0.522, 117.506, false, "Swarga Bara"], [0.528, 117.512, false, "Swarga Bara"], [0.523, 117.511, false, "Swarga Bara"],
  
  // Swarga Bara - Green (9)
  [0.525, 117.517, true, "Swarga Bara"], [0.521, 117.517, true, "Swarga Bara"], [0.520, 117.515, true, "Swarga Bara"],
  [0.518, 117.517, true, "Swarga Bara"], [0.515, 117.518, true, "Swarga Bara"], [0.514, 117.519, true, "Swarga Bara"],
  [0.527, 117.518, true, "Swarga Bara"], [0.523, 117.519, true, "Swarga Bara"], [0.511, 117.519, true, "Swarga Bara"],

  // Singa Gembara - Red (9)
  [0.543, 117.524, false, "Singa Gembara"], [0.541, 117.523, false, "Singa Gembara"], [0.538, 117.524, false, "Singa Gembara"],
  [0.534, 117.523, false, "Singa Gembara"], [0.535, 117.528, false, "Singa Gembara"], [0.529, 117.522, false, "Singa Gembara"],
  [0.527, 117.524, false, "Singa Gembara"], [0.525, 117.523, false, "Singa Gembara"], [0.530, 117.531, false, "Singa Gembara"],

  // Teluk Lingga - Green (9)
  [0.518, 117.560, true, "Teluk Lingga"], [0.508, 117.558, true, "Teluk Lingga"], [0.505, 117.550, true, "Teluk Lingga"],
  [0.516, 117.545, true, "Teluk Lingga"], [0.512, 117.545, true, "Teluk Lingga"], [0.506, 117.533, true, "Teluk Lingga"],
  [0.514, 117.533, true, "Teluk Lingga"], [0.516, 117.530, true, "Teluk Lingga"], [0.514, 117.529, true, "Teluk Lingga"],

  // Teluk Lingga - Red (8)
  [0.517, 117.523, false, "Teluk Lingga"], [0.515, 117.525, false, "Teluk Lingga"], [0.511, 117.526, false, "Teluk Lingga"],
  [0.508, 117.526, false, "Teluk Lingga"], [0.505, 117.528, false, "Teluk Lingga"], [0.502, 117.529, false, "Teluk Lingga"],
  [0.507, 117.534, false, "Teluk Lingga"], [0.504, 117.535, false, "Teluk Lingga"],

  // Sangatta Utara - Green (15)
  [0.485, 117.556, true, "Sangatta Utara"], [0.490, 117.558, true, "Sangatta Utara"], [0.488, 117.562, true, "Sangatta Utara"],
  [0.497, 117.535, true, "Sangatta Utara"], [0.495, 117.535, true, "Sangatta Utara"], [0.494, 117.532, true, "Sangatta Utara"],
  [0.492, 117.533, true, "Sangatta Utara"], [0.484, 117.533, true, "Sangatta Utara"], [0.486, 117.536, true, "Sangatta Utara"],
  [0.485, 117.545, true, "Sangatta Utara"], [0.488, 117.542, true, "Sangatta Utara"], [0.498, 117.519, true, "Sangatta Utara"],
  [0.496, 117.518, true, "Sangatta Utara"], [0.495, 117.525, true, "Sangatta Utara"], [0.492, 117.526, true, "Sangatta Utara"],

  // Sangatta Utara - Red (23)
  [0.498, 117.512, false, "Sangatta Utara"], [0.496, 117.514, false, "Sangatta Utara"], [0.494, 117.511, false, "Sangatta Utara"],
  [0.493, 117.513, false, "Sangatta Utara"], [0.491, 117.512, false, "Sangatta Utara"], [0.488, 117.511, false, "Sangatta Utara"],
  [0.485, 117.512, false, "Sangatta Utara"], [0.482, 117.514, false, "Sangatta Utara"], [0.484, 117.517, false, "Sangatta Utara"],
  [0.487, 117.517, false, "Sangatta Utara"], [0.489, 117.518, false, "Sangatta Utara"], [0.491, 117.519, false, "Sangatta Utara"],
  [0.488, 117.521, false, "Sangatta Utara"], [0.486, 117.522, false, "Sangatta Utara"], [0.484, 117.521, false, "Sangatta Utara"],
  [0.482, 117.522, false, "Sangatta Utara"], [0.480, 117.523, false, "Sangatta Utara"], [0.484, 117.526, false, "Sangatta Utara"],
  [0.487, 117.528, false, "Sangatta Utara"], [0.492, 117.528, false, "Sangatta Utara"], [0.494, 117.530, false, "Sangatta Utara"],
  [0.480, 117.531, false, "Sangatta Utara"], [0.478, 117.531, false, "Sangatta Utara"]
];

let pointsText = `const posPoints = [\n`;
rawPoints.forEach((p, idx) => {
  pointsText += `  { id: ${idx + 1}, name: "Pos Kamling ${p[3]}", lat: ${p[0]}, lng: ${p[1]}, active: ${p[2]} }${idx < rawPoints.length - 1 ? ',' : ''}\n`;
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
