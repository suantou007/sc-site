// node scripts/scenes/build.cjs <project with three@0.183.2 and esbuild installed>
const path = require('node:path');
const packages = path.resolve(process.argv[2] || '.', 'node_modules');
const esbuild = require(path.join(packages,'esbuild'));
esbuild.buildSync({
  entryPoints:['model','carousel'].map(name => path.join(__dirname,name+'.mjs')),
  nodePaths:[packages],bundle:true,minify:true,format:'iife',target:'es2022',
  banner:{js:'/* Three.js r183 · see ../../mazu/THREE-LICENSE.txt */'},
  outdir:path.resolve(__dirname,'../../site/scenes')
});
