// Djeb's Pilot — application installée (PC, Android, iPhone).
// Rien n'est gardé en mémoire : l'application charge TOUJOURS la dernière version en ligne. Sans internet, une page simple le dit.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
var HORS = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Djeb’s Pilot</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0B0D10;color:#fff;font-family:Arial,sans-serif;text-align:center}div{padding:24px;max-width:340px}h1{font-size:22px;margin:0 0 10px}p{font-size:15px;line-height:1.5;color:#C9CED6}button{margin-top:14px;font:800 16px Arial;padding:13px 24px;border:0;border-radius:12px;background:#E3262F;color:#fff}</style></head><body><div><h1>Pas de connexion internet</h1><p>Djeb’s Pilot a besoin d’internet pour afficher les vraies données. Vérifie le Wi-Fi ou la 4G, puis réessaie.</p><button onclick="location.reload()">↻ Réessayer</button></div><script>addEventListener("online",function(){location.reload()})</script></body></html>';
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate' || new URL(e.request.url).origin !== self.location.origin) return;   // données, images, Yalidine : jamais touchés
  e.respondWith(fetch(e.request).catch(function () { return new Response(HORS, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }));
});
