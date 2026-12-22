// Chez Moritz – Service Worker 2026-12-22a
// Immer zuerst das Netz (neue Versionen kommen sofort an), Speicher nur als Notlösung ohne Verbindung.
const C='cd-2026-12-22a';
const SHELL=['./','index.html','chez-moritz.js','firebase-config.js','manifest.webmanifest','icons/icon-192.png','lib/firebase-app-compat.js','lib/firebase-auth-compat.js','lib/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'no-store'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
function klein(u){return !/\/feeds\/(touren|outlook|vorlagen|standards)\//.test(u.pathname)}
// Klick auf eine Benachrichtigung: offenes Fenster holen und zur Stelle springen
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{},href=d.href||'#start';
 e.waitUntil((async()=>{const L=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const c of L){if('focus' in c){await c.focus();c.postMessage({nfNav:href,id:d.id||''});return}}
  if(self.clients.openWindow)await self.clients.openWindow('./'+href)})())});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return; // Firebase, Schriften, Züge, Wetter: nie anfassen
 const nav=r.mode==='navigate';
 const key=nav?'index.html':u.origin+u.pathname; // ohne ?t=… speichern
 e.respondWith((async()=>{
  try{
   const res=await fetch(r,{cache:'no-store'});
   if(res.ok&&res.type==='basic'&&(nav||klein(u))){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp)).catch(()=>{})}
   return res;
  }catch(err){
   const hit=await caches.match(key,{ignoreSearch:true});
   if(hit)return hit;
   if(nav){const h=await caches.match('./');if(h)return h}
   throw err;
  }
 })());
});
