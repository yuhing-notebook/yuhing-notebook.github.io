'use strict';
const PREFIX='yuhing-classnote-pages-', CACHE=PREFIX+'2.1.0';
const paths=['./','index.html','config.js','styles.css','core.js','app.js','vendor/opencc.js','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
const scope=self.registration.scope, allowed=new Set(paths.map(p=>new URL(p,scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(paths.map(p=>new URL(p,scope).href)))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!allowed.has(r.url))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r,{cache:'no-cache'});if(res.ok&&res.type==='basic')await c.put(r,res.clone());return res;}catch{const cached=await c.match(r);return cached||Response.error();}})());});
