// ObGynity offline: the page comes from the network first, the saved copy when offline or slow. Pictures (images-N.js) are downloaded once.
const C='obgynity-v22',IMG='obgynity-img';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon-48.png',
 'Lexend-var.woff2','Tajawal-400.woff2','Tajawal-500.woff2','Tajawal-700.woff2','AmiriQuran.woff2'];
const PICS=['images-1.js'];
const add=async(name,list)=>{const c=await caches.open(name);await Promise.all(list.map(async f=>{if(!await c.match(f))await c.add(new Request(f,{cache:'reload'})).catch(()=>{})}))};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.all([add(C,FILES),add(IMG,PICS)]))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('obgynity')&&x!==C&&x!==IMG).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const pic=/\/images-\d+\.js$/.test(u.pathname),fixed=pic||/\.(woff2|png|jpg)$/.test(u.pathname),name=pic?IMG:C;
 e.respondWith((async()=>{
  const c=await caches.open(name),hit=await c.match(r,{ignoreSearch:true});
  if(hit&&fixed)return hit;
  const net=fetch(r,fixed?undefined:{cache:'no-cache'});
  const save=net.then(x=>x.ok?c.put(r,x.clone()):0).catch(()=>{});
  e.waitUntil(save);
  const old=hit||(r.mode==='navigate'&&await c.match('index.html'));
  if(!old)return net;
  // newest first; if there is no answer within 4 seconds, open the saved copy
  const slow=new Promise(ok=>setTimeout(ok,4000,old));
  return Promise.race([net.then(x=>x.ok?x:old,()=>old),slow]);
 })());
});
