import fs from 'fs';

async function fetchCsv() {
  try {
    const res = await fetch("https://docs.google.com/spreadsheets/d/1BCjHgu2EFSxDWyZsUMIRQ0t0ixhWEj--AnwUU-36fdw/export?format=csv&gid=474751515");
    const text = await res.text();
    fs.writeFileSync('spreadsheet2.csv', text);
    console.log('Downloaded spreadsheet2.csv');
  } catch(e) {
    console.error(e);
  }
}
fetchCsv();
