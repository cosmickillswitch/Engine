// Seed Editor offline cache: keeps the editor, the 3D library and fonts after the first online visit.
const CACHE='seed-editor-v3';
const CORE=['./','./index.html','./humans.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const EX='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
const EXTRA=['controls/TransformControls.js','loaders/GLTFLoader.js','loaders/OBJLoader.js','exporters/GLTFExporter.js','utils/SkeletonUtils.js'].map(p=>EX+p);
const THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(CORE);for(const u of [THREE_URL,...EXTRA]){try{await c.add(new Request(u,{mode:'cors'}))}catch(_){}}}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const cacheable=u.origin===location.origin||u.href===THREE_URL||u.href.startsWith(EX)||u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com';
  if(!cacheable)return;
  // editor files: network first so updates arrive; libraries and fonts: cache first
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
  }else{
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res})));
  }
});
