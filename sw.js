// ObGynity offline: opens from the saved copy, then updates in the background. Pictures (images-N.js) are downloaded once.
const C='obgynity-v64',IMG='obgynity-img';
const FILES=['manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon-48.png',
 'Lexend-var.woff2','Tajawal-400.woff2','Tajawal-500.woff2','Tajawal-700.woff2','AmiriQuran.woff2','ospe-talab.js'];
const PICS=['images-1.js'];
const add=async(name,list)=>{const c=await caches.open(name);await Promise.all(list.map(async f=>{if(!await c.match(f))await c.add(new Request(f,{cache:'reload'})).catch(()=>{})}))};
/* the app page is kept under both of its addresses, downloaded once */
const putPage=async(c,x)=>{await c.put('./',x.clone());await c.put('index.html',x)};
/* the new version counts as installed only when its page is fully saved; until then the old one stays */
const tell=async p=>(await clients.matchAll({includeUncontrolled:true,type:'window'})).forEach(w=>w.postMessage({type:'dl',p}));
/* download while reporting how far it is; the size of the saved previous page is the estimate */
const counted=async x=>{const old=await caches.match('index.html'),total=old?(await old.blob()).size:0;
 if(!total||!x.body)return x;const rd=x.body.getReader(),parts=[];let got=0,last=0;
 for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;const p=Math.min(.97,got/total);if(p-last>.02){last=p;tell(p)}}
 tell(1);return new Response(new Blob(parts),{status:x.status,headers:x.headers})};
const addPage=async()=>{const c=await caches.open(C);if(await c.match('index.html'))return;const x=await fetch('index.html',{cache:'no-cache'});if(!x.ok)throw new Error('page '+x.status);await putPage(c,await counted(x))};
/* fonts never change: copy them from the previous version instead of downloading again */
const reuse=async()=>{const c=await caches.open(C);for(const f of FILES.filter(f=>f.endsWith('.woff2'))){const old=await caches.match(f);if(old&&!await c.match(f))await c.put(f,old)}};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(reuse().then(()=>Promise.all([addPage(),add(C,FILES),add(IMG,PICS)])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('obgynity')&&x!==C&&x!==IMG).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const pic=/\/images-\d+\.js$/.test(u.pathname),fixed=pic||/\.(woff2|png|jpg)$/.test(u.pathname),name=pic?IMG:C;
 e.respondWith((async()=>{
  const c=await caches.open(name),hit=await c.match(r,{ignoreSearch:true});
  if(hit&&fixed)return hit;
  const page=/\/(index\.html)?$/.test(u.pathname);
  const net=fetch(r,fixed?undefined:{cache:'no-cache'}).then(async x=>{if(x.ok)await (page?putPage(c,x.clone()):c.put(r,x.clone())).catch(()=>{});return x});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  /* nothing in this version yet: use any saved copy before waiting for the network */
  const old=await caches.match(r,{ignoreSearch:true});
  if(old){e.waitUntil(net.catch(()=>{}));return old}
  return net.catch(async err=>{const h=r.mode==='navigate'&&await c.match('index.html');if(h)return h;throw err});
 })());
});
