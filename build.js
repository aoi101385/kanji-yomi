// template.html と data.js から index.html を作る: node build.js
const fs = require('fs');
const read = f => fs.readFileSync(__dirname + '/' + f, 'utf8');
fs.writeFileSync(__dirname + '/index.html', read('template.html').replace('/*DATA*/', () => read('data.js')));
