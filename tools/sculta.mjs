import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
const root = execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim();
const {loadSculta}=await import(pathToFileURL(path.join(root,'sculta-3d/lib/index.mjs')));
const sculta=await loadSculta();
const [folder,destination]=process.argv.slice(2);
const session=sculta.createSession();
try {
  for(const name of fs.readdirSync(folder).reverse())if(name.endsWith('.obj'))session.insertAsset(name,fs.readFileSync(path.join(folder,name)));
  const source=fs.readFileSync(path.join(folder,'scene.sculta'),'utf8');
  // Hair, clothing and the posed body intentionally overlap. Validate the
  // exported components as meshes, without imposing solid-print constraints.
  const result=session.eval(source,{strict:false});
  if(result.boolean_approximate)throw Error(result.text.slice(-440));
  const bytes=Buffer.from(session.exportSceneBytes('glb'));
  const scene=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
  for(const node of scene.nodes){
    const check=node.extras.sculta;
    if(!check.watertight || check.non_manifold_edges)throw Error(node.name+' invalid topology');
  }
  fs.writeFileSync(destination,bytes);
} finally {session.free()}
