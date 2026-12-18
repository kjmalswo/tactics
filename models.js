'use strict';
// Sculta writes a flat, indexed glTF scene. Bake part transforms once and
// retain the joint ID so the complete figure needs just one draw call.
function readFigure(bytes){
  const view=new DataView(bytes);
  const length=view.getUint32(12,true),base=28+length;
  const scene=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,length)));
  // Skinning uses common joint coordinates. World size is restored in figureBox.
  const rigScale=scene.asset.extras?.rigScale??1;
  let total=0,count=0;
  for(const node of scene.nodes){
    for(const part of scene.meshes[node.mesh].primitives){
      total+=scene.accessors[part.attributes.POSITION].count;
      count+=scene.accessors[part.indices].count;
    }
  }
  const data=new Float32Array(total*12),indices=new Uint32Array(count);
  let cursor=0,index=0;
  function attribute(key,width){
    const a=scene.accessors[key],v=scene.bufferViews[a.bufferView];
    const Type={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
    return new Type(bytes,base+(v.byteOffset||0)+(a.byteOffset||0),a.count*width);
  }
  const joints={body:0,head:1,armR:2,armL:3,legR:4,legL:5,cape:6};
  for(const node of scene.nodes){
    const joint=joints[node.name.split('_')[0]]??0;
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
      const colors=primitive.attributes.COLOR_0===undefined?null:attribute(primitive.attributes.COLOR_0,4);
      // _BONE is a padded scalar, one unsigned short and two alignment bytes.
      const bones=primitive.attributes._BONE===undefined?null:attribute(primitive.attributes._BONE,2);
      const offset=cursor/12;
      for(const i of attribute(primitive.indices,1))indices[index++]=offset+i;
      for(let i=0;i<pos.length;i+=3){
        const [x,y,z]=rotate(pos[i]*sx,pos[i+1]*sy,pos[i+2]*sz);
        const n=rotate(normal[i]/sx,normal[i+1]/sy,normal[i+2]/sz);
        const px=(x+tx)/rigScale,py=(y+ty)/rigScale,pz=(z+tz)/rigScale;
        const bone=bones?bones[i/3*2]:joint;
        const j=i/3*4;
        data[cursor++]=px;data[cursor++]=py;data[cursor++]=pz;
        data[cursor++]=n[0];data[cursor++]=n[1];data[cursor++]=n[2];
        data[cursor++]=colors?r*colors[j]/65535:r;
        data[cursor++]=colors?g*colors[j+1]/65535:g;
        data[cursor++]=colors?blue*colors[j+2]/65535:blue;
        data[cursor++]=pbr.metallicFactor;data[cursor++]=mat.emissiveFactor?1:0;
        data[cursor++]=bone;
      }
    }
  }
  return {vertices:data,indices};
}
// Inflate only the requested model in the self-contained build.
async function embeddedModel(key){
  const encoded=window.EmbeddedGLB[key];
  const raw=atob(encoded),data=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
  const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).arrayBuffer();
}
const heroStage=(()=>{
  const surface=document.createElement('canvas');
  let gl;
  try{gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true})}catch{}
  if(!gl || !gl.createProgram || !gl.getExtension("OES_element_index_uint"))return null;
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
      float breath=sin(clock)*.071;
      if(id>1.5 && id<3.5){
        vec3 pivot=vec3(side*2.16,14.37,.24);
        float weight=1.-smoothstep(12.8,15.12,p.y);
        weight=max(weight,smoothstep(1.88,2.39,p.z));
        mat2 lift=turn(weight*(side*stepCycle*.23-(id<2.5?punch:0.)*.63-spell*.37));
        mat2 reach=turn(weight*side*(.013*sin(clock)+.15*spell));
        p-=pivot;
        p.yz=lift*p.yz;n.yz=lift*n.yz;
        p.xy=reach*p.xy;n.xy=reach*n.xy;
        p+=pivot;
      }else if(id>3.5 && id<5.5){
        mat2 gait=turn(-side*stepCycle*.3*(1.-smoothstep(6.4,9.1,p.y)));
        p.y-=9.23;p.yz=gait*p.yz;n.yz=gait*n.yz;p.y+=9.23;
      }else if(id>5.5){
        p.z-=(14.88-p.y)*(.038*sin(clock+p.x*.86)+.08*spell);
      }else if(id>.5){
        mat2 nod=turn(.05*sin(clock*.55)*smoothstep(15.2,15.75,p.y));
        p.xz=nod*p.xz;n.xz=nod*n.xz;
      }
      p.y+=breath*smoothstep(9.,14.,p.y);
      p.y+=abs(stepCycle)*.17+spell*.29;
      p.y-=cam.z;
      mat2 yaw=turn(cam.x+.17*punch),pitch=turn(cam.y);
      p.xz=yaw*p.xz;n.xz=yaw*n.xz;
      p.yz=pitch*p.yz;n.yz=pitch*n.yz;
      gl_Position=vec4(p.xy*cam.w,-p.z*.049,1.);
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
    if(waiting.has(id) || meshes.has(id) || !unit(id).model)return;
    waiting.add(id);
    const key=unit(id).model;
    try{
      let bytes;
      if(window.EmbeddedGLB){
        bytes=await embeddedModel(key);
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
  const tile=192,tiles=new Map(),atlas=document.createElement('canvas'),ctx=atlas.getContext('2d');
  let lastPaint=-Infinity;
  function clear(w,h){
    if(surface.width!==w || surface.height!==h){surface.width=w;surface.height=h}
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  }
  function paint(f,time,x,y,dim,yaw,tilt,zoom=1){
    const mesh=meshes.get(f.id);
    gl.viewport(x,surface.height-y-dim,dim,dim);
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.i);
    slots.forEach((slot,i)=>gl.vertexAttribPointer(slot,3,gl.FLOAT,false,48,i*12));
    const walk=f.slide?Math.sin(f.slide/R.move*Math.PI*2):0;
    const attack=Math.sin(Math.PI*(f.swing||0)/R.swingTime);
    const cast=Math.sin(Math.PI*(f.casting||0)/R.castDelay);
    gl.uniform4f(pose,time*.003+f.id,walk,attack,cast);
    const crab=f.id===units.length;
    const horns=f.u.model==='loki'||f.u.model==='hela',wings=f.u.model==='falcon';
    const tall=f.u.model==='doctor-doom'||f.u.model==='ultron'||f.u.model==='groot'||f.u.model==='wasp';
    const center=crab?6.55:horns?10.57:tall?9.49:9.12,scale=horns?.088:wings?.078:tall?.096:.1;
    gl.uniform4f(cam,yaw,crab?.33:tilt,center+(16.73-center)*Math.min(1,1.18*(1-1/zoom)),scale*zoom);
    gl.enable(gl.SCISSOR_TEST);gl.scissor(x,surface.height-y-dim,dim,dim);
    gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_INT,0);
    gl.disable(gl.SCISSOR_TEST);
  }
  function prepare(list,now){
    if(now-lastPaint<40 && list.every(f=>!f.hp || tiles.has(f)))return;
    lastPaint=now;
    tiles.clear();
    if(gl.isContextLost())return;
    const active=list.filter(f=>f.hp);
    if(!active.length)return;
    const cols=Math.ceil(Math.sqrt(active.length));
    clear(cols*tile,Math.ceil(active.length/cols)*tile);
    active.forEach((f,i)=>{
      if(!meshes.has(f.id)){load(f.id);return}
      const x=i%cols*tile,y=Math.floor(i/cols)*tile;
      paint(f,now,x,y,tile,-.24+.066*Math.sin(now*.001+f.pos),.16);
      tiles.set(f,[x,y]);
    });
    if(atlas.width!==surface.width || atlas.height!==surface.height){
      atlas.width=surface.width;atlas.height=surface.height;
    }
    ctx.clearRect(0,0,atlas.width,atlas.height);
    ctx.drawImage(surface,0,0);
  }
  function sprite(f,c,h){
    if(!tiles.has(f))return false;
    c.drawImage(atlas,...tiles.get(f),tile,tile,-h/2,-h*(f.id===units.length?.88:f.u.model==='falcon'?.85:.94),h,h);
    return true;
  }
  let yaw=-.24,tilt=.062,pointer,zoom=1;
  surface.onwheel=e=>{
    e.preventDefault();
    zoom=Math.min(6,Math.max(1,zoom*Math.exp(-e.deltaY*.0018)));
  };
  surface.onclick=e=>{
    if(pointer?.moved)return;
    zoom=zoom<1.5?2.25:zoom<3?5:1;
  };
  surface.onpointerdown=e=>{
    surface.setPointerCapture(e.pointerId);pointer={x:e.clientX,y:e.clientY,moved:false};
  };
  surface.onpointermove=e=>{
    if(!pointer || !e.buttons)return;
    if(!pointer.moved && Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)<4)return;
    pointer.moved=true;
    yaw-=(e.clientX-pointer.x)*.014;
    tilt=Math.max(-.63,Math.min(.72,tilt+(e.clientY-pointer.y)*.01));
    pointer.x=e.clientX;pointer.y=e.clientY;
  };
  surface.onpointercancel=()=>pointer=null;
  function inspect(id,now){
    const host=document.getElementById('turntable');
    if(!host || gl.isContextLost())return;
    if(!meshes.has(id)){load(id);return}
    if(surface.parentElement!==host){
      host.replaceChildren(surface);yaw=-.24;tilt=.062;zoom=1;
    }
    clear(896,896);
    paint({id,u:units[id]},now,0,0,896,yaw,tilt,zoom);
  }
  return {prepare,sprite,inspect,load};
})();
