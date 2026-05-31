import fs from 'fs';

const content = fs.readFileSync('src/pages/Dashboard.tsx', 'utf-8');
const pointsStr = fs.readFileSync('pos2.txt', 'utf-8');

const regex = /const posPoints = \[\s*(?:.|\n)*?\];/;
const newStr = `const posPoints = [\n${pointsStr}\n];`;

const newContent = content.replace(regex, newStr);

fs.writeFileSync('src/pages/Dashboard.tsx', newContent);
