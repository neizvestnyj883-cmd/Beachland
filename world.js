import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
export function buildWorld(scene){
 const solids=[], targets=[]; let seed=23; const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const mats=new Map(); function mat(c){if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}));return mats.get(c)}
 const cube=new T.BoxGeometry(1,1,1);
 function box(x,y,z,w,h,d,c,solid=false){let m=new T.Mesh(cube,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=true;m.receiveShadow=true;scene.add(m);if(solid)solids.push({x,z,w,d});return m}
 function target(x,z){targets.push({x,z})}
 box(0,-.17,0,110,.3,110,0x69716a); // ground
 // streets and paths
 box(0,-.005,0,100,.04,10,0x454b50);box(0,.01,0,8,.04,100,0x454b50);
 for(let s of [-1,1]){box(0,.05,s*6,100,.12,2,0xa7a49b);box(s*5,.06,0,2,.12,100,0xa7a49b)}
 for(let x=-46;x<48;x+=5)box(x,.035,0,2,.015,.11,0xd1c9a6);
 function building(x,z,w,d,c){box(x,8,z,w,16,d,c,true);box(x,16.2,z,w+.5,.4,d+.5,0x555b5d);for(let f=0;f<5;f++){let y=1.8+f*3;for(let a=-w/2+1.4;a<w/2-.6;a+=2.7){for(let s of [-1,1]){box(x+a,y,z+s*(d/2+.03),1.35,1.35,.08,0x4c6069);box(x+a,y-.76,z+s*(d/2+.13),1.6,.12,.3,0xb5b1a6);if(f>0&&Math.round(a*10)%2===0)box(x+a,y-.85,z+s*(d/2+.42),1.7,.3,.85,0x777e7b)}}for(let b=-d/2+1.4;b<d/2-.6;b+=2.7)for(let s of [-1,1])box(x+s*(w/2+.03),y,z+b,.08,1.35,1.35,0x4c6069)}box(x,1,z+d/2+.09,1.2,2,.15,0x55534c)}
 building(-25,-20,23,10,0xa9a69a);building(23,-22,24,10,0xb7ad96);building(-25,22,23,10,0xaaa99e);building(25,24,23,10,0xa6a49a);
 // garage row and scrap yard
 for(let i=0;i<5;i++){let x=-40+i*3.1;box(x,1.3,36,3,2.6,4,0x747c79,true);box(x,1.15,33.96,2.5,2.1,.08,0x586365)}
 box(34,1.5,-38,12,3,5,0x7d7770,true);box(34,3.1,-38,12.5,.25,5.5,0x555b5d);box(34,1.1,-35.45,3,2,.1,0x504b43);
 function bin(x,z){box(x,.65,z,1.8,1.3,1,0x405c4c,true);box(x,1.34,z,1.9,.13,1.1,0x34483d);target(x,z)}
 bin(-13,-11);bin(-10.8,-11);bin(13,13);bin(15.2,13);bin(10,-32);bin(-37,14);
 function tree(x,z){box(x,.8,z,.25,1.6,.25,0x70553c);let m=new T.Mesh(new T.IcosahedronGeometry(1.35,1),mat(0x55774a));m.position.set(x,2.4,z);m.castShadow=true;scene.add(m)}
 for(let i=0;i<9;i++){tree(-42+i*3.7,-32);tree(10+i*3.5,34)}
 for(let x=-43;x<=43;x+=12){box(x,1.8,7.2,.12,3.6,.12,0x555d5d);box(x,3.6,7.2,.65,.16,.3,0xe3d5a4)}
 // fences and benches
 for(let i=0;i<9;i++){let x=-43+i*1.1;box(x,.75,9,.07,1.5,.07,0x626e69)}box(-38.6,.95,9,9,.08,.08,0x626e69);solids.push({x:-38.6,z:9,w:9,d:.15});
 for(let i=0;i<4;i++){let x=-8+i*2.6;box(x,.55,-13,1.7,.15,.55,0x806347);box(x,.25,-13,.1,.5,.4,0x525a59)}
 // perimeter walls
 box(0,1.2,-50,100,2.4,.4,0x747a76,true);box(0,1.2,50,100,2.4,.4,0x747a76,true);box(-50,1.2,0,.4,2.4,100,0x747a76,true);box(50,1.2,0,.4,2.4,100,0x747a76,true);
 return {solids,targets};
}
