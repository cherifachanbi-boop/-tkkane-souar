self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
const img=u.pathname.endsWith('.jpg');e.respondWith(caches.open('hifz-v1').then(async c=>{const hit=await c.match(e.request);if(img&&hit)return hit;
try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){return hit||Response.error()}}))});
