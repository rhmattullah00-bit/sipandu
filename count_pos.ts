import fs from 'fs';

const content = fs.readFileSync('src/pages/Dashboard.tsx', 'utf-8');
const regex = /const posPoints = (\[(?:.|\n)*?\]);/;
const match = content.match(regex);
if (match) {
    const arr = eval(match[1]);
    const active = arr.filter((x: any) => x.active).length;
    const inactive = arr.filter((x: any) => !x.active).length;
    console.log(`Total: ${arr.length}, Active: ${active}, Inactive: ${inactive}`);
} else {
    console.log("No posPoints found");
}
