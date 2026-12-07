// written by tools/site.mjs; do not edit (build ec866cad)
// Keeps the whole game on the device. The game's page is network-first (a new version shows at once; the copy is used after
// 3.5 s without an answer, or offline); everything else has a content hash in its name, so it is cache-first, kept in
// one cache from release to release: a release fetches only the files it changed.
const C = 'baper-rasta-files-1';
const KEEP = ["./", "clips/amake-bachan.eed8dca806.mp3", "clips/amar-lungi.4a64d5ed76.mp3", "clips/anarosh-lagbe.de47845f53.mp3", "clips/arektu-bame.357f35623c.mp3", "clips/aro-taka.ff8d5d6973.mp3", "clips/bar-bar.d56c91eae1.mp3", "clips/boss-reply.b9758dc74a.mp3", "clips/brake.b903f16244.mp3", "clips/breaker-whee-2.16b5cf7a87.mp3", "clips/breaker-whee.2f90522a42.mp3", "clips/cartoon-impact.ae5f4cf842.mp3", "clips/chor-chor-vab.2fdd245c6f.mp3", "clips/cough.a96cd00e37.mp3", "clips/crash-meme.41a39e026d.mp3", "clips/dishum.faf67c8dcc.mp3", "clips/disturb-koiren-na.8ac867739a.mp3", "clips/ei-mama-jaba.6f455e9c80.mp3", "clips/europe-rasta.d6a1b71f25.mp3", "clips/good-news.700804499f.mp3", "clips/griberaa.677b472dc9.mp3", "clips/hate-khurto.1c6fa86954.mp3", "clips/hawker-2.8d8165624b.mp3", "clips/hawker.362cc6acbf.mp3", "clips/horn-ahooga.846f8b49d9.mp3", "clips/horn-meme.1ccc7c5463.mp3", "clips/italian-passport.3590d0f002.mp3", "clips/ja-ache.556c5c6aff.mp3", "clips/jan-bolchi.3185b3a436.mp3", "clips/kaj-thik-hoyni.2418eeff1b.mp3", "clips/khela-hobe.95b3a86c0c.mp3", "clips/khoma.5c64bbb681.mp3", "clips/khoma2.6112b87d10.mp3", "clips/ki-pagolami.d0dfd9e148.mp3", "clips/koi-jan.d8bac9e1f8.mp3", "clips/laugh.73c9c61b32.mp3", "clips/man-ahahaugh.782ae5faa0.mp3", "clips/masud.3c9d145934.mp3", "clips/mob-shout-1.c9a29adb68.mp3", "clips/mob-shout-2.9539ef55d8.mp3", "clips/mob-shout-3.1623e8e067.mp3", "clips/no-need-explanation.31a82f4189.mp3", "clips/omagoo.edb20ad25a.mp3", "clips/ostad-maf.8d636ef305.mp3", "clips/phone-pocket.3ff2b5f875.mp3", "clips/please.3b2e219a73.mp3", "clips/punch.0f1f5bcdb1.mp3", "clips/rag-korla.f07bc70386.mp3", "clips/raghob-boal.2b0629fba3.mp3", "clips/run-away.0034b2ba73.mp3", "clips/sir-shanto.36b962590b.mp3", "clips/sneeze.48ee04e928.mp3", "clips/sound-bomb-1.6073551e17.mp3", "clips/sound-bomb-2.fdedbb509b.mp3", "clips/sound-bomb-3.ada3087768.mp3", "clips/sound-bomb-4.c60a739162.mp3", "clips/sound-bomb-5.0fd2b4b086.mp3", "clips/sound-bomb-6.f5d0613d14.mp3", "clips/sound-bomb-7.52f48a77cf.mp3", "clips/sound-bomb-8.6006c001d4.mp3", "clips/sound-bomb-9.043744718e.mp3", "clips/srk-don.21aa2f5ba5.mp3", "clips/srk-laugh.f16ce359dc.mp3", "clips/taka-nai.9cc6b1f4a3.mp3", "clips/technologia.8d50a1dd3a.mp3", "clips/under-water.37e82d7a82.mp3", "clips/vip-era-kara.9eb7064240.mp3", "clips/whistle-tune.44f9175656.mp3", "clips/woman-protishodh.517b569326.mp3", "clips/woman-shout-1.f387d5a74b.mp3", "clips/woman-shout-2.b10a1a5742.mp3", "clips/woman-thappor.0a3a32f4e2.mp3", "clips/wow-na.56bf478643.mp3", "clips/woww.bb2af389b5.mp3", "clips/yooo.ff6db82837.mp3", "fonts/anek-bangla-400-800-bengali.418c763509.woff2", "fonts/anek-bangla-400-800-latin.9d14431a27.woff2", "fonts/baloo-da-2-600-800-bengali.323d936108.woff2", "fonts/baloo-da-2-600-800-latin.074ed9c674.woff2", "fonts/galada-400-bengali.22eba75917.woff2", "fonts/galada-400-latin.59a0eef638.woff2", "fonts/hind-siliguri-700-bengali.b6033f70da.woff2", "fonts/hind-siliguri-700-latin.e8f0fc0cab.woff2", "fonts/share-tech-mono-400-latin.41e6b9f297.woff2", "fonts/tiro-bangla-400-bengali.7132520bbc.woff2", "fonts/tiro-bangla-400-latin.bb748ffc6a.woff2", "race/race.322baad152.js", "race/market.ba82cff901.js", "race/mamarace.a9f26b02bf.js", "parts/bath.b121743b9f.js", "parts/licencepic.e3d5bfee2f.js", "parts/updates.0e1ec8ef6a.js", "parts/showroom.19033f5d99.js", "parts/driver.cd6c46f5f4.js", "game.a912fefdaa.js", "icons/icon-192.34b94b4529.png", "icons/icon-512.65e9924387.png", "icons/apple-touch-icon.79cd53041c.png", "icons/favicon.7eea9784d0.png", "manifest.webmanifest"];
const ALSO = ["clips/music-garage.545e815fea.mp3", "lang/en.b8e694947e.js", "parts/dagi.830a0017c5.js", "parts/radio.c9166d46bb.js", "parts/seat.d446d3a206.js", "race/mama.f4c89844ed.jpg", "race/market.3e2ffeb6ec.jpg", "race/runway.2b66fd298d.jpg", "shots/fisher.44cab3f7fe.jpg", "shots/hawkers.ecae88c010.jpg", "shots/paper.9a1378b338.jpg"];
const HASHED = /\.[0-9a-f]{10}\./
  , at = (u) => new URL(u,self.registration.scope).href;
