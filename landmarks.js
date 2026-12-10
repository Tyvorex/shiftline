// Coastal landmarks and roadside safety details, original low-poly geometry.
export function buildCoastAndHill({THREE,scene,groundHeight,box,mat,tree,statics,hillPath,rnd}){
 const wood=mat('#a58863'),rail=mat('#d3c9a4'),steel=mat('#49636b'),stone=mat('#89978d'),darkStone=mat('#657b79'),white=mat('#e9e8dc'),navy=mat('#355568'),ochre=mat('#c69c65'),leaf=mat('#56846c');
 const cube=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;scene.add(o);return o};
 // A coastal retaining cliff, rather than grass ending abruptly over the sea.
 for(const side of [-1,1])for(let z=-345;z<=345;z+=27){if(side===1&&Math.abs(z)<34)continue;const x=side*383,h=Math.max(8,groundHeight(x,z)+5);const rock=new THREE.Mesh(new THREE.CylinderGeometry(11,17,h,5),z%2?stone:darkStone);rock.position.set(x,h/2-5,z);rock.rotation.y=rnd()*3;rock.receiveShadow=true;scene.add(rock)}
 for(let x=-350;x<=350;x+=27){const z=382,h=Math.max(8,groundHeight(x,z)+5);const rock=new THREE.Mesh(new THREE.CylinderGeometry(12,18,h,5),stone);rock.position.set(x,h/2-5,z);rock.rotation.y=rnd()*3;scene.add(rock)}
 const pierX=-250;
 // Small boats moored below the coastal road, correctly sitting on sea level.
 for(let i=0;i<4;i++){const x=pierX+(i%2?16:-16),z=389+Math.floor(i/2)*18;const hull=new THREE.Mesh(new THREE.CylinderGeometry(3.4,1.8,1.4,4),i%2?navy:white);hull.scale.set(.68,1,1.9);hull.rotation.y=Math.PI/4;hull.position.set(x,-4.2,z);scene.add(hull);cube(2,.8,3,white,x,-3.2,z);cube(1.5,.5,1.4,navy,x,-2.6,z);cube(.12,4,.12,steel,x,-1.4,z)}
 // Bus shelters at the coast: seat, back panel and sensible roof height.
 for(const x of [-145,145]){const z=365,y=groundHeight(x,z);for(const dx of [-2.4,2.4])cube(.16,2.7,.16,steel,x+dx,y+1.65,z);cube(5.8,.18,2.4,navy,x,y+3,z);cube(5,1.8,.12,steel,x,y+1.6,z+.8);cube(4,.17,.7,wood,x,y+1,z+.2);for(const dx of [-1.6,1.6])cube(.15,.8,.6,steel,x+dx,y+.6,z+.2)}
 // Guardrails protect exposed bends. Gaps around villa driveways and at junctions remain open.
 function railing(a,b,side,index){const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len*side,nz=-dx/len*side;for(let t=6;t<len-5;t+=5){if([[2,1],[3,-1],[4,1],[6,-1],[7,1],[9,-1]].some(([pi,s])=>pi===index&&s===side)&&Math.abs(t-len/2)<6)continue;const x=a[0]+dx*t/len+nx*9.3,z=a[1]+dz*t/len+nz*9.3;box(.18,1.2,.18,steel,x,.6,z);const ax=x-dx/len*2.5,az=z-dz/len*2.5,bx=x+dx/len*2.5,bz=z+dz/len*2.5;const va=new THREE.Vector3(ax,groundHeight(ax,az)+1.05,az),vb=new THREE.Vector3(bx,groundHeight(bx,bz)+1.05,bz),delta=vb.clone().sub(va);const r=new THREE.Mesh(new THREE.BoxGeometry(.18,.26,delta.length()),rail);r.position.copy(va).add(vb).multiplyScalar(.5);r.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),delta.normalize());r.castShadow=true;scene.add(r)}}
 for(let i=2;i<hillPath.length;i++)if(![4,7].includes(i))railing(hillPath[i-1],hillPath[i],i%2?1:-1,i-1);

  }

// The coastline widens as the two ridges rise; rock and trees follow the geology, not a scatter grid.
export function buildGoldenPass({THREE,scene,groundHeight,statics,hillPath,hillLoop,mergeGeometries,LAMPS}){
 const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.94,...o});
 const heights=[[-355,112,111],[-380,140,143],[-425,175,184],[-480,204,220],[-542,225,241],[-600,226,217],[-650,213,197],[-699,170,149],[-736,109,109],[-763,55,43],[-776,2,2]];
 function bounds(z){let i=1;while(i<heights.length-1&&z<heights[i][0])i++;const [p,l,r]=heights[i-1],[q,u,v]=heights[i],t=Math.min(1,Math.max(0,(z-p)/(q-p)));return [-THREE.MathUtils.lerp(l,u,t),THREE.MathUtils.lerp(r,v,t)]}
 const moss=new THREE.Color('#547150'),straw=new THREE.Color('#a68456'),pine=new THREE.Color('#426457'),stone=new THREE.Color('#8c7867'),dark=new THREE.Color('#475352');
 const p=[],rgb=[],indices=[],nx=108,nz=112,col=new THREE.Color();
 for(let j=0;j<=nz;j++){const z=-355-j*421/nz,[l,r]=bounds(z);for(let i=0;i<=nx;i++){
  const u=i/nx,x=THREE.MathUtils.lerp(l,r,u),y=groundHeight(x,z)-.04;
  p.push(x,y,z);
  const g=Math.hypot(groundHeight(x+2,z)-groundHeight(x-2,z),groundHeight(x,z+2)-groundHeight(x,z-2))/4;
  const bands=.5+.5*Math.sin(x*.054+z*.044+Math.sin(x*.017)*1.8);
  const grit=.5+.5*Math.sin(x*.52+z*.82)*Math.sin(z*.32-x*.22);
  col.copy(moss).lerp(pine,bands*.56).lerp(straw,Math.max(0,bands-.6)*.65);
  col.lerp(stone,THREE.MathUtils.smoothstep(g,.39,.92)*.77).lerp(dark,THREE.MathUtils.smoothstep(y,102,150)*.3).multiplyScalar(.91+grit*.16);
  rgb.push(col.r,col.g,col.b);
  if(i&&j){const c=j*(nx+1)+i;indices.push(c-nx-2,c-nx-1,c-1,c-1,c-nx-1,c)}
 }}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));geo.setIndex(indices);geo.computeVertexNormals();
 const relief=new THREE.Mesh(geo,M('#ffffff',{vertexColors:true}));relief.receiveShadow=true;scene.add(relief);
 // Layered coast at the waterline, with the dark band tapering downward rather than floating.
 const cp=[],cc=[],ci=[];
 for(let j=0;j<=nz;j++){const z=-355-j*421/nz,[l,r]=bounds(z);for(const sign of [-1,1])for(let k=0;k<4;k++){
  const x=(sign<0?l:r)+sign*[0,3.3,7.8,15][k]*(.78+.22*Math.cos(z*.08));const y=THREE.MathUtils.lerp(groundHeight(sign<0?l:r,z)-.04,-6.5,k/3);
  cp.push(x,y,z);col.copy(stone).lerp(dark,k/3).multiplyScalar(.85+.11*Math.cos(z*.24+k*.7));cc.push(col.r,col.g,col.b);
  if(k&&j){const c=cp.length/3-1;ci.push(c,c-1,c-8,c-1,c-9,c-8)}
 }}
 const cliffG=new THREE.BufferGeometry();cliffG.setAttribute('position',new THREE.Float32BufferAttribute(cp,3));cliffG.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));cliffG.setIndex(ci);cliffG.computeVertexNormals();scene.add(new THREE.Mesh(cliffG,M('#fff',{vertexColors:true,side:THREE.DoubleSide})));
 const buckets=new Map(),bark=M('#604b3c'),shade=M('#284b41'),needles=M('#3d6650'),tips=M('#66815b'),shale=M('#75655d'),rim=M('#aa9074'),wall=M('#647478'),roof=M('#2b4750'),wood=M('#9d5a3d'),glaze=M('#35545c',{roughness:.25,metalness:.22}),cream=M('#d5c49f'),amber=M('#ffe7b5',{emissive:'#ffbf70',emissiveIntensity:1});
 function part(m,g,x,y,z,ry=0,rz=0){g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z);const k=m.uuid+String(!!g.index);if(!buckets.has(k))buckets.set(k,{m,geos:[]});buckets.get(k).geos.push(g)}
 const B=(m,x,y,z,w,h,d,ry=0)=>part(m,new THREE.BoxGeometry(w,h,d),x,y+h/2,z,ry);
 const C=(m,x,y,z,t,b,h,n=8)=>part(m,new THREE.CylinderGeometry(t,b,h,n),x,y+h/2,z);
 const near=(x,z,path)=>path.some(([ax,az],i)=>{if(!i)return false;const [bx,bz]=path[i-1],dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));return Math.hypot(x-ax-t*dx,z-az-t*dz)<17});
 const open=(x,z)=>!near(x,z,hillPath)&&!near(x,z,hillLoop)&&!statics.some(b=>Math.abs(x-b.x)<b.hx+2&&Math.abs(z-b.z)<b.hz+2)&&!(Math.abs(x-11)<27&&Math.abs(z+654)<36)&&!(Math.abs(x+87)<15&&Math.abs(z+581)<14);
 function fir(x,z,h,k){const y=groundHeight(x,z);C(bark,x,y,z,.11,.24,h*.68,5);for(let i=0;i<3;i++){const r=h*(.24-i*.052),height=h*(.55-i*.07);part([shade,needles,tips][i],new THREE.ConeGeometry(r,height,7),x,y+h*(.42+i*.18),z,k*.61)} }
 // Named slopes: a dense band in the east bowl, pines at the foothill, sparse at the stone crown.
 for(const [cx,cz,rx,rz,n] of [[148,-466,47,35,39],[111,-564,36,29,27],[-104,-448,49,45,43],[-127,-532,40,31,29],[8,-491,26,43,24],[-173,-632,35,43,23],[70,-694,27,24,16]]){
  for(let i=0;i<n;i++){const a=i*2.39996,rad=Math.sqrt((i+.3)/n),x=cx+Math.cos(a)*rad*rx,z=cz+Math.sin(a)*rad*rz;if(open(x,z))fir(x,z,4.2+((i*17)%13)*.45,i)}
 }
 // Large rock faces are composed in a few outcrops. The road is always excluded.
 for(const [cx,cz,len,az,scale] of [[98,-489,30,.35,8],[-121,-582,50,.6,11],[-165,-667,42,-.4,12],[131,-595,35,.45,8],[37,-707,43,1.4,9],[-37,-527,34,1.3,6]])for(let i=0;i<13;i++){
  const t=i/12-.5,x=cx+Math.cos(az)*len*t+Math.sin(i*1.2)*3,z=cz+Math.sin(az)*len*t+Math.cos(i*.6)*4;
  if(!open(x,z))continue;const h=scale*(.48+.42*Math.sin((i+.5)*Math.PI/13)),g=new THREE.DodecahedronGeometry(1,0);g.scale(h*.86,h*.79,h*.8);part(i%4?shale:rim,g,x,groundHeight(x,z)+h*.08,z,i*.51,.31);
 }
 function sign(title,detail,x,z,y,w,angle){
  const cv=document.createElement('canvas');cv.width=640;cv.height=230;const a=cv.getContext('2d');a.fillStyle='#193941';a.fillRect(0,0,640,230);a.strokeStyle='#dfb887';a.lineWidth=8;a.strokeRect(13,13,614,204);a.fillStyle='#f6edce';a.textAlign='center';a.font='bold 53px Arial';a.fillText(title,320,108);a.fillStyle='#dfb887';a.font='28px Arial';a.fillText(detail,320,169);
  const map=new THREE.CanvasTexture(cv);map.colorSpace=THREE.SRGBColorSpace;const plaque=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.36),new THREE.MeshBasicMaterial({map,side:THREE.DoubleSide}));plaque.position.set(x,y,z);plaque.rotation.y=angle;scene.add(plaque);return plaque;
 }
 // Summit radio lodge: deck, warm windows, signal mast, stone parapet and a signed pull-off.
 {const x=24,z=-662,g=groundHeight(x,z),w=9.3,d=5.2;
  B(wall,x,g-1.1,z,w+.9,1.8,d+.8);B(wood,x,g+.7,z,w,3.5,d);B(glaze,x,g+2.25,z+d/2+.03,5.9,1.25,.085);B(amber,x,g+2.37,z+d/2+.09,5.5,.62,.045);B(roof,x,g+4.2,z,w+1.1,.44,d+1.05);B(roof,x,g+4.62,z,w*.63,.38,d*.75);B(cream,x-1,g+.8,z+d/2+.09,.91,1.49,.15);
  statics.push({x,z,hx:w*.55,hz:d*.55});
  C(roof,x+3,g+4.7,z,.078,.15,8);for(const k of [0,1,2])B(cream,x+3,g+9+k*1.25,z,2.5-k*.62,.074,.074);C(amber,x+3,g+12.67,z,.18,.18,.34);LAMPS.push([x+3,g+12.9,z,1,.53,.21]);
  const post=groundHeight(14,-645);B(roof,10.7,post,-645,.18,3.2,.18);B(roof,17.3,post,-645,.18,3.2,.18);sign('RIDGELINE POINT','GOLDEN PASS  /  SCENIC OVERLOOK',14,-644.89,post+2.93,8.2,0);
  const row=-668;for(let x=-3;x<=16;x+=2){const a=groundHeight(x,row);B(wall,x,a-.25,row,2.12,1.05,1.02);B(cream,x,a+.8,row,2.13,.12,1.09)}statics.push({x:6.5,z:row,hx:10.2,hz:.55});
  for(const sx of [2,7,12])for(const dz of [0,-4]){const y=groundHeight(sx,-650+dz);B(cream,sx,y+.112,-650+dz,.105,.027,3.6);}
 }
 // Reflective direction chevrons on the three blind turns, aligned with the road approach.
 for(const [x,z,a,n,dy] of [[-10,-394,0,1,'CLIMB AHEAD'],[86,-472,0,2,'EAST CUT'],[-16,-576,.7,3,'WEST BEND']]){
  const y=groundHeight(x,z);B(roof,x,y-.1,z,.19,3.1,.19);sign('0'+n+'  /  '+dy,'GOLDEN PASS  ·  SCENIC ROUTE',x,y+2.7,z+.11,6.3,a);
 }
 for(const {m,geos} of buckets.values()){const g=mergeGeometries(geos,false);if(!g)continue;geos.forEach(q=>q.dispose());const mesh=new THREE.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh)}
}
