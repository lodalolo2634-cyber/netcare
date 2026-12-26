var C="netcare-v1";
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","./index.html"])}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  var u=new URL(e.request.url);
  if(u.origin!==location.origin&&u.hostname.indexOf("fonts.")!==0)return;
  e.respondWith(fetch(e.request).then(function(r){
    var cp=r.clone();
    caches.open(C).then(function(c){return c.put(e.request,cp)}).catch(function(){});
    return r;
  }).catch(function(){
    return caches.match(e.request).then(function(m){return m||caches.match("./index.html")});
  }));
});
