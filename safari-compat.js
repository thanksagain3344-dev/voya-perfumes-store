self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  const ua=self.navigator.userAgent||'';
  const appleSafari=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&/Safari/.test(ua)&&!/(Chrome|Chromium)/.test(ua));
  if(!appleSafari||request.method!=='GET'||!url.pathname.endsWith('/Voya%20Perfumes%20home%20page.html'))return;
  event.respondWith((async()=>{
    const response=await fetch(request);
    if(!response.ok)return response;
    const html=await response.text();
    const patch='<script>(function(){var u=navigator.userAgent||"";if(/iPad|iPhone|iPod/.test(u)||(u.indexOf("Macintosh")>-1&&navigator.maxTouchPoints>1)){var hooked=new WeakSet();function fix(d){if(!d||!d.documentElement)return;if(d.querySelector(".reveal")&&!d.getElementById("voya-safari-visible-fallback")){var s=d.createElement("style");s.id="voya-safari-visible-fallback";s.textContent=".reveal,.reveal:not(.visible){opacity:1!important;visibility:visible!important;transform:none!important}";(d.head||d.documentElement).appendChild(s)}Array.prototype.forEach.call(d.querySelectorAll("iframe"),function(f){if(!hooked.has(f)){hooked.add(f);f.addEventListener("load",function(){try{fix(f.contentDocument)}catch(e){}})}try{fix(f.contentDocument)}catch(e){}})}fix(document);setInterval(function(){fix(document)},750)}})();</script>';
    const updated=html.replace(/<\/body\s*>/i,patch+'\n$&');
    if(updated===html)return response;
    const headers=new Headers(response.headers);
    headers.delete('content-length');
    headers.set('content-type','text/html; charset=utf-8');
    headers.set('cache-control','no-cache');
    return new Response(updated,{status:response.status,statusText:response.statusText,headers});
  })());
});
