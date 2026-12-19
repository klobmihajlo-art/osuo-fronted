'use strict';
// Only the static interface is stored. No API, form, OAuth callback or private documents.
const version='osuo-114-1-'+self.registration.scope;
const home=new URL('./',self.registration.scope).href;
const assets=['index.html','style.css?v=1140','app.js?v=1140','manifest.webmanifest','osuo-192.png','osuo-512.png','osuo-180.png'].map(x=>new URL(x,home).href);
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const c=await caches.open(version);
 const request=url=>new Request(url,{cache:'reload',credentials:'omit'});
 // A missing icon must not prevent the HTML, CSS and JS from installing.
 await c.addAll(assets.slice(0,3).map(request));
 await Promise.allSettled(assets.slice(3).map(url=>c.add(request(url))));
 await self.skipWaiting();
})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 for(const name of await caches.keys())if(name!==version&&(name.startsWith('osuo-111-')||name.startsWith('osuo-112-')||name.startsWith('osuo-113-')||name.startsWith('osuo-114-'))&&name.endsWith(self.registration.scope))await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',ev=>{
 const req=ev.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||req.headers.has('Authorization'))return;
 const doc=req.mode==='navigate'&&(url.href===home||url.href===assets[0]);
 if(!doc&&!assets.includes(url.href))return;
 ev.respondWith((async()=>{
  const c=await caches.open(version),key=doc?assets[0]:url.href;
  try{
   const res=await fetch(req);
   if(res.ok&&!res.redirected)return res;
   return (await c.match(key))||res;
  }catch(e){return (await c.match(key))||Response.error()}
 })());
});

