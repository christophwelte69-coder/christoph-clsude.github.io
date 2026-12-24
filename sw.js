const C="anstoss-v63";
self.addEventListener("install",e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./manifest.webmanifest","./icon-192.png","./icon-512.png"]))); });
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{ const u=new URL(e.request.url); if(e.request.method!=="GET"||u.origin!==location.origin) return;
  const fresh=(e.request.mode==="navigate"||/\.(html|json)$|\/$/.test(u.pathname))?fetch(e.request.url,{cache:"no-store"}):fetch(e.request);
  e.respondWith(fresh.then(r=>{ const k=r.clone(); caches.open(C).then(c=>c.put(e.request,k)); return r; }).catch(()=>caches.match(e.request).then(r=>r||caches.match("./")))); });
self.addEventListener("notificationclick",e=>{ e.notification.close(); e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{ for(const c of cs){ if("focus" in c) return c.focus(); } return self.clients.openWindow("./index.html"); })); });
