import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
const root = execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim();
const {loadSculta}=await import(pathToFileURL(path.join(root,'sculta-3d/lib/index.mjs')));
const sculta=await loadSculta();
const [folder,destination]=process.argv.slice(2);
// Each independent group fits in the WASM asset cache. Join the flat
// indexed scenes without transforming or resampling the exported meshes.
const scenes=[],chunks=[];
let commands=[],assets=[],size=0;
function flush(){
  if(!commands.length)return;
  const session=sculta.createSession();
  try{
    for(const [name,obj] of assets){
      const status=session.insertAsset(name,obj);
      if(status!=='OK')throw Error(name+' '+status);
    }
    const result=session.eval(commands.join('\n'),{strict:false});
    if(result.boolean_approximate)throw Error(result.text.slice(-440));
    const bytes=Buffer.from(session.exportSceneBytes('glb'));
    const end=20+bytes.readUInt32LE(12);
    const scene=JSON.parse(bytes.subarray(20,end));
    for(const node of scene.nodes){
      const check=node.extras.sculta;
      if(!check.watertight || check.non_manifold_edges)throw Error(node.name+' invalid topology');
    }
    scenes.push(scene);
    chunks.push(bytes.subarray(end+8));
  }finally{session.free()}
  commands=[];assets=[];size=0;
}
const source=fs.readFileSync(path.join(folder,'scene.sculta'),'utf8');
for(const line of source.split('\n')){
  const name=line.match(/load\("([^"]+)"\)/)?.[1];
  if(name){
    const obj=fs.readFileSync(path.join(folder,name));
    if(size+obj.length>1750000 || assets.length>=12)flush();
    assets.push([name,obj]);
    size+=obj.length;
  }
  commands.push(line);
}
flush();
const scene=scenes[0];
let offset=chunks[0].length;
for(let i=1;i<scenes.length;i++){
  const next=scenes[i];
  for(const v of next.bufferViews)v.byteOffset=(v.byteOffset??0)+offset;
  for(const a of next.accessors)a.bufferView+=scene.bufferViews.length;
  for(const m of next.meshes)for(const part of m.primitives){
    part.material+=scene.materials.length;
    part.indices+=scene.accessors.length;
    for(const k in part.attributes)part.attributes[k]+=scene.accessors.length;
  }
  for(const n of next.nodes){
    n.mesh+=scene.meshes.length;
    scene.scenes[0].nodes.push(scene.nodes.length);
    scene.nodes.push(n);
  }
  for(const k of ['bufferViews','accessors','meshes','materials'])scene[k].push(...next[k]);
  scene.extensionsUsed=[...new Set([...(scene.extensionsUsed??[]),...(next.extensionsUsed??[])])];
  offset+=chunks[i].length;
}
scene.buffers[0].byteLength=offset;
const json=Buffer.from(JSON.stringify(scene));
const padded=Buffer.alloc(Math.ceil(json.length/4)*4,32);
json.copy(padded);
const header=Buffer.alloc(20),bin=Buffer.alloc(8);
header.write('glTF');header.writeUInt32LE(2,4);
header.writeUInt32LE(offset+padded.length+28,8);
header.writeUInt32LE(padded.length,12);header.write('JSON',16);
bin.writeUInt32LE(offset);bin.write('BIN',4);
fs.writeFileSync(destination,Buffer.concat([header,padded,bin,...chunks]));
