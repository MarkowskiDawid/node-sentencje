import fs from 'node:fs';

const PLIK = 'dane/sentencje.json';

console.log('B. start');
fs.readFile(PLIK, 'utf8', (err, tekst) => {
  if (err) {
    console.error('B. blad:', err.message);
    return;
  }
  console.log(`B. wczytano ${tekst.length} znakow`);
});
console.log('B. koniec');