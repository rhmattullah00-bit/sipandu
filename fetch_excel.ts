import XLSX from 'xlsx';
import fs from 'fs';

async function fetchExcel() {
    const res = await fetch("https://docs.google.com/spreadsheets/d/1BCjHgu2EFSxDWyZsUMIRQ0t0ixhWEj--AnwUU-36fdw/export?format=xlsx");
    const buffer = await res.arrayBuffer();
    const wb = XLSX.read(buffer, { type: 'buffer' });
    
    let allData = {};
    for (const sheetName of wb.SheetNames) {
        const ws = wb.Sheets[sheetName];
        allData[sheetName] = XLSX.utils.sheet_to_json(ws);
    }
    fs.writeFileSync('all_sheets.json', JSON.stringify(allData, null, 2));
    console.log("Extracted sheets:", wb.SheetNames);
}

fetchExcel();
