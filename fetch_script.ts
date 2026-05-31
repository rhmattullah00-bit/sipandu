async function main() {
  const url = 'https://docs.google.com/spreadsheets/d/1qtCRM_VcpoOtqlQ46sg29phX-cpuphavXd3Og3NYx0U/export?format=csv';
  
  try {
    const res = await fetch(url);
    const text = await res.text();
    
    // Quick CSV parse
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    // Find header
    let headerIdx = -1;
    for(let i=0; i<lines.length; i++) {
      if(lines[i].toLowerCase().includes('nama pos kamling') || lines[i].toLowerCase().includes('nama poskamling')) {
        headerIdx = i;
        break;
      }
    }
    
    if (headerIdx === -1) {
      console.log('Header not found. Printing first few lines:');
      console.log(lines.slice(0, 10).join('\n'));
      return;
    }
    
    const headers = lines[headerIdx].split(',').map(h => h.trim());
    const data = lines.slice(headerIdx + 1).map(line => {
      const parts = line.split(',');
      const obj: any = {};
      headers.forEach((h, i) => obj[h] = parts[i]);
      return obj;
    }).filter(row => row['Nama Pos Kamling'] || row['Nama Poskamling']);
    
    const output = data.map((row, index) => {
        const id = row['No'] || String(index + 1);
        const name = row['Nama Pos Kamling'] || row['Nama Poskamling'] || '-';
        let area = row['RT'] || row['Alamat'] || '-';
        if(area && !area.toLowerCase().includes('rt')) area = 'RT. ' + area;
        const pj = row['Penanggung Jawab'] || '-';
        const status = row['Keterangan'] === 'Aktif' ? 'Aktif' : 'Tidak Aktif';
        const phone = row['Kontak Person'] || '';
        
        return `            { id: '${id}', name: '${name}', area: '${area}', pj: '${pj}', status: '${status}'${phone ? `, phone: '${phone}'` : ''} }`;
    });
    
    console.log(`          tableData={[`);
    console.log(output.join(',\n'));
    console.log(`          ]}`);

  } catch(e) {
    console.error(e);
  }
}
main();
