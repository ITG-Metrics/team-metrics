/* Works without signal: newest version when online (waits up to 4 seconds), saved copy when not. Updates need no version bump. */
var C='speed-check-1',F=["./", "app.js", "engine.js", "devices.js", "inter.woff2", "manifest.webmanifest", "icon.svg", "icon-180.png", "img/cmd-1.webp", "img/cmd-2.webp", "img/cmd-3.webp", "img/cmd-4.webp", "img/win11-1.webp", "img/win11-2.webp", "img/win11-3.webp", "img/win11-4.webp", "img/win11-5.webp", "img/win11-6.webp"];
addEventListener('install',function(e){skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}))});
addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('speed-check-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return clients.claim()}))});
addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||r.url.indexOf(registration.scope)!==0)return;
 e.respondWith(new Promise(function(ok,no){var done=0,saved=function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==='navigate'?caches.match('./'):undefined)})},give=function(x){if(!done&&x){done=1;ok(x)}};
  var t=setTimeout(function(){saved().then(give)},4000);
  fetch(r,{cache:'no-cache'}).then(function(x){clearTimeout(t);if(x.ok){var y=x.clone();caches.open(C).then(function(c){c.put(r.mode==='navigate'?'./':r,y)})}give(x)},function(er){clearTimeout(t);saved().then(function(m){m?give(m):no(er)})})}))});
