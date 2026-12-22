import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
export function buildWorld(scene){
 const solids=[],targets=[], batches=new Map();
 const cube=new T.BoxGeometry(1,1,1), treeGeo=new T.IcosahedronGeometry(1,1);
 let seed=7621;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function put(geo,x,y,z,w,h,d,c,solid=false){let key=geo.uuid; if(!batches.has(key))batches.set(key,{geo,items:[]}); batches.get(key).items.push({x,y,z,w,h,d,c});if(solid)solids.push({x,z,w,d});}
 const box=(x,y,z,w,h,d,c,s=false)=>put(cube,x,y,z,w,h,d,c,s);
 const bush=(x,z,r=0.65,c=0x526d3e)=>put(treeGeo,x,r*.7,z,r,r*.8,r,c);
 const road=0x42494d, curb=0xaaa79d, walk=0x888b84, grass=0x697b55, soil=0x69543f, metal=0x555e60;
 box(0,-.25,20,160,.4,160,grass);
 // Roads are laid first; no decoration is placed over the carriageways.
 for(const x of [-60,0,60]) box(x,-.015,20,8,.06,160,road);
 for(const z of [-40,20,80]) box(0,.015,z,160,.06,8,road);
 // Each block has its own sidewalks, with gaps for entrances.
 const blocks=[{x:-30,z:-10},{x:30,z:-10},{x:-30,z:50},{x:30,z:50}];
 function slab(x,z,w,d,c=walk){box(x,.035,z,w,.09,d,c)}
 function tree(x,z){box(x,.8,z,.25,1.6,.25,0x71583e);put(treeGeo,x,2.4,z,1.45,1.65,1.45,0x567348);}
 function bench(x,z){box(x,.55,z,1.8,.14,.55,0x866345);box(x,.9,z+.22,1.8,.45,.12,0x866345);for(let a of [-.65,.65])box(x+a,.27,z,.12,.54,.42,metal);}
 function lamp(x,z){box(x,1.9,z,.12,3.8,.12,metal);box(x+.28,3.75,z,.7,.14,.35,0xd7d0ac);}
 function house(x,z,w,d,c){
 box(x,7.5,z,w,15,d,c,true);box(x,15.15,z,w+.45,.3,d+.45,0x555b5a);
 // horizontal floor seams, windows and balconies on both long facades
 for(let f=0;f<5;f++){
 let y=1.7+f*2.9;
 for(let s of [-1,1]){
 box(x,y-1.25,z+s*(d/2+.025),w,.08,.05,0x8c8d85);
 for(let a=-w/2+1.5;a<w/2-.6;a+=2.9){
 box(x+a,y,z+s*(d/2+.045),1.4,1.35,.09,0x465b64);
 box(x+a,y-.72,z+s*(d/2+.13),1.65,.12,.3,0xc0bcb0);
 if(f>0 && Math.round((a+w/2)*10)%3===0){box(x+a,y-.85,z+s*(d/2+.4),1.8,.2,.85,0x797e78);box(x+a,y-.45,z+s*(d/2+.8),1.8,.65,.1,0x878d87);}
 }
 for(let b=-d/2+1.5;b<d/2-.6;b+=2.9)box(x+s*(w/2+.04),y,z+b,.08,1.35,1.4,0x465b64);
 }}
 for(let a=-w/2+4;a<w/2-2;a+=9){box(x+a,1.05,z+d/2+.09,1.25,2.1,.16,0x514f47);box(x+a,2.25,z+d/2+.4,1.8,.15,.9,0x777a72);}
 }
 function bin(x,z){box(x,.65,z,1.8,1.3,1,0x405e4e,true);box(x,1.34,z,1.9,.13,1.1,0x30483b);targets.push({x,z});}
 function shop(x,z,c,name){slab(x,z,10,7);box(x,1.55,z,8,3.1,5,c,true);box(x,3.2,z,8.5,.25,5.5,0x565c59);box(x,1.45,z+2.55,5,1.6,.1,0x435b64);box(x+2.8,1.05,z+2.58,1.1,2.1,.12,0x4d514b);box(x,2.7,z+2.63,6,.45,.13,0x9b7853);}
 function play(x,z){slab(x,z,12,10,0xa18b69);box(x-2,1.1,z, .14,2.2,.14,0x987143);box(x+2,1.1,z,.14,2.2,.14,0x987143);box(x,2.2,z,4.2,.16,.16,0x9b7145);for(let a of [-.8,.8]){box(x+a,1.35,z,.05,1.6,.05,metal);box(x+a,.55,z,.65,.12,.45,0x5e8190);}box(x+3,.3,z+2,2,.6,2,0xa47c52);}
 function garden(x,z){slab(x,z,11,8,soil);for(let a=-4;a<=4;a+=2){box(x+a,.12,z,1.2,.16,6,0x544632);for(let b=-2;b<=2;b+=1.3)bush(x+a,z+b,.43,0x526d3e);}for(let a=-5;a<=5;a+=2)box(x+a,.55,z-4,.08,1.1,.08,metal);box(x,.7,z-4,10,.08,.08,metal);}
 // sidewalks stay inside the blocks, never across roads
 for(const b of blocks){let {x,z}=b;slab(x,z-24,50,2);slab(x,z+24,50,2);slab(x-24,z,2,46);slab(x+24,z,2,46);}
 house(-32,-25,36,9,0xb0a99b);house(32,-25,34,10,0xb9ae98);
 house(-34,35,38,10,0xa7a79b);house(31,35,35,10,0xb2a69a);
 // Secondary wide buildings offset from the main rows
 house(-42,6,20,8,0xa6a59b);house(42,65,21,8,0xaaa99e);
 play(-24,-5);play(24,52);garden(20,-5);garden(-20,54);
 shop(-43,-6,0x9c927d,'');shop(43,51,0xa69b85,'');
 // roadside bins and pads; all on the sidewalk side of the road
 for(const [x,z] of [[-13,-34],[-10,-34],[13,-34],[16,-34],[-48,14],[-45,14],[12,26],[15,26],[-12,74],[-15,74],[48,74],[45,74]]){slab(x,z,2.1,1.5,curb);bin(x,z);}
 // garage row, benches, trees and streetlights
 for(let i=0;i<5;i++){let x=-45+i*3.2;box(x,1.3,68,3,2.6,4,0x777e78,true);box(x,1.15,65.96,2.5,2.1,.08,0x596362);}
 for(const [x,z] of [[-17,-18],[-13,-18],[-16,4],[12,-18],[15,-18],[13,7],[-15,38],[-12,40],[-16,63],[12,39],[15,40],[15,67]])tree(x,z);
 for(const [x,z] of [[-19,-12],[-29,-12],[18,-12],[25,44],[-20,47],[30,60]])bench(x,z);
 for(const x of [-54,-6,6,54])for(const z of [-33,27,73])lamp(x,z);
 // perimeter boundary keeps player on the map
 box(-79,1,20,.4,2,160,0x777d74,true);box(79,1,20,.4,2,160,0x777d74,true);box(0,1,-59,160,2,.4,0x777d74,true);box(0,1,99,160,2,.4,0x777d74,true);
 // Batch static geometry for mobile performance.
 const material=new T.MeshLambertMaterial({color:0xffffff});const dummy=new T.Object3D();
 for(const {geo,items} of batches.values()){let m=new T.InstancedMesh(geo,material,items.length);items.forEach((v,i)=>{dummy.position.set(v.x,v.y,v.z);dummy.scale.set(v.w,v.h,v.d);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,new T.Color(v.c));});m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.receiveShadow=true;scene.add(m);}
 return {solids,targets};
}
