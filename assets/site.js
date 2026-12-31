
const tb=document.getElementById('theme'),root=document.documentElement;
const paint=()=>{const l=root.classList.contains('light');tb.textContent=l?'☾':'☀';tb.setAttribute('aria-label',l?'Switch to dark mode':'Switch to light mode');dispatchEvent(new Event('themechange'))};
tb.onclick=()=>{const l=root.classList.toggle('light');try{localStorage.setItem('theme',l?'light':'dark')}catch(e){}paint()};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
if(!still)document.querySelectorAll('.bento-card').forEach(c=>{
c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--y',((e.clientX-r.left)/r.width-.5)*7+'deg');c.style.setProperty('--x',(.5-(e.clientY-r.top)/r.height)*7+'deg')};
c.onpointerleave=()=>{c.style.setProperty('--x','0deg');c.style.setProperty('--y','0deg')}});
try{
const cv=document.getElementById('bg'),home=cv.dataset.home==='1';
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,100);cam.position.z=9;
const N=900,p=new Float32Array(N*3);
for(let i=0;i<N*3;i++)p[i]=(Math.random()-.5)*26;
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
const stars=new THREE.Points(g,new THREE.PointsMaterial({color:0xbae6fd,size:.055,transparent:true,opacity:.6}));sc.add(stars);
const v=Float32Array.from({length:N},()=>.004+Math.random()*.01);
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const draw=()=>R.render(sc,cam);
const size=()=>{R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();draw()};
addEventListener('resize',size);size();
let last=0;(function loop(t=0){requestAnimationFrame(loop);const k=Math.min((t-last)/16.7,3)*(still?.4:1);last=t;
for(let i=0;i<N;i++){p[i*3+1]+=v[i]*k;p[i*3]+=Math.sin(t/2000+i)*.002*k;if(p[i*3+1]>13)p[i*3+1]=-13}
g.attributes.position.needsUpdate=true;
cam.position.x+=(mx*2-cam.position.x)*.03;cam.position.y+=(-my*2-cam.position.y)*.03;cam.lookAt(0,0,0);draw()})();
const tint=()=>{stars.material.color.set(root.classList.contains('light')?0x3b5bdb:0xbae6fd);draw()};addEventListener('themechange',tint);tint();
}catch(e){}
paint();