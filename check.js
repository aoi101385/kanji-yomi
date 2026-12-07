const fs = require('fs');
const KANJI = new Function(fs.readFileSync(__dirname + '/data.js', 'utf8') + ';return KANJI')();
const expected = { 1: 80, 2: 160, 3: 200, 4: 202, 5: 193, 6: 191 };
const seen = new Map();
for (const g in expected) {
  const rows = KANJI[g].trim().split('\n');
  console.log(g, rows.length, '/', expected[g]);
  for (const row of rows) {
    const p = row.split(' ');
    const [head, read, , word, wread] = p;
    const k = head && head[0];
    if (p.length !== 5) console.log('  columns', row);
    else {
      if (!/^[ぁ-ゖー]+$/.test(read) || !/^[ぁ-ゖー]+$/.test(wread)) console.log('  reading', row);
      if (!word.includes(k)) console.log('  word lacks kanji', row);
      if (!/^.[ぁ-ゖ]*$/.test(head) || !read.endsWith(head.slice(1))) console.log('  okurigana', row);
    }
    if (seen.has(k)) console.log('  duplicate', k, seen.get(k), g);
    seen.set(k, g);
  }
}
console.log('total', seen.size);
