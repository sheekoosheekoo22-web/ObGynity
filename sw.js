// ObGynity offline: opens from the saved copy, then updates in the background. Pictures (images-N.js) are downloaded once.
const C='obgynity-v26',IMG='obgynity-img';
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
  const net=fetch(r,fixed?undefined:{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put(r,x.clone()).catch(()=>{});return x});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net.catch(async err=>{const h=r.mode==='navigate'&&await c.match('index.html');if(h)return h;throw err});
 })());
});
