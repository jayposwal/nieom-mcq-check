// Run with Node to create a portable offline page from the published sources.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const app = read('index.html').replace('<script src="checker.js"></script>',
  () => '<script>\n'+read('checker.js')+'\n</script>');
fs.writeFileSync(path.join(__dirname,'NIEOM-MCQ-Check.html'),
  app+'\n<!--\n'+read('LICENSE')+'-->\n');
