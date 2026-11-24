const NS='http://www.w3.org/2000/svg', $=id=>document.getElementById(id);
let items=[],defaults=[],index=0,selected=0,drawing=false,points=[],drag=null;
const KEY='murks-gallery-v5';
const shape=(name,color,opacity,pts)=>({name,color,opacity,points:pts.map(([x,y])=>`${Math.round(x*1254/1536)},${Math.round(y*836/1024+209)}`).join(' ')});
const cheese={id:'extra-gwuerz',title:'Extra Gwürz – KÄS',image:'assets/kaes-ink.png',shapes:[
 shape('Sprechblase Weiß','#ffffff',.82,[[55,90],[180,0],[615,0],[710,95],[660,255],[490,410],[95,380]]),
 shape('Gesicht Hellbraun','#caa275',.72,[[695,245],[840,220],[1000,285],[1035,460],[920,570],[730,545],[610,415]]),
 shape('Haare Grün','#688d48',.78,[[640,160],[750,100],[870,165],[990,165],[1045,340],[935,275],[820,205],[695,340],[600,330]]),
 shape('Körper Hellbraun','#caa275',.7,[[650,500],[850,495],[1010,565],[1115,795],[970,870],[700,850],[540,740]]),
 shape('Linke Hand Hellbraun','#caa275',.75,[[465,380],[565,365],[615,485],[560,560],[475,530]]),
 shape('Rechte Hand Hellbraun','#caa275',.75,[[1050,660],[1195,650],[1220,760],[1110,810],[1030,755]]),
 shape('Schüssel Mitte Braun','#8e5937',.77,[[610,710],[975,685],[1010,930],[650,945]]),
 shape('Hochgestreckte Hand Braun','#8e5937',.75,[[1020,15],[1135,0],[1175,130],[1110,275],[1000,355],[975,210]]),
 shape('Schüssel links Weiß','#ffffff',.8,[[35,700],[240,655],[330,790],[270,925],[60,910]]),
 shape('Schüssel links oben Weiß','#ffffff',.8,[[305,575],[505,550],[570,690],[500,805],[310,760]]),
 shape('Schüssel links gekippt Weiß','#ffffff',.8,[[245,770],[425,740],[525,930],[430,1020],[215,980]]),
 shape('Kleine Schüssel Weiß','#ffffff',.8,[[485,795],[665,770],[710,920],[540,940]]),
 shape('Schüssel rechts oben Weiß','#ffffff',.8,[[1120,555],[1365,540],[1390,740],[1180,785]]),
 shape('Schüssel rechts Weiß','#ffffff',.8,[[1260,650],[1500,635],[1535,825],[1320,880]]),
 shape('Schüssel rechts unten Weiß','#ffffff',.8,[[970,800],[1265,770],[1340,960],[1100,1020],[950,950]])
]};
// Coordinates for the third image are in its original 1448 × 1086 pixel space.
const thirdShape=(name,color,opacity,pts)=>({name,color,opacity,points:pts.map(([x,y])=>`${Math.round(x*1254/1448)},${Math.round(y*1254/1448+157)}`).join(' ')});
const cameraPage={id:'softsack-kamera',title:'Softsack – Kamera',image:'assets/softsack-ink.png',shapes:[
 thirdShape('Figur links Hellblau','#8dc7e7',.75,[[80,375],[125,300],[230,245],[340,255],[400,355],[365,555],[310,750],[315,915],[235,1010],[70,990],[35,810],[40,570]]),
 thirdShape('Figur rechts Dunkelblau','#315a94',.78,[[925,340],[1060,300],[1185,380],[1325,490],[1390,655],[1320,865],[1260,1005],[970,1030],[850,915],[820,700],[850,480]]),
 thirdShape('Hut links Dunkelbraun','#65432c',.82,[[95,205],[185,105],[295,100],[370,165],[475,265],[365,340],[125,335],[65,275]]),
 thirdShape('Hut rechts Dunkelbraun','#65432c',.82,[[905,235],[1005,140],[1135,140],[1225,220],[1340,275],[1285,360],[995,345],[900,310]]),
 thirdShape('Kamera oben Schwarz','#191919',.9,[[655,30],[775,30],[900,55],[935,195],[905,250],[635,255],[630,90]]),
 thirdShape('Kamera unten Dunkelbraun','#65432c',.83,[[615,230],[900,235],[885,355],[835,440],[830,565],[790,565],[760,425],[700,390],[680,560],[635,560],[655,375]]),
 thirdShape('Getränk Rot','#d94d3e',.82,[[1050,615],[1235,600],[1260,885],[1080,905]]),
 thirdShape('Getränk Schriftzug Gelb','#e9b934',.82,[[1060,745],[1230,710],[1240,825],[1075,855]])
]};
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){console.warn('Speicher voll',e)}}
async function init(){
 let initial=[];
 try{const r=await fetch('gallery.json?v=5',{cache:'no-store'});if(r.ok)initial=await r.json()}catch(e){console.warn(e)}
 defaults=[...initial.filter(x=>x.id!==cheese.id&&x.id!==cameraPage.id),cheese,cameraPage];
 // Read prior versions without resetting edited or newly added polygons.
 let stored=[];
 for(const key of [KEY,'murks-gallery-v4','murks-gallery-v3','murks-gallery-v2']){
  try{const candidate=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(candidate)&&candidate.length){stored=candidate;break}}catch(e){console.warn('Could not read',key,e)}
 }
 items=defaults.map(x=>{
  const previous=stored.find(s=>s.id===x.id);
  if(!previous)return structuredClone(x);
  return {...structuredClone(x),...previous,image:x.image,shapes:Array.isArray(previous.shapes)?previous.shapes:structuredClone(x.shapes)};
 });
 for(const old of stored)if(!items.some(x=>x.id===old.id))items.push(old);
 index=0;save();render();
}
const item=()=>items[index];
function xy(e){const svg=$('art'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());return [q.x,q.y]}
function pairs(s){return s.split(/\s+/).map(p=>p.split(',').map(Number))}
function poly(s,i){const p=document.createElementNS(NS,'polygon');p.setAttribute('points',s.points);p.setAttribute('fill',s.color);p.setAttribute('fill-opacity',s.opacity);p.dataset.i=i;if(i===selected&&!$('editor').classList.contains('hidden'))p.classList.add('selected');p.addEventListener('pointerdown',e=>{if(drawing)return;e.stopPropagation();selected=i;drag={type:'shape',i,start:xy(e),original:pairs(s.points)};p.setPointerCapture(e.pointerId);renderControls();renderHandles()});p.addEventListener('pointermove',e=>{if(!drag||drag.type!=='shape'||drag.i!==i)return;const [x,y]=xy(e),[ox,oy]=drag.start;s.points=drag.original.map(([a,b])=>`${Math.round(a+x-ox)},${Math.round(b+y-oy)}`).join(' ');p.setAttribute('points',s.points);renderHandles()});p.addEventListener('pointerup',()=>{if(drag){drag=null;save()}});p.addEventListener('pointercancel',()=>{drag=null});return p}
function renderHandles(){let g=$('handles');if(!g){g=document.createElementNS(NS,'g');g.id='handles';$('art').appendChild(g)}g.replaceChildren();if($('editor').classList.contains('hidden')||drawing)return;const s=item().shapes[selected];if(!s)return;pairs(s.points).forEach(([x,y],j)=>{const c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',10);c.setAttribute('fill','#ffffff');c.setAttribute('stroke','#222');c.setAttribute('stroke-width','3');c.style.cursor='grab';c.style.touchAction='none';c.addEventListener('pointerdown',e=>{e.stopPropagation();drag={type:'vertex',i:selected,j};c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(!drag||drag.type!=='vertex'||drag.i!==selected||drag.j!==j)return;const coords=pairs(item().shapes[selected].points);coords[j]=xy(e).map(Math.round);item().shapes[selected].points=coords.map(p=>p.join(',')).join(' ');$('shapes').children[selected].setAttribute('points',item().shapes[selected].points);c.setAttribute('cx',coords[j][0]);c.setAttribute('cy',coords[j][1])});c.addEventListener('pointerup',()=>{drag=null;save()});c.addEventListener('pointercancel',()=>{drag=null});g.appendChild(c)})}
function render(){if(!items.length)return;$('ink').setAttribute('href',item().image);$('shapes').replaceChildren(...item().shapes.map(poly));$('counter').textContent=`${index+1} / ${items.length}`;$('caption').textContent=item().title;renderControls();renderHandles()}
function renderControls(){const s=item().shapes[selected];$('shapeList').replaceChildren(...item().shapes.map((sh,i)=>{const b=document.createElement('button');b.textContent=`${i+1}. ${sh.name}`;if(i===selected)b.className='active';b.onclick=()=>{selected=i;render()};return b}));$('color').disabled=$('opacity').disabled=!s;if(s){$('color').value=s.color;$('opacity').value=Math.round(s.opacity*100);$('opacityLabel').textContent=Math.round(s.opacity*100)+'%'}else $('opacityLabel').textContent='–'}
function move(n){index=(index+n+items.length)%items.length;selected=0;render()}
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
$('toggleEditor').onclick=()=>{$('editor').classList.toggle('hidden');render()};$('color').oninput=e=>{if(item().shapes[selected]){item().shapes[selected].color=e.target.value;save();render()}};$('opacity').oninput=e=>{if(item().shapes[selected]){item().shapes[selected].opacity=Number(e.target.value)/100;save();render()}};$('paper').oninput=e=>document.documentElement.style.setProperty('--paper',e.target.value);
$('resetShapes').onclick=()=>{if(!confirm('Standardformen für dieses Bild wiederherstellen?'))return;const original=defaults.find(x=>x.id===item().id);if(!original)return;item().shapes=structuredClone(original.shapes);selected=0;save();render()};$('deleteShape').onclick=()=>{item().shapes.splice(selected,1);selected=0;save();render()};$('addShape').onclick=()=>{drawing=true;points=[];alert('Eckpunkte anklicken, mit Doppelklick abschließen.')};$('art').addEventListener('click',e=>{if(drawing)points.push(xy(e).map(Math.round).join(','))});$('art').addEventListener('dblclick',e=>{if(!drawing)return;e.preventDefault();if(points.length>=3){item().shapes.push({name:'Neue Farbfläche',color:'#d94d3e',opacity:.55,points:points.join(' ')});selected=item().shapes.length-1;save()}drawing=false;points=[];render()});
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}$('saveJson').onclick=()=>download(new Blob([JSON.stringify(items,null,2)],{type:'application/json'}),'murks-gallery.json');
$('exportPng').onclick=async()=>{try{const svg=$('art').cloneNode(true);svg.querySelector('#handles')?.remove();svg.querySelectorAll('.selected').forEach(p=>p.classList.remove('selected'));const ink=svg.querySelector('image');const blob=await fetch(item().image).then(r=>r.blob());const data=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob)});ink.setAttribute('href',data);svg.setAttribute('width','1254');svg.setAttribute('height','1254');const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'}));const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=2508;const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);c.toBlob(b=>{if(b)download(b,`${item().id}-transparent.png`)},'image/png');URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);alert('PNG konnte nicht exportiert werden.')};img.src=url}catch(e){console.error(e);alert('PNG-Export fehlgeschlagen.')}};
$('galleryBtn').onclick=()=>{$('gallery').classList.remove('hidden');$('tiles').replaceChildren(...items.map((it,i)=>{const b=document.createElement('button'),img=document.createElement('img');img.src=it.image;b.append(img,document.createTextNode(it.title));b.onclick=()=>{index=i;selected=0;$('gallery').classList.add('hidden');render()};return b}))};$('closeGallery').onclick=()=>$('gallery').classList.add('hidden');$('addBtn').onclick=()=>$('upload').click();$('upload').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{items.push({id:'bild-'+Date.now(),title:f.name,image:r.result,shapes:[]});index=items.length-1;selected=0;save();render()};r.readAsDataURL(f)};init();
