import Papa from 'papaparse';

const fetchLiveData = async () => {
    const response = await fetch('https://docs.google.com/spreadsheets/d/1oevi9ZTHIPeMNYOAx_kmgk6OIjRIojdlDE0X-R1iiiQ/export?format=csv');
    const csvT = await response.text();
    Papa.parse(csvT, {
      header: false,
      complete: (results) => {
        const data = results.data as string[][];
        const headerIndex = data.findIndex(row => 
          row && row.some(cell => typeof cell === 'string' && (cell.toLowerCase().includes('nama pos kamling') || cell.toLowerCase().includes('nama poskamling')))
        );

        if (headerIndex !== -1) {
          const headers = data[headerIndex].map(h => typeof h === 'string' ? h.trim() : '');
          console.log("Headers:", headers);
          const parsedData = data.slice(headerIndex + 1)
            .map((row, index) => {
              const obj: any = {};
              headers.forEach((h, i) => {
                if (h) obj[h] = row[i];
              });
              return obj;
            })
            .filter(row => row['Nama Pos Kamling'] || row['Nama Poskamling'])
            console.log("Parsed rows:", parsedData.length);
            console.log("First row:", parsedData[0]);
        } else {
            console.log("Header not found");
        }
      }
    });
}
fetchLiveData();
