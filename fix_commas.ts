import fs from 'fs';

let content = fs.readFileSync('src/pages/Dashboard.tsx', 'utf-8');
// Fix missing commas in the posPoints array!
content = content.replace(/}(?=\s*\{)/g, "},");
// wait, the problem is they don't have commas:
// { id: 1, ... }
// { id: 2, ... }

// Let's just do it cleanly using a regex targeting `active: (true|false) }` to `},`
content = content.replace(/active: (true|false) }\s*(?=\{ id:)/g, "active: $1 },\n  ");

fs.writeFileSync('src/pages/Dashboard.tsx', content);