self.addEventListener('install', (e) => {
    e.waitUntil((async () => {
        const c = await caches.open(C)
          , have = new Set((await c.keys()).map( (r) => r.url));
        await Promise.all(KEEP.filter( (u) => HASHED.test(u) && !have.has(at(u))).map(async (u) => {
            const old = await caches.match(at(u));
            // in an earlier build's cache (they were named by build): moved, not fetched
            return old ? c.put(at(u), old) : c.add(at(u));
        }
        ));
        await c.addAll(KEEP.filter( (u) => !HASHED.test(u)));
        // the page and the manifest, last
        await self.skipWaiting();
    }
    )());
}
);
self.addEventListener('activate', (e) => {
    e.waitUntil((async () => {
        for (const k of await caches.keys())
            if (k.startsWith('baper-rasta-') && k !== C)
                await caches.delete(k);
        const c = await caches.open(C)
          , mine = new Set([...KEEP, ...ALSO].map(at));
        for (const r of await c.keys())
            if (!mine.has(r.url))
                await c.delete(r);
        // no longer part of the site
        await self.clients.claim();
    }
    )());
}
);
self.addEventListener('fetch', (e) => {
    const req = e.request
      , url = new URL(req.url);
    if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/'))
        return;
    // analytics, the list's functions and the like go straight to the network
    if (req.mode === 'navigate') {
        // only the game's own page; the maker's page, the disclaimer, the privacy page and any other address go to the
        // network untouched (until 27 October 2026 every page load came here: a slow one got the stored game in their place,
        // and a page that loaded was stored as the game, so a slow start could show the maker's page)
        const home = new URL(self.registration.scope).pathname;
        if (url.pathname !== home && url.pathname !== home + 'index.html')
            return;
        const net = fetch(req).then( (r) => {
            if (r.ok) {
                const copy = r.clone();
                caches.open(C).then( (c) => c.put('./', copy));
            }
            return r;
        }
        );
        const slow = new Promise( (ok) => setTimeout(ok, 3500)).then( () => caches.match('./'));
        e.respondWith(Promise.race([net, slow.then( (hit) => hit || net)]).catch( () => caches.match('./')).then( (r) => r || net));
        return;
    }
    e.respondWith(caches.match(req).then( (hit) => hit || fetch(req).then( (r) => {
        if (r.ok && url.pathname.match(/\.[0-9a-f]{10}\./)) {
            const copy = r.clone();
            caches.open(C).then( (c) => c.put(req, copy));
        }
        return r;
    }
    )));
}
);
