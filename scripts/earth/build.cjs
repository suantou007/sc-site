// node scripts/earth/build.cjs <earth-online source tree with dependencies>
// Build just the local exhibition. Do not bundle the Android app or the AI service.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2]);
const esbuild = require(path.join(root, 'node_modules/esbuild'));
const dest = path.resolve(__dirname, '../../earth');
const read = file => fs.readFileSync(file, 'utf8');
const data = (file, mime) => 'data:' + mime + ';base64,' + fs.readFileSync(file).toString('base64');
const media = {};
for (const key of ['beads', 'camera', 'cocktail']) {
  for (const name of ['souvenir-' + key + '.glb', 'model-cover-' + key + '.webp']) {
    const src = '/assets/life/' + name;
    media[src] = data(path.join(root, 'public', src), name.endsWith('.glb') ? 'model/gltf-binary' : 'image/webp');
  }
}
media.station = data(path.join(root, 'public/assets/life/archive-station.webp'), 'image/webp');
async function build(){
  const result = await esbuild.build({
    stdin:{contents:read(path.join(__dirname,'show.tsx')),resolveDir:root,loader:'tsx'},
    jsx:'automatic',target:'es2022',bundle:true,minify:true,write:false,format:'iife',outfile:'hall.js',
    loader:{'.jpg':'dataurl','.webp':'dataurl','.png':'dataurl'},
    define:{'process.env.NODE_ENV':'"production"'},
    banner:{js:'/* Earth Online · see NOTICE.txt */\nconst bundledMedia='+JSON.stringify(media)+';'},
    plugins:[{name:'embed-models',setup(build){
      // The public gallery owns the render loop. Feed our optional camera into
      // that same loop, keeping streaming, lighting and still-frame rendering.
      build.onLoad({filter:/[\\/]gallery[\\/]room\.ts$/}, ({path:file})=>{
        let code=read(file);
        const replace=(source,next)=>{
          if(code.split(source).length!==2) throw Error('Check gallery camera hook: '+source);
          code=code.replace(source,next);
        };
        replace('if(disposed||context.isContextLost()||!w||!h)return;',
          'if(disposed||options.orbit?.paused||context.isContextLost()||!w||!h)return;');
        replace('const moving=walk.tick(now,dt);',
          'const shot=options.orbit?.frame(pose,dt,camera.aspect);const moving=shot?.moving??walk.tick(now,dt);const zoom=shot?.zoom??walk.zoom;');
        replace('camera.zoom!==walk.zoom','camera.zoom!==zoom');
        replace('camera.zoom=walk.zoom','camera.zoom=zoom');
        replace('(selected>=0?halls.has(selected):halls.size)',
          '(options.orbit?pivots.size>=3:selected>=0?halls.has(selected):halls.size)');
        return {loader:'ts',contents:code};
      });
      // Retain the source model IDs for the room's custom mounts, including the camera.
      build.onLoad({filter:/[\\/]gallery[\\/]useRoom\.ts$/}, ({path: file})=>{
        const code=read(file);
        if (!code.includes('return model;')) throw Error('Check the new model resolver before publishing');
        return {loader:'ts',contents:code.replace('return model;', 'return bundledMedia[model];')};
      });
    }}]
  });
  for(const file of result.outputFiles) fs.writeFileSync(path.join(dest,path.basename(file.path)), file.contents);
}
build().catch(e=>{console.error(e);process.exitCode=1});
