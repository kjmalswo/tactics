'use strict';
// Sculta writes a flat, indexed glTF scene. Bake part transforms once and
// retain the joint ID so the complete figure needs just one draw call.
function readFigure(bytes){
  const view=new DataView(bytes);
  const length=view.getUint32(12,true),base=28+length;
  const scene=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,length)));
  const data=[],indices=[];
  function attribute(key,width){
    const a=scene.accessors[key],v=scene.bufferViews[a.bufferView];
    const Type={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
    return new Type(bytes,base+(v.byteOffset||0)+(a.byteOffset||0),a.count*width);
  }
  const joints={body:0,head:1,armR:2,armL:3,legR:4,legL:5,cape:6};
  for(const node of scene.nodes){
    const joint=joints[node.name.split('_')[0]];
    const [a,b,c,w]=node.rotation||[0,0,0,1];
    const [sx,sy,sz]=node.scale||[1,1,1], [tx,ty,tz]=node.translation||[0,0,0];
    function rotate(x,y,z){
      const i=2*(b*z-c*y),j=2*(c*x-a*z),k=2*(a*y-b*x);
      return [x+w*i+b*k-c*j,y+w*j+c*i-a*k,z+w*k+a*j-b*i];
    }
    for(const primitive of scene.meshes[node.mesh].primitives){
      const mat=scene.materials[primitive.material];
      const pbr=mat.pbrMetallicRoughness;
      const [r,g,blue]=pbr.baseColorFactor;
      const pos=attribute(primitive.attributes.POSITION,3),normal=attribute(primitive.attributes.NORMAL,3);
      const offset=data.length/12;
      for(const i of attribute(primitive.indices,1))indices.push(offset+i);
      for(let i=0;i<pos.length;i+=3){
        const [x,y,z]=rotate(pos[i]*sx,pos[i+1]*sy,pos[i+2]*sz);
        const n=rotate(normal[i]/sx,normal[i+1]/sy,normal[i+2]/sz);
        data.push(x+tx,y+ty,z+tz,...n,r,g,blue,pbr.metallicFactor,mat.emissiveFactor?1:0,joint);
      }
    }
  }
  if(data.length/12>65535)throw new RangeError('Uint16');
  return {vertices:new Float32Array(data),indices:new Uint16Array(indices)};
}
const heroStage=(()=>{
  const surface=document.createElement('canvas');
  let gl;
  try{gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true})}catch{}
  if(!gl || !gl.createProgram)return null;
  const vertexSource=`
    precision highp float;
    attribute vec3 point,normal,albedo,part;
    uniform vec4 pose,cam;
    varying vec3 N,baseColor;
    varying vec2 material;
    mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
    void main(){
      vec3 p=point,n=normalize(normal);
      float id=part.z,clock=pose.x,stepCycle=pose.y,punch=pose.z,spell=pose.w;
      float side=mod(id,2.)*2.-1.;
      float breath=sin(clock)*.026;
      if(id>1.5 && id<3.5){
        vec3 pivot=vec3(side*.81,2.51,0.);
        mat2 lift=turn(-.07+side*stepCycle*.36-(id<2.5?punch:0.)*1.19-spell*.78);
        mat2 reach=turn(side*(.03+breath+.32*spell));
        p-=pivot;
        p.yz=lift*p.yz;n.yz=lift*n.yz;
        p.xy=reach*p.xy;n.xy=reach*n.xy;
        p+=pivot;
      }else if(id>3.5 && id<5.5){
        mat2 gait=turn(-side*stepCycle*.52);
        p.y-=1.34;p.yz=gait*p.yz;n.yz=gait*n.yz;p.y+=1.34;
      }else if(id>5.5){
        p.z-=(2.85-p.y)*(.06*sin(clock+p.x*2.)+.11*spell);
      }else if(id>.5){
        mat2 nod=turn(.055*sin(clock*.55));
        p.xz=nod*p.xz;n.xz=nod*n.xz;
      }
      if(id<3.5)p.y+=breath;
      p.y+=abs(stepCycle)*.095+spell*.16;
      p.y-=cam.z;
      mat2 yaw=turn(cam.x+.17*punch),pitch=turn(cam.y);
      p.xz=yaw*p.xz;n.xz=yaw*n.xz;
      p.yz=pitch*p.yz;n.yz=pitch*n.yz;
      gl_Position=vec4(p.xy*cam.w,-p.z*.18,1.);
      N=n;baseColor=albedo;material=part.xy;
    }`;
  const fragmentSource=`
    precision mediump float;
    varying vec3 N,baseColor;
    varying vec2 material;
    void main(){
      vec3 n=normalize(N);
      vec3 key=normalize(vec3(-.55,.84,.73));
      vec3 eye=vec3(0.,0.,1.);
      float diff=max(dot(n,key),0.);
      float rim=pow(1.-clamp(n.z,0.,1.),3.);
      float metal=material.x;
      float shine=pow(max(dot(n,normalize(key+eye)),0.),mix(28.,76.,metal));
      vec3 light=vec3(.37,.4,.49)+diff*vec3(1.13,1.03,.89);
      vec3 color=baseColor*light;
      color+=shine*mix(vec3(.115),.48+baseColor,metal);
      color+=rim*(.24+.37*metal)*mix(vec3(1.,.53,.21),vec3(.31,.72,1.),n.x*.5+.5);
      color+=pow(max(dot(n,normalize(vec3(.79,.43,.25))),0.),6.)*vec3(.22,.42,.65)*(.19+metal);
      color+=material.y*(baseColor*1.55+vec3(.085));
      gl_FragColor=vec4(pow(color,vec3(.4545)),1.);
    }`;
  const program=gl.createProgram();
  function shader(type,source){
    const obj=gl.createShader(type);
    gl.shaderSource(obj,source);gl.compileShader(obj);
    if(!gl.getShaderParameter(obj,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(obj));
    gl.attachShader(program,obj);
  }
  try{
    shader(gl.VERTEX_SHADER,vertexSource);shader(gl.FRAGMENT_SHADER,fragmentSource);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
  }catch(error){console.warn(error);return null}
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const slots=['point','normal','albedo','part'].map(name=>gl.getAttribLocation(program,name));
  for(const slot of slots)gl.enableVertexAttribArray(slot);
  const pose=gl.getUniformLocation(program,'pose'),cam=gl.getUniformLocation(program,'cam');
  const meshes=new Map(),waiting=new Set();
  function buffer(type,src){
    const buf=gl.createBuffer();gl.bindBuffer(type,buf);gl.bufferData(type,src,gl.STATIC_DRAW);return buf;
  }
  async function load(id){
    if(waiting.has(id) || meshes.has(id) || !units[id])return;
    waiting.add(id);
    const key=units[id].model;
    try{
      let bytes;
      if(window.EmbeddedGLB){
        bytes=Uint8Array.from(atob(window.EmbeddedGLB[key]),c=>c.charCodeAt(0)).buffer;
      }else{
        const response=await fetch('models/'+key+'.glb');
        if(!response.ok)throw new Error(response.status);
        bytes=await response.arrayBuffer();
      }
      const {vertices,indices}=readFigure(bytes);
      meshes.set(id,{v:buffer(gl.ARRAY_BUFFER,vertices),i:buffer(gl.ELEMENT_ARRAY_BUFFER,indices),count:indices.length});
      waiting.delete(id);
    }catch(error){console.warn(key,error)}
  }
  surface.addEventListener('webglcontextrestored',()=>location.reload());
  const tile=192,tiles=new Map();
  function clear(w,h){
    if(surface.width!==w || surface.height!==h){surface.width=w;surface.height=h}
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  }
  function paint(f,time,x,y,dim,yaw,tilt){
    const mesh=meshes.get(f.id);
    gl.viewport(x,surface.height-y-dim,dim,dim);
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.i);
    slots.forEach((slot,i)=>gl.vertexAttribPointer(slot,3,gl.FLOAT,false,48,i*12));
    const walk=f.slide?Math.sin(f.slide/R.move*Math.PI*2):0;
    const attack=Math.sin(Math.PI*(f.swing||0)/R.swingTime);
    const cast=Math.sin(Math.PI*(f.casting||0)/R.castDelay);
    gl.uniform4f(pose,time*.003+f.id,walk,attack,cast);
    gl.uniform4f(cam,yaw,tilt,f.u.effect==='loki'?2.61:2.32,f.u.effect==='loki'?.345:.376);
    gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_SHORT,0);
  }
  function prepare(list,now){
    tiles.clear();
    if(gl.isContextLost())return;
    const active=list.filter(f=>f.hp && units[f.id]);
    if(!active.length)return;
    const cols=Math.ceil(Math.sqrt(active.length));
    clear(cols*tile,Math.ceil(active.length/cols)*tile);
    active.forEach((f,i)=>{
      if(!meshes.has(f.id)){load(f.id);return}
      const x=i%cols*tile,y=Math.floor(i/cols)*tile;
      paint(f,now,x,y,tile,-.24+.066*Math.sin(now*.001+f.pos),.16);
      tiles.set(f,[x,y]);
    });
  }
  function sprite(f,c,h){
    if(!tiles.has(f))return false;
    c.drawImage(surface,...tiles.get(f),tile,tile,-h/2,-h*.94,h,h);
    return true;
  }
  let yaw=-.31,tilt=.105,pointer;
  surface.onpointerdown=e=>{
    surface.setPointerCapture(e.pointerId);pointer=[e.clientX,e.clientY];
  };
  surface.onpointermove=e=>{
    if(!pointer)return;
    yaw-=(e.clientX-pointer[0])*.014;
    tilt=Math.max(-.63,Math.min(.72,tilt+(e.clientY-pointer[1])*.01));
    pointer=[e.clientX,e.clientY];
  };
  surface.onlostpointercapture=()=>pointer=null;
  function inspect(id,now){
    const host=document.getElementById('turntable');
    if(!host || gl.isContextLost())return;
    if(!meshes.has(id)){load(id);return}
    if(surface.parentElement!==host){
      host.replaceChildren(surface);yaw=-.31;tilt=.105;
    }
    clear(512,512);
    paint({id,u:units[id]},now,0,0,512,yaw,tilt);
  }
  return {prepare,sprite,inspect,load};
})();
