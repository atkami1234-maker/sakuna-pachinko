const CACHE_NAME="sakuna-pachinko-pwa-v27";
const ASSETS=["./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>Promise.all(ASSETS.map(u=>fetch(u,{cache:"reload"}).then(res=>{if(!res.ok)throw new Error("precache failed: "+u+" "+res.status);return c.put(u,res)})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME&&k.startsWith("sakuna-pachinko-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  /* Navigations serve the precached index.html: runtime-caching
     the root URL as well stored the same ~1MB HTML twice under
     two keys. Updates arrive via the CACHE_NAME bump. */
  if(e.request.mode==="navigate"){
    e.respondWith(caches.match("./index.html").then(hit=>hit||fetch(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    const url=new URL(e.request.url);
    if(res.ok&&url.origin===self.location.origin
       &&!url.pathname.endsWith("/")&&!url.pathname.endsWith(".html")){
      const copy=res.clone();
      caches.open(CACHE_NAME).then(c=>c.put(e.request,copy));
    }
    return res;
  }).catch(()=>Response.error())));
});
