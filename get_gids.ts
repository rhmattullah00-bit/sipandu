async function run() {
  const res = await fetch("https://docs.google.com/spreadsheets/d/1BCjHgu2EFSxDWyZsUMIRQ0t0ixhWEj--AnwUU-36fdw/htmlview");
  const text = await res.text();
  const gids = [...text.matchAll(/gid=([0-9]+)/g)].map(m => m[1]);
  console.log([...new Set(gids)]);
}
run();
