var Ys = globalThis.__baperRaceDeps
  , {$: $t, bn: Yt, taka: Oe, MONEY: me, ANALYTICS: Ie, WANTED: gt, weekOf: Rt} = Ys
  , H = (t, o="", s="") => {
    let e = document.createElement(t);
    return o && (e.textContent = o),
    s && (e.className = s),
    e
}
  , xe = t => Yt((t / 1e3).toFixed(1))
  , Pe = {
    plane: [{
        text: "জিতুন",
        ok: t => t.win
    }, {
        text: "৩৭ সেকেন্ডের নিচে",
        ok: t => t.win && t.secs < 37
    }, {
        text: "পারফেক্ট টানে জিতুন",
        ok: t => t.win && t.perfect
    }],
    market: [{
        text: "জিতুন",
        ok: t => t.win
    }, {
        text: "২৬ সেকেন্ডের নিচে",
        ok: t => t.win && t.secs < 26
    }, {
        text: "একটা দোকানও না ভেঙে",
        ok: t => t.win && !t.smashed && !t.glass
    }],
    mama: [{
        text: "জিতুন",
        ok: t => t.win
    }, {
        text: "৩৫ সেকেন্ডের নিচে",
        ok: t => t.win && t.secs < 35
    }, {
        text: "তিন মামাই ঝেড়ে, পাংচার ছাড়া",
        ok: t => t.win && t.freed >= 3 && !t.flats
    }]
}
  , rs = {
    next: "পরের তারা",
    all: "সব তারা আপনার!"
}
  , Us = t => t.map(o => o ? "★" : "☆").join("")
  , zt = {
    lit(t) {
        let o = me.stars();
        return [1, 2, 3].map(s => !!o[`${t}${s}`])
    },
    count(t) {
        return this.lit(t).filter(Boolean).length
    },
    next(t) {
        let o = this.lit(t).indexOf(!1);
        return o < 0 ? null : {
            n: o + 1,
            text: Pe[t][o].text,
            pays: me.pays("star", `${t}${o + 1}`)
        }
    },
    earn(t, o) {
        let s = Pe[t];
        if (!s)
            return [];
        let e = this.lit(t)
          , a = [];
        return s.forEach( (n, r) => {
            if (e[r] || !n.ok(o))
                return;
            let h = me.star(t, r + 1);
            h && (a.push({
                n: r + 1,
                text: n.text,
                paid: h
            }),
            Ie.event("race_star", {
                race: t,
                level: r + 1
            }))
        }
        ),
        a.length && dispatchEvent(new Event("baper-stars")),
        a
    },
    poster(t, o) {
        if (!t)
            return;
        t.replaceChildren(H("b", Us(this.lit(o)), "st"));
        let s = this.next(o);
        s ? (t.append(H("i", rs.next)),
        t.append(H("span", s.text))) : t.append(H("i", rs.all))
    }
}
  , Le = {
    time: "সময়",
    best: "সেরা",
    record: "নতুন রেকর্ড!",
    prize: "বকশিশ",
    fresh: "নতুন!",
    sec: "সে"
}
  , Et = {
    show({race: t, title: o, sub: s="", tiles: e=[], earned: a=[], details: n=[]}) {
        $t("#rTitle").textContent = o;
        let r = $t("#rSub");
        r.textContent = s,
        r.hidden = !s;
        let h = $t("#rTiles");
        h.replaceChildren();
        for (let c of e.slice(0, 3)) {
            let y = H("div", "", "rt" + (c.cls ? " " + c.cls : ""))
              , p = H("b", c.value);
            c.unit && p.append(H("i", c.unit)),
            y.append(H("small", c.label), p),
            h.append(y)
        }
        h.hidden = !e.length,
        this.stars(t, a);
        let u = $t("#rTime");
        u.textContent = n.filter(Boolean).join(" · "),
        u.hidden = !u.textContent
    },
    stars(t, o=[]) {
        let s = $t("#rStars")
          , e = Pe[t];
        if (s.replaceChildren(),
        !e) {
            s.hidden = !0;
            return
        }
        let a = zt.lit(t)
          , n = new Map(o.map(r => [r.n, r.paid]));
        e.forEach( (r, h) => {
            let u = h + 1
              , c = n.has(u)
              , y = H("div", "", "rs " + (c ? "new" : a[h] ? "lit" : "off"));
            y.style.setProperty("--i", String([...n.keys()].indexOf(u)));
            let p = H("em");
            c ? p.append(H("i", Le.fresh), H("span", "+" + Oe(n.get(u)))) : a[h] ? p.textContent = "✓" : p.textContent = Oe(me.pays("star", `${t}${u}`)),
            y.append(H("b", a[h] ? "★" : "☆"), H("span", r.text), p),
            s.append(y)
        }
        ),
        s.className = n.size ? "got" : "",
        s.hidden = !1
    },
    timeTiles(t, o, s, e) {
        let a = Le;
        return s ? [{
            label: a.record,
            value: e(t),
            unit: a.sec,
            cls: "rec"
        }] : [{
            label: a.time,
            value: e(t),
            unit: a.sec
        }, ...o && o !== t ? [{
            label: a.best,
            value: e(o),
            unit: a.sec
        }] : []]
    },
    place(t) {
        let o = $t("#rPlace");
        if (o.replaceChildren(),
        !t || !(t.rank || t.need)) {
            o.hidden = !0;
            return
        }
        let s = e => Yt((e / 1e3).toFixed(1));
        t.rank ? (o.append(H("b", `🏆 এই সপ্তাহে #${Yt(String(t.rank))}`)),
        t.kept ? o.append(H("span", `আপনার এই সপ্তাহের সেরা ${s(t.best)} সে`)) : t.rank === 1 ? o.append(H("span", "সবার আগে আপনি!")) : t.next && o.append(H("span", `পরের টার্গেট: ${t.next.name || "অজ্ঞাতনামা চালক"} ${s(t.next.ms)} সে`))) : o.append(H("span", `সপ্তাহের ১০০-তে উঠতে আরও ${s(t.need)} সে কম লাগবে`)),
        o.hidden = !1
    },
    prizeTile(t) {
        return t ? [{
            label: Le.prize,
            value: "+" + Oe(t),
            cls: "money"
        }] : []
    }
}
  , ee = "baperRasta.raceBoard"
  , _e = "baperRasta.raceSeen"
  , He = "baperRasta.raceWeek"
  , Ct = t => {
    try {
        return JSON.parse(localStorage.getItem(t) || "null")
    } catch {
        return null
    }
}
  , be = (t, o) => {
    try {
        localStorage.setItem(t, JSON.stringify(o))
    } catch {}
}
  , Xs = t => new Promise(o => setTimeout(o, t))
  , ls = {
    anon: "অজ্ঞাতনামা চালক",
    you: "আপনি"
}
  , Q = {
    on: gt.on,
    data: null,
    got: 0,
    stale: !1,
    tok: {},
    passed: {},
    mine(t, o=Rt(Date.now())) {
        let s = Ct(ee);
        return s && s.week === o && s[t] ? s[t] : {}
    },
    own(t, o=Rt(Date.now())) {
        let s = Ct(He);
        return s && s.week === o && s[t] > 0 ? s[t] : 0
    },
    keepOwn(t, o, s) {
        let e = Ct(He);
        (!e || e.week !== s) && (e = {
            week: s
        }),
        (!(e[t] > 0) || o < e[t]) && (e[t] = o,
        be(He, e))
    },
    keep(t, o, s, e) {
        let a = Ct(ee);
        (!a || a.week !== e) && (a = {
            week: e
        }),
        a[t] = {
            best: o,
            rank: s
        },
        be(ee, a)
    },
    cut(t) {
        let o = this.data && this.data.week === Rt(Date.now()) && this.data.races[t];
        return o && o.cut || 0
    },
    start(t) {
        this.on && (this.tok[t] = gt.raceToken().catch( () => null))
    },
    async finish(t, o, s) {
        let e = this.tok[t];
        if (this.tok[t] = null,
        !this.on || !o)
            return null;
        let a = Math.round(s * 1e3)
          , n = Rt(Date.now())
          , r = this.mine(t, n)
          , h = this.cut(t);
        if (this.keepOwn(t, a, n),
        r.best && a >= r.best)
            return {
                rank: r.rank,
                best: r.best,
                kept: !0
            };
        if (h && a >= h)
            return {
                need: a - h + 100
            };
        let u = await Promise.race([e, Xs(1e4)]);
        if (!u)
            return null;
        let c = await gt.raceSend({
            race: t,
            ms: a,
            t: u.t
        });
        return !c || !c.ok ? (Ie.event("race_board", {
            action: "post",
            race: t,
            result: c && c.error || "none"
        }),
        null) : (gt.adopt(c),
        this.keep(t, c.best, c.rank, c.week),
        this.seen(t, c.rank, c.week),
        this.stale = !0,
        Ie.event("race_board", {
            action: "post",
            race: t,
            result: c.rank ? "ranked" : "under"
        }),
        c)
    },
    async refresh() {
        if (!this.on)
            return;
        let t = Rt(Date.now())
          , [o,s] = await Promise.all([fetch(`api/race${this.stale ? "?fresh=" + Date.now() : ""}`).then(e => e.json()).catch( () => null), gt.raceLook()]);
        if (o && o.ok && (this.data = o,
        this.got = Date.now(),
        this.stale = !1),
        s && s.ok) {
            gt.adopt(s);
            let e = Ct(_e)
              , a = e && e.week === s.week ? e : {}
              , n = Ct(ee);
            if (n && n.week === s.week) {
                for (let r of Object.keys(n))
                    r !== "week" && !(s.places || {})[r] && delete n[r];
                be(ee, n)
            }
            for (let[r,h] of Object.entries(s.places || {}))
                this.keep(r, h.best, h.rank, s.week),
                this.passed[r] = a[r] && h.rank && h.rank > a[r] ? h.rank - a[r] : 0,
                h.rank && this.seen(r, h.rank, s.week)
        }
        t !== (this.data && this.data.week) && (this.passed = {})
    },
    seen(t, o, s) {
        let e = Ct(_e);
        (!e || e.week !== s) && (e = {
            week: s
        }),
        e[t] = o,
        be(_e, e)
    },
    poster(t, o) {
        if (!t)
            return;
        let s = this.on && this.data && this.data.week === Rt(Date.now()) ? this.data.races[o] : null;
        if (!s) {
            t.hidden = !0;
            return
        }
        let e = s.top[0]
          , a = this.mine(o)
          , n = this.passed[o] || 0
          , r = a.rank ? 0 : this.own(o);
        t.className = "rb-week" + (n ? " passed" : ""),
        t.textContent = n ? `${Yt(String(n))} জন আপনাকে পেছনে ফেলেছে!` + (a.rank ? ` এখন #${Yt(String(a.rank))}` : "") : e ? `🏆 ${e.name || ls.anon} ${xe(e.ms)} সে` + (a.rank ? ` · আপনি #${Yt(String(a.rank))}` : r ? ` · আপনার ${xe(r)} সে` : "") : "🏆 এই সপ্তাহে এখনো কেউ নেই",
        t.hidden = !1
    },
    rows(t) {
        let o = this.data && this.data.week === Rt(Date.now()) ? this.data.races[t] : null;
        return o ? o.top.map( (s, e) => ({
            n: e + 1,
            name: s.name || ls.anon,
            time: xe(s.ms),
            me: !!gt.me && s.id === gt.me
        })) : null
    },
    secs: xe
};
var Y = globalThis.__baperRaceDeps;
Object.assign(Y, {
    STARS: zt,
    RCARD: Et,
    RBOARD: Q
});
var {THREE: x, RACE_ART: Ut, sfx: W, $: w, IS_TOUCH: es, bn: vt, clamp: K, damp: O, taka: kt, DAY: we, setTime: hs, GB: N, HOOD_COLS: cs, LOWERS: js, MAT: $, PI: v, SHIRTS: Ks, SKINS: Vs, UNIT: Ts, makeVehicleObj: fs, mat4: Re, MONEY: ct, QUALITY: De, CAM: rt, FX: R, PLAYER: lt, RENDERER: Ge, SCENE: ut, SUN: ye, TEX: Fe, fitFont: _t, mkCanvas: It, toTex: Pt, facadeUV: qs, ANALYTICS: Xt, G: ht, KEY: V, MSG: X, TICKER: Zs, TOUCH: se, releaseTouch: ds, PAD: oe, P: l, SPEED: Wt, PLANE: Js, steerToward: Qs} = Y
  , _ = 520
  , J = 20
  , As = -7
  , Nt = 70
  , Mt = 112
  , ps = 4e3
  , et = 1.2
  , Zt = 1.2
  , qt = 3.9 * et
  , ae = 5.05 * et
  , to = 2 * et
  , ge = .75 * et
  , Vt = 6.1 * et
  , eo = 2.4 * et
  , I = -80
  , $e = [30, 78, 126, 174]
  , us = 62
  , ke = 205
  , so = -3.9
  , dt = 400
  , Me = -12.5
  , st = -95
  , z = [-57, -33]
  , Bt = st - 40
  , mt = 12
  , Jt = -49
  , xs = z[1] + 32
  , nt = Zt - mt
  , ot = Jt + mt
  , Ht = Jt + (Zt - As)
  , bs = mt - (Zt - As)
  , Ot = (t, o) => o >= ot ? o : t >= nt ? ot - (v / 2 - Math.atan2(t - nt, ot - o)) * bs : ot - v / 2 * bs - (nt - t)
  , oo = (t, o) => o >= ot ? 0 : t >= nt ? -v / 2 + Math.atan2(t - nt, ot - o) : -v / 2
  , ie = Ot(st, Ht)
  , Lt = nt - (st - qt)
  , ze = v / 2 * mt
  , ao = (t, o) => {
    if (t <= Lt)
        o.x = st - qt + t,
        o.s = Jt,
        o.yaw = -v / 2;
    else if (t <= Lt + ze) {
        let s = (t - Lt) / mt;
        o.x = nt + mt * Math.sin(s),
        o.s = ot - mt * Math.cos(s),
        o.yaw = -v / 2 + s
    } else
        o.x = Zt,
        o.s = ot + t - Lt - ze,
        o.yaw = 0;
    return o
}
  , ms = {
    taxi: 17,
    turn: 8.5,
    acc: 5.5,
    brake: 5,
    run: .74,
    top: 46,
    ram: .9
}
  , jt = [st + 10, (Jt + Ht) / 2]
  , ws = Ot(st + 10, Ht)
  , ne = st + 13
  , Rs = Jt - Vt - .6
  , Cs = Ht + 6.2
  , ve = (Rs + Cs) / 2
  , zs = (Cs - Rs) / 2
  , Es = 2 * zs - .6
  , Se = Es * 3.25 / 17.3
  , Te = 6.9
  , Ae = {
    v: 26,
    acc: 16,
    sec: 4,
    fly: 1.25
}
  , Ye = 3.2
  , Ue = [1, 1.9, 2.8, 3.7]
  , io = .28
  , no = 1
  , ro = .75
  , lo = "খুলছে…"
  , ys = "baperRasta.raceReload"
  , Xe = {
    reload: "নতুন সংস্করণ আনছি…",
    retry: "রেস খুলল না। নেট দেখে আবার চাপুন।",
    offline: "নেট নাই। রেস খুলতে নেট লাগে।"
}
  , je = {
    wait: "লোড হচ্ছে…",
    empty: "এই সপ্তাহে এখনো কেউ নেই। প্রথম হোন!",
    you: "আপনি"
}
  , gs = ct.pays("race")
  , tt = 16053488
  , re = 15526626
  , bt = 1382170
  , Ke = 10133670
  , Ve = 2766915
  , le = 10133146
  , ho = 6251874
  , qe = 879430
  , Ce = 16763679
  , co = 7182917
  , P = (t, o, s, e, a, n, r=0, h={}) => t.add(Ts.plane, Re(o, r, -s, e, a, 1, -v / 2, 0, 0), n, h)
  , he = (t, o=0) => vt(t.toFixed(o))
  , Ze = t => t * t * (3 - 2 * t)
  , D = {
    top: 739248,
    hor: 10275822,
    sunCol: 16773330,
    sunOff: [-60, 58, 56],
    sun: [16771526, 2.55],
    hemi: [14215935, 9412454, 2],
    exposure: 1.06,
    fog: [190, 980],
    cloud: 16777215
}
  , G = {
    go: "টাওয়ার: রানওয়েতে একটা অটো! ক্লিয়ারেন্স কে দিল?!",
    pass: "পাইলট: টাওয়ার, একটা অটো আমাকে ওভারটেক করল!",
    train: "টাওয়ার: সাবধান, লাগেজ পার হচ্ছে!",
    wing: "মাথা সাবধান! ডানা যাচ্ছে মাথার উপর দিয়ে",
    back: "পাইলট হাসছে। যাত্রী ভিডিও করছে!",
    hookTip: "বাঁয়ে রানওয়ের লাইটে হুক! ধরলেই সুপার টান",
    hook: "রানওয়ের লাইটেও হুক! সুপার টান!",
    wash: "প্রপেলারের বাতাস! পেছনে থাকবেন না",
    side: "পাইলট: এই অটো, সাইড! সাইড!",
    turnTip: "বাঁয়ে টার্ন! ভেতর দিয়ে কাটেন, প্লেন টার্নে আস্তে",
    ram: "পাইলট: প্লেনে গুঁতা দেন?! দাঁড়ান!",
    swat: "পাইলট: এই নেন, ডানার বাড়ি!",
    foul: "ফাউল! আগে আগে টান দিলে হয়?",
    ready: es ? "“টান!” উঠলেই ⚡ টান চেপে ধরেন" : "“টান!” উঠলেই Shift বা Space চেপে ধরেন",
    perfect: "পারফেক্ট টান!",
    bags: ["লুঙ্গি উড়ছে!", "রাইস কুকারটা গেল!", "কার লাগেজ এটা?!"],
    grass: "ঘাসে না, রানওয়েতে!"
}
  , Je = {
    selfie: {
        hx: .45,
        hs: .35,
        walk: 0,
        near: "সেলফি ভাই: ভাই, একটু আস্তে! লাইভে আছি!",
        hit: "সেলফি ভাই: ভিউ হবে, ভিউ!"
    },
    tea: {
        hx: .45,
        hs: .35,
        walk: 1,
        near: "চা-ওয়ালা: চা লাগবে? রানওয়ে স্পেশাল!",
        hit: "চা-ওয়ালা: আমার কেতলি! চায়ের বিল দিয়ে যান!"
    },
    lost: {
        hx: 1.15,
        hs: .45,
        walk: .8,
        near: "যাত্রী: ভাই, কক্সবাজারের প্লেন কোনটা? এইটা?",
        hit: "যাত্রী: লাগেজের ওজন কমে গেল! বাড়তি টাকা আর লাগবে না!"
    },
    cow: {
        hx: 1.2,
        hs: .45,
        walk: .22,
        near: "টাওয়ার: রানওয়েতে আবার গরু! কার গরু?!",
        hit: "গরু নড়ে না, অটোই নড়ল!"
    }
}
  , fo = [[58, 112], [138, 172], [238, 318], [426, 482]]
  , Qe = [-15, -4.5]
  , Kt = [-17, -3.5];
function po() {
    let s = It(1536, 300)
      , e = s.getContext("2d")
      , a = 52
      , n = 58
      , r = e.createLinearGradient(0, a, 0, 300 - n);
    r.addColorStop(0, "#ff2f7a"),
    r.addColorStop(.55, "#e0156a"),
    r.addColorStop(1, "#9c0d5e"),
    e.fillStyle = r,
    e.fillRect(0, 0, 1536, 300),
    e.save(),
    e.beginPath(),
    e.rect(0, a, 1536, 300 - a - n),
    e.clip(),
    e.translate(1536 / 2, 300 * .5);
    for (let m = 0; m < 36; m++)
        e.rotate(v / 18),
        e.fillStyle = m % 2 ? "rgba(255,230,120,.10)" : "rgba(255,255,255,.04)",
        e.beginPath(),
        e.moveTo(0, 0),
        e.lineTo(1536, -70),
        e.lineTo(1536, 70),
        e.closePath(),
        e.fill();
    e.restore();
    let h = e.createRadialGradient(1536 / 2, 300 * .5, 20, 1536 / 2, 300 * .5, 1536 * .4);
    h.addColorStop(0, "rgba(255,220,120,.45)"),
    h.addColorStop(1, "rgba(255,220,120,0)"),
    e.fillStyle = h,
    e.fillRect(0, a, 1536, 300 - a - n),
    e.fillStyle = "#0d7a48",
    e.fillRect(0, 0, 1536, a),
    e.fillStyle = "#ffd23f",
    e.fillRect(0, a - 4, 1536, 4),
    e.fillStyle = "#ffd23f",
    e.fillRect(0, 300 - n, 1536, n),
    e.fillStyle = "#0d7a48",
    e.fillRect(0, 300 - n, 1536, 4);
    let u = (m, f, S, E) => {
        e.fillStyle = E;
        for (let A = 0; A < 5; A++) {
            let B = A * 1.2566;
            e.beginPath(),
            e.ellipse(m + Math.cos(B) * S * .55, f + Math.sin(B) * S * .55, S * .5, S * .32, B, 0, 7),
            e.fill()
        }
        e.fillStyle = "#ffd23f",
        e.beginPath(),
        e.arc(m, f, S * .3, 0, 7),
        e.fill()
    }
    ;
    for (let m = 220, f = 0; m < 1326; m += 34,
    f++)
        u(m, 300 - n - 13, 10, ["#ffffff", "#2ee6ff", "#ffe14d"][f % 3]);
    e.textAlign = "center",
    e.textBaseline = "middle",
    e.lineJoin = "round",
    e.fillStyle = "#ffffff",
    _t(e, "মহা রানওয়ে রেস  •  টেসলা বনাম প্লেন", 1116, 34, 800, "Anek Bangla"),
    e.fillText("মহা রানওয়ে রেস  •  টেসলা বনাম প্লেন", 1536 / 2, a / 2 + 1);
    let c = "রাস্তা আছে যেখানে, টেসলা চলবে সেখানে"
      , y = a + (300 - a - n) / 2 - 6;
    _t(e, c, 1096, 112, 800, "Baloo Da 2"),
    e.fillStyle = "rgba(40,0,30,.55)",
    e.fillText(c, 1536 / 2 + 6, y + 7),
    e.strokeStyle = "#3a0030",
    e.lineWidth = 17,
    e.strokeText(c, 1536 / 2, y);
    let p = e.createLinearGradient(0, y - 50, 0, y + 50);
    p.addColorStop(0, "#fffbd0"),
    p.addColorStop(.42, "#ffe425"),
    p.addColorStop(1, "#ffb000"),
    e.fillStyle = p,
    e.fillText(c, 1536 / 2, y);
    let b = "আয়োজনে: বাপের রাস্তা চালক সমিতি  •  ১ম পুরস্কার: ১ গামলা জেট ফুয়েল";
    e.fillStyle = "#4a0838",
    _t(e, b, 1176, 30, 800, "Anek Bangla"),
    e.fillText(b, 1536 / 2, 300 - n / 2 + 2);
    let k = (m, f) => {
        e.fillStyle = "#fff",
        e.beginPath(),
        e.arc(m, f, 78, 0, 7),
        e.fill()
    }
      , g = y + 4;
    k(120, g),
    e.save(),
    e.beginPath(),
    e.arc(120, g, 70, 0, 7),
    e.clip();
    for (let m = 0; m < 7; m++)
        for (let f = 0; f < 7; f++)
            e.fillStyle = (m + f) % 2 ? "#111" : "#fff",
            e.fillRect(50 + f * 20, g - 70 + m * 20, 20, 20);
    e.restore(),
    k(1416, g),
    e.save(),
    e.translate(1416, g),
    e.rotate(-.5),
    e.fillStyle = "#0d7a48",
    e.beginPath(),
    e.ellipse(0, 0, 10, 54, 0, 0, 7),
    e.fill(),
    e.fillRect(-58, -4, 116, 15),
    e.fillRect(-22, 40, 44, 11),
    e.restore();
    for (let m of [120, 1416])
        e.strokeStyle = "#ffd23f",
        e.lineWidth = 9,
        e.beginPath(),
        e.arc(m, g, 74, 0, 7),
        e.stroke(),
        e.strokeStyle = "#3a0030",
        e.lineWidth = 3,
        e.beginPath(),
        e.arc(m, g, 79, 0, 7),
        e.stroke();
    let M = e.createLinearGradient(0, 0, 0, 300);
    M.addColorStop(0, "rgba(255,255,255,.14)"),
    M.addColorStop(.32, "rgba(255,255,255,0)"),
    e.fillStyle = M,
    e.fillRect(0, 0, 1536, 300);
    for (let m = 0; m < 2200; m++)
        e.fillStyle = `rgba(0,0,0,${(.025 + .04 * (m * .618 % 1)).toFixed(3)})`,
        e.fillRect(m * 263.7 % 1536, m * 71.3 % 300, 2, 2);
    for (let m of [16, 52, 1484, 1520])
        for (let f of [14, 286])
            e.fillStyle = "#d6d9dc",
            e.beginPath(),
            e.arc(m, f, 8, 0, 7),
            e.fill(),
            e.fillStyle = "#2b2b2b",
            e.beginPath(),
            e.arc(m, f, 4, 0, 7),
            e.fill();
    return Pt(s, !1)
}
function uo() {
    let s = It(2560, 200)
      , e = s.getContext("2d");
    return e.fillStyle = "#f4efe2",
    e.fillRect(0, 0, 2560, 200),
    e.fillStyle = "#d9d2bf",
    e.fillRect(0, 192, 2560, 8),
    e.textAlign = "center",
    e.textBaseline = "middle",
    e.fillStyle = "#b3172b",
    e.font = '800 82px "Anek Bangla", "Noto Sans", sans-serif',
    _t(e, "HAZRAT SHAHJALAL INTERNATIONAL AIRPORT DHAKA", 2440, 82, 800, "Anek Bangla"),
    e.fillText("HAZRAT SHAHJALAL INTERNATIONAL AIRPORT DHAKA", 2560 / 2, 54),
    _t(e, "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর ঢাকা", 2260, 84, 800, "Anek Bangla"),
    e.fillText("হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর ঢাকা", 2560 / 2, 146),
    Pt(s, !1)
}
function xo(t, o) {
    let s = new x.PlaneGeometry(t,o,28,4)
      , e = s.attributes.position;
    for (let b = 0; b < e.count; b++) {
        let k = e.getX(b)
          , g = e.getY(b)
          , M = k / (t / 2);
        e.setZ(b, Math.sin(k * .9 + g * .8) * .06 + Math.sin(k * 2.1 - g) * .025),
        e.setY(b, g - (1 - M * M) * .14)
    }
    s.computeVertexNormals();
    let a = e.count
      , n = Array.from(e.array)
      , r = Array.from(s.attributes.normal.array)
      , h = Array.from(s.attributes.uv.array)
      , u = Array.from(s.index.array)
      , c = [];
    for (let b = 0; b < a; b++) {
        let k = .86 + .14 * (r[b * 3 + 2] * .6 - r[b * 3] * .5 + r[b * 3 + 1] * .5);
        c.push(k, k, k)
    }
    let y = u.slice();
    for (let b = 0; b < u.length; b += 3)
        y.push(u[b] + a, u[b + 2] + a, u[b + 1] + a);
    let p = new x.BufferGeometry;
    return p.setAttribute("position", new x.Float32BufferAttribute(n.concat(n),3)),
    p.setAttribute("normal", new x.Float32BufferAttribute(r.concat(r.map(b => -b)),3)),
    p.setAttribute("uv", new x.Float32BufferAttribute(h.concat(h.map( (b, k) => k % 2 ? b : 1 - b)),2)),
    p.setAttribute("color", new x.Float32BufferAttribute(c.concat(c),3)),
    p.setIndex(y),
    p
}
function bo() {
    let s = It(1024, 512)
      , e = s.getContext("2d");
    e.textAlign = "center",
    e.textBaseline = "middle",
    e.fillStyle = "#f2f0e8",
    _t(e, "এখান থেকে উড়ুন", 964, 190, 800, "Baloo Da 2"),
    e.fillText("এখান থেকে উড়ুন", 1024 / 2, 132),
    e.font = '900 250px "Baloo Da 2", sans-serif',
    e.fillText("14", 256, 392),
    e.fillStyle = "#ffe14d",
    e.beginPath();
    for (let[a,n] of [[800, 276], [704, 402], [766, 402], [730, 500], [846, 366], [784, 366], [832, 276]])
        e.lineTo(a, n);
    e.closePath(),
    e.fill(),
    e.globalCompositeOperation = "destination-out";
    for (let a = 0; a < 900; a++)
        e.fillStyle = `rgba(0,0,0,${(.15 + .5 * (a * .618034 % 1)).toFixed(2)})`,
        e.fillRect(a * 197.3 % 1024, a * 89.7 % 512, 2 + a % 5 * 3, 1 + a % 3);
    return Pt(s, !1)
}
function mo() {
    let s = It(1024, 256)
      , e = s.getContext("2d");
    e.textAlign = "center",
    e.textBaseline = "middle",
    e.fillStyle = "#0d6b46",
    _t(e, "লেট লতিফ এয়ার", 984, 112, 800, "Baloo Da 2"),
    e.fillText("লেট লতিফ এয়ার", 1024 / 2, 66);
    let a = 128
      , n = 192
      , r = 56;
    return e.fillStyle = "#ffcb1f",
    e.beginPath(),
    e.arc(a, n, r, 0, 7),
    e.fill(),
    e.strokeStyle = "#0d6b46",
    e.lineWidth = 9,
    e.lineCap = "round",
    e.beginPath(),
    e.arc(a, n, r - 10, 0, 7),
    e.stroke(),
    e.beginPath(),
    e.moveTo(a, n),
    e.lineTo(a, n - 30),
    e.moveTo(a, n),
    e.lineTo(a + 24, n + 14),
    e.stroke(),
    e.fillStyle = "#2b3036",
    e.font = '800 96px "Share Tech Mono", ui-monospace, monospace',
    e.fillText("S2-LTF", 640, 194),
    Pt(s, !1)
}
function ks(t, [o,s,e,a,n], r, h, u, c, [y,p,b,k]) {
    let g = []
      , M = []
      , m = [];
    for (let E = 0; E <= 10; E++)
        for (let A = 0; A <= 1; A++) {
            let B = r + (h - r) * E / 10
              , L = A ? c : u
              , U = 1 - ((L - o) / a) ** 2 - ((B - s) / n) ** 2;
            g.push(t * (e * Math.sqrt(Math.max(0, U)) + .012), L, B);
            let at = t > 0 ? 1 - E / 10 : E / 10;
            M.push(y + at * (b - y), A ? k : p)
        }
    for (let E = 0; E < 10; E++) {
        let A = E * 2;
        t > 0 ? m.push(A, A + 1, A + 2, A + 1, A + 3, A + 2) : m.push(A, A + 2, A + 1, A + 1, A + 2, A + 3)
    }
    let S = new x.BufferGeometry;
    return S.setAttribute("position", new x.Float32BufferAttribute(g,3)),
    S.setAttribute("uv", new x.Float32BufferAttribute(M,2)),
    S.setIndex(m),
    S.computeVertexNormals(),
    S
}
function wo() {
    let o = It(512, 512)
      , s = o.getContext("2d");
    for (let n = 0; n < 4; n++)
        s.fillStyle = n % 2 ? "#6f9b46" : "#79a64d",
        s.fillRect(n * 512 / 4, 0, 512 / 4, 512);
    let e = 3
      , a = () => (e = e * 16807 % 2147483647) / 2147483647;
    for (let n = 0; n < 9e3; n++)
        s.fillStyle = ["#5d8a3a", "#86b257", "#6a9443", "#93ba61", "#577f36"][n % 5],
        s.fillRect(a() * 512, a() * 512, 1 + a() * 2, 2 + a() * 3);
    for (let n = 0; n < 18; n++)
        s.fillStyle = `rgba(${n % 3 ? "120,105,70" : "70,110,45"},.18)`,
        s.beginPath(),
        s.ellipse(a() * 512, a() * 512, 10 + a() * 26, 6 + a() * 14, a() * 3, 0, 7),
        s.fill();
    return Pt(o, !0)
}
function *yo(t) {
    let e = It(1024, 512)
      , a = e.getContext("2d")
      , n = 11
      , r = () => (n = n * 16807 % 2147483647) / 2147483647
      , h = (u, c, y, p, b, k) => {
        let g = a.createRadialGradient(u, c, y * p, u, c, y);
        g.addColorStop(0, b),
        g.addColorStop(1, k),
        a.fillStyle = g,
        a.beginPath(),
        a.arc(u, c, y, 0, 7),
        a.fill()
    }
    ;
    for (let u = 0; u < 4; u++) {
        let c = u % 2 * 512 + 256
          , y = Math.floor(u / 2) * 256 + 210
          , p = 30 + u * 3
          , b = [];
        for (let M = 0; M < p; M++) {
            let m = (r() - .5) * 380
              , f = Math.max(0, 1 - Math.abs(m) / 200)
              , S = 15 + r() * 17 + 26 * f
              , E = y - S * .5 - r() * 92 * f * f;
            b.push([c + m, E, S])
        }
        b.sort( (M, m) => m[1] - M[1]);
        for (let[M,m,f] of b)
            h(M, m, f, .86, "rgba(176,192,214,1)", "rgba(176,192,214,0)");
        for (let[M,m,f] of b)
            h(M - f * .16, m - f * .26, f * .84, .62, "rgba(255,255,255,1)", "rgba(250,252,255,0)");
        a.globalCompositeOperation = "source-atop";
        let k = a.createLinearGradient(0, y - 46, 0, y);
        k.addColorStop(0, "rgba(150,167,192,0)"),
        k.addColorStop(1, "rgba(150,167,192,.8)"),
        a.fillStyle = k,
        a.fillRect(c - 256, y - 46, 512, 46),
        a.globalCompositeOperation = "destination-out";
        let g = a.createLinearGradient(0, y - 12, 0, y + 10);
        g.addColorStop(0, "rgba(0,0,0,0)"),
        g.addColorStop(1, "rgba(0,0,0,1)"),
        a.fillStyle = g,
        a.fillRect(c - 256, y - 12, 512, 62),
        a.globalCompositeOperation = "source-over",
        yield
    }
    t.tex = Pt(e, !1)
}
function ts(t, {shirt: o, lower: s, lungi: e=!1, skin: a=9263675, hair: n=1709330, cap: r=0}, h, u=!0) {
    if (e) {
        t.box(0, .47, 0, .38, .86, .26, s);
        for (let c of [-.09, .09])
            t.box(c, .03, -.02, .11, .06, .2, a)
    } else
        for (let c of [-.1, .1])
            t.box(c, .43, 0, .15, .86, .17, s);
    if (t.box(0, 1.15, 0, .42, .6, .24, o),
    t.sph(0, 1.6, 0, .12, .14, .12, a, {
        low: !0
    }),
    t.sph(0, 1.68, .01, .13, .07, .13, r || n, {
        low: !0
    }),
    u)
        for (let c of [-1, 1])
            h ? (t.box(c * .3, 1.72, 0, .1, .56, .1, o, {
                rz: c * -.3
            }),
            t.box(c * .38, 2.04, 0, .09, .13, .09, a)) : (t.box(c * .27, 1.12, 0, .1, .54, .1, o),
            t.box(c * .27, .8, 0, .09, .13, .09, a))
}
function Ms(t, o) {
    let s = new N;
    if (t === "selfie")
        ts(s, {
            shirt: 13840687,
            lower: 2902650
        }, o, o),
        o ? (s.box(.39, 2.62, 0, .03, 1.1, .03, 3159610),
        s.box(.39, 3.2, 0, .1, .17, .02, 1382170)) : (s.box(.3, 1.57, -.22, .1, .55, .1, 13840687, {
            rx: -.9
        }),
        s.box(.3, 1.74, -.43, .09, .12, .09, 9263675),
        s.box(.3, 2.22, -.69, .03, 1.1, .03, 3159610, {
            rx: -.5
        }),
        s.box(.3, 2.71, -.96, .1, .17, .02, 1382170, {
            rx: -.5
        }),
        s.box(-.3, 1.72, 0, .1, .56, .1, 13840687, {
            rz: .3
        }),
        s.box(-.38, 2.04, 0, .09, .13, .09, 9263675));
    else if (t === "tea") {
        ts(s, {
            shirt: 15790056,
            lower: 3108789,
            lungi: !0
        }, o, o),
        s.box(-.15, 1.3, 0, .12, .5, .27, 13111342),
        s.box(-.15, 1.3, 0, .125, .5, .1, 15790056);
        let e = (a, n) => {
            s.cyl(a, n, 0, .15, .26, 13225168, {
                seg: 10
            }),
            s.sph(a, n + .15, 0, .14, .06, .14, 11843772, {
                low: !0
            }),
            s.box(a, n + .02, -.2, .05, .05, .2, 13225168, {
                rx: .6
            }),
            s.box(a, n + .2, .1, .03, .12, .1, 3159610)
        }
        ;
        if (o)
            e(.42, 2.22);
        else {
            s.box(.27, 1.12, 0, .1, .54, .1, 15790056),
            s.box(.27, .8, 0, .09, .13, .09, 9263675),
            e(.27, .58),
            s.box(-.27, 1.2, -.16, .1, .48, .1, 15790056, {
                rx: -1.1
            }),
            s.box(-.27, 1.08, -.4, .26, .04, .18, 9071162);
            for (let a = 0; a < 4; a++)
                s.cyl(-.36 + a % 2 * .18, 1.14, -.45 + (a >> 1) * .1, .035, .07, 16184556, {
                    seg: 6
                })
        }
    } else if (t === "lost") {
        if (ts(s, {
            shirt: 15328208,
            lower: 15921126,
            cap: 16184558
        }, o, o),
        s.box(0, .78, 0, .44, .3, .26, 15328208),
        !o)
            for (let e of [-1, 1])
                s.box(e * .24, 1.12, -.2, .1, .5, .1, 15328208, {
                    rx: -.8
                }),
                s.box(e * .24, .98, -.4, .09, .12, .09, 9263675)
    } else {
        s.box(0, 1.05, 0, .72, .74, 1.8, 15855076),
        s.box(.365, 1.12, .2, .02, .4, .6, 8014378),
        s.box(-.365, 1, -.3, .02, .36, .5, 8014378),
        s.box(0, 1.43, .45, .5, .02, .5, 8014378);
        for (let[n,r] of [[-.22, -.66], [.22, -.66], [-.22, .66], [.22, .66]])
            s.box(n, .38, r, .15, .76, .16, 15855076),
            s.box(n, .04, r, .16, .08, .17, 2761760);
        s.box(0, 1.28, -1.08, .38, .42, .5, 15855076),
        s.box(0, 1.16, -1.36, .3, .24, .14, 14264474),
        s.box(0, 1.08, -.86, .42, .1, .1, 11735598);
        for (let n of [-1, 1])
            s.box(n * .16, 1.56, -1.02, .06, .2, .06, 15261896, {
                rz: n * -.6
            }),
            s.box(n * .25, 1.38, -.98, .14, .07, .1, 15855076);
        s.box(0, .98, .98, .05, .62, .05, 15855076, {
            rx: .25
        }),
        s.box(0, .66, 1.05, .09, .14, .09, 2761760)
    }
    return s.build()
}
function vs(t) {
    let o = new N
      , s = 10133670;
    o.box(0, .2, -1, .62, .05, 1.05, s),
    o.box(0, .62, -.5, .62, .84, .04, s),
    o.box(0, 1.02, -.42, .7, .05, .05, 3159610);
    for (let[e,a] of [[-.26, -1.4], [.26, -1.4], [-.26, -.6], [.26, -.6]])
        o.cyl(e, .1, a, .08, .06, bt, {
            axis: "x",
            seg: 8
        });
    if (t) {
        o.box(0, .45, -1, .56, .44, .9, 11735598),
        o.box(0, .84, -.95, .5, .34, .8, 1982346),
        o.box(0, 1.16, -.95, .52, .3, .6, 3963080);
        for (let e = 0; e < 3; e++)
            o.box(0, 1.16, -1.17 + e * .22, .53, .31, .05, 15921898)
    }
    return o.build()
}
var Ws = [1.5, -.35, .62, .74, 2.35]
  , Ns = [1.66, 2.6, .36, .44, 2.3];
function go(t, o, s, e=1, a=tt) {
    let n = (f, S, E, A, B, L, U, at={}) => t.box(o + e * f, S, s + e * E, A, B, L, U, {
        rx: e * (at.rx || 0),
        ry: at.ry || 0,
        rz: e * (at.rz || 0)
    })
      , r = (f, S, E, A, B, L, U) => t.sph(o + e * f, S, s + e * E, A, B, L, U)
      , [h,u,c,y,p] = Ws
      , [b,k,g,M,m] = Ns;
    r(0, h, u, c, y, p, a),
    r(0, b, k, g, M, m, a),
    r(0, 1.25, -.25, c + .018, .075, p - .06, qe),
    r(0, 1.37, -.25, c + .012, .035, p - .1, Ce),
    r(0, 1.48, 2.4, g + .02, .06, m - .2, qe),
    r(0, 1.93, -1.25, .6, .37, .76, Ve),
    r(0, 1.9, .05, .64, .25, .82, Ve),
    r(0, 1.95, 1, .5, .18, .3, Ve),
    t.cyl(o, 1.42, s + e * -2.95, .46, 1, a, {
        axis: "z",
        seg: 14,
        top: 1.28,
        rx: e < 0 ? v : 0
    }),
    r(0, 1.42, -3.6, .2, .2, .3, Ce);
    for (let f of [-1, 1])
        r(f * .2, 1.17, -3.42, .13, .07, .05, bt);
    r(0, 1.07, -3.42, .08, .05, .03, 16774864),
    n(0, 2.3, -.75, 4.4, .16, 1.6, a);
    for (let f of [-1, 1])
        n(f * 4, 2.34, -.7, 3.6, .12, 1.38, a, {
            rz: f * .03
        }),
        r(f * 5.85, 2.4, -.7, .26, .07, .69, a),
        n(f * 6.05, 2.4, -.7, .1, .08, .14, f < 0 ? 16722474 : 2817898),
        n(f * 3.2, 2.235, -.03, 4.2, .02, .06, 11844030),
        n(f * 1.74, 1.66, -.75, .06, 2.6, .1, Ke, {
            rz: -f * 1.104
        }),
        n(f * .8, .6, 0, .06, .96, .12, Ke, {
            rz: f * .985
        }),
        t.cyl(o + e * f * 1.2, .3, s, .3, .18, bt, {
            axis: "x",
            seg: 12
        }),
        r(f * 1.2, .38, .05, .17, .29, .56, a);
    n(0, .72, -2.6, .07, .72, .07, Ke),
    t.cyl(o, .24, s + e * -2.6, .24, .15, bt, {
        axis: "x",
        seg: 12
    }),
    r(0, .32, -2.6, .13, .24, .42, a),
    n(0, 1.95, 4.45, 3.7, .08, .9, a),
    n(0, 1.95, 4.92, 3.5, .06, .1, 11844030),
    n(0, 2.66, 4.32, .09, 1.35, 1.05, a, {
        rx: .38
    }),
    n(0, 2.72, 4.78, .1, 1.25, .44, qe, {
        rx: .38
    }),
    n(0, 2.95, 4.62, .11, .26, .95, Ce, {
        rx: .38
    }),
    n(0, 2.14, 3.45, .08, .26, 1.4, a, {
        rx: .2
    }),
    n(0, 2.42, .55, .03, .3, .03, bt)
}
function ko(t, o, [s,e,a,n]) {
    let r = new x.PlaneGeometry(t,o)
      , h = r.attributes.uv;
    for (let u = 0; u < h.count; u++)
        h.setXY(u, s + h.getX(u) * (a - s), e + h.getY(u) * (n - e));
    return r
}
function Mo() {
    let t = new N
      , o = new N;
    t.box(0, .48, .2, 1.12, .3, 1.8, 2500909),
    t.box(0, .78, .55, 1.06, .26, .62, 1402304),
    t.box(0, .82, -.98, .74, .74, .22, 3159098),
    t.box(0, 1.18, -.92, .62, .05, .05, 10133670),
    t.box(0, .62, -1.12, .2, .22, .08, 16773576),
    t.cyl(0, .27, -1.05, .27, .12, 1382170, {
        axis: "x",
        seg: 8
    });
    for (let e of [-.6, .6])
        t.cyl(e, .27, .75, .27, .12, 1382170, {
            axis: "x",
            seg: 8
        });
    t.box(0, .82, -.45, .32, .26, .5, js[1]),
    t.box(0, 1.24, -.55, .38, .52, .24, Ks[Math.random() * 3 | 0]),
    t.sph(0, 1.64, -.55, .12, .14, .12, Vs[0], {
        low: !0
    });
    for (let e of [-.56, .56])
        t.box(e, 1.05, -.05, .05, 1.1, .05, 14214366);
    for (let e of [.36, 1.1])
        t.box(0, e, 1.045, 1.1, .05, .03, 16763679);
    for (let e of [-.53, .53])
        t.box(e, .73, 1.045, .05, .78, .03, 16763679);
    for (let e = 0; e < 7; e++)
        t.box(-.42 + e * .14, .73, 1.06, .07, .07, .02, [16727972, 3073791, 16769357, 5959830][e % 4]);
    return t.box(0, .55, 1.06, .5, .12, .02, 15921126),
    o.cyl(0, 1.12, .45, .64, 1.16, tt, {
        axis: "x",
        open: !0,
        theta: v * .76,
        seg: 12
    }),
    o.box(0, .73, 1.02, 1.05, .74, .04, tt),
    [t.build(), o.build()]
}
function Ss(t) {
    let o = new Map;
    for (let e of t)
        e.grp.updateMatrixWorld(!0),
        e.grp.traverse(a => {
            if (!a.isMesh || a === e.led || a.material.isShaderMaterial || a.material.onBeforeCompile !== x.Material.prototype.onBeforeCompile)
                return;
            for (let r = a; r; r = r.parent)
                if (!r.visible)
                    return;
            let n = (a.geometry.index ? a.geometry.toNonIndexed() : a.geometry.clone()).applyMatrix4(a.matrixWorld);
            o.has(a.material) || o.set(a.material, []),
            o.get(a.material).push(n)
        }
        );
    let s = [];
    for (let[e,a] of o) {
        let n = a.reduce( (b, k) => b + k.attributes.position.count, 0)
          , r = new Float32Array(n * 3)
          , h = new Float32Array(n * 3)
          , u = new Float32Array(n * 3).fill(1)
          , c = new Float32Array(n * 2)
          , y = 0;
        for (let b of a) {
            let k = b.attributes
              , g = k.position.count;
            r.set(k.position.array, y * 3),
            k.normal && h.set(k.normal.array, y * 3),
            k.uv && c.set(k.uv.array, y * 2),
            k.color && k.color.itemSize === 3 && u.set(k.color.array, y * 3),
            y += g
        }
        let p = new x.BufferGeometry;
        p.setAttribute("position", new x.BufferAttribute(r,3)),
        p.setAttribute("normal", new x.BufferAttribute(h,3)),
        p.setAttribute("color", new x.BufferAttribute(u,3)),
        p.setAttribute("uv", new x.BufferAttribute(c,2)),
        s.push(new x.Mesh(p,e))
    }
    return s
}
function vo(t) {
    let o = []
      , s = (e, a) => {
        if (!(!e || typeof e != "object")) {
            if (e.isObject3D)
                o.push(e);
            else if (a > 0)
                for (let n of Array.isArray(e) ? e : Object.values(e))
                    s(n, a - 1)
        }
    }
    ;
    for (let e of Object.values(t))
        s(e, 3);
    return o
}
var xt = {
    offered: !1,
    on: !1,
    built: !1,
    pilot: null,
    boardOpen: !1,
    state: "",
    t: 0,
    grp: null,
    hidden: [],
    was: null,
    ox: 0,
    oz: 0,
    folk: [],
    track: {
        laneA: Ht,
        xStart: st,
        cx: nt,
        cs: ot,
        start: ie,
        finish: _
    },
    init() {
        w("#rbClose").addEventListener("click", () => this.board(!1)),
        w("#rbRunway").addEventListener("click", () => {
            this.board(!1, !0),
            this.enter()
        }
        ),
        w("#rbMama").addEventListener("click", () => {
            if (Y.loadMama) {
                try {
                    localStorage.setItem("baperRasta.mamaSeen", "1")
                } catch {}
                this.go(Y.loadMama, w("#rbMama"), "mama")
            }
        }
        ),
        w("#rbMarket").addEventListener("click", () => {
            if (Y.loadMarket) {
                try {
                    localStorage.setItem("baperRasta.marketSeen", "1")
                } catch {}
                this.go(Y.loadMarket, w("#rbMarket"), "market");
                return
            }
            let t = w("#rbMarket");
            t.classList.remove("nudge"),
            t.offsetWidth,
            t.classList.add("nudge"),
            w("#rbNote").textContent = "এখনো মুক্তি পায়নি। শিগগির আসছে!",
            Xt.event("race_board", {
                action: "soon",
                race: "market"
            })
        }
        ),
        w("#rbWeek").addEventListener("click", () => this.boardList(!0)),
        w("#rbBoardClose").addEventListener("click", () => this.boardList(!1)),
        w("#rbBoard").addEventListener("click", t => {
            t.target.id === "rbBoard" && this.boardList(!1)
        }
        ),
        addEventListener("keydown", t => {
            this.boardOpen && (t.code === "Escape" ? (t.preventDefault(),
            t.stopImmediatePropagation(),
            w("#rbBoard").hidden ? this.board(!1) : this.boardList(!1)) : (t.code === "Enter" || t.code === "Space") && !(t.target.closest && t.target.closest("#races button")) && (t.preventDefault(),
            t.stopImmediatePropagation()))
        }
        , !0),
        w("#rAgain").addEventListener("click", () => this.start()),
        w("#rHome").addEventListener("click", () => this.exit()),
        w("#rQuit").addEventListener("click", () => this.exit()),
        addEventListener("keydown", t => {
            this.on && (t.code === "Escape" ? (t.preventDefault(),
            this.exit()) : (t.code === "Enter" || t.code === "KeyR") && this.state === "end" && !t.repeat ? (t.preventDefault(),
            this.start()) : /^(Space|Arrow)/.test(t.code) && t.preventDefault())
        }
        )
    },
    build() {
        let t = this.building || (this.building = this.steps());
        for (; !t.next().done; )
            ;
    },
    *steps() {
        let t = this.grp = new x.Group
          , o = De.casts;
        t.visible = !1;
        let s = (i, d, T=!1, C=!1) => {
            let j = new x.Mesh(i,d);
            return j.castShadow = T && o,
            j.receiveShadow = C && o,
            t.add(j),
            j
        }
          , e = (_ + Mt - Nt) / 2
          , a = _ + Mt + Nt
          , n = new N;
        P(n, 0, e, J * 2, a, 16777215, 0, {
            uv: i => [i.x / 8, i.z / 8]
        }),
        s(n.build(), new x.MeshLambertMaterial({
            map: Fe.asphalt,
            color: 10725033
        }), !1, !0);
        let r = new N;
        for (let i of [-1, 1])
            P(r, i * (J + 2.5), e, 5, a, ho, -.01);
        P(r, (I - 25) / 2, 132.5, -I - 25, 305, le, -.02),
        P(r, 62, 118, 44, 110, le, -.02),
        P(r, 33, -12, 16, 116, le, -.02),
        P(r, (Bt - J) / 2, (z[0] + z[1]) / 2, -J - Bt, z[1] - z[0], le, -.005),
        r.box(-23, -.012, -(z[1] + 3), 17, .01, 8.5, le, {
            ry: v / 4
        });
        let h = new N;
        for (let i of [-1, 1])
            P(h, i * (J - 1), e, .9, a, re, .02);
        for (let i = -Nt + 46; i < _ + Mt - 30; i += 50)
            Math.abs(i - _) > 26 && P(h, 0, i + 15, .9, 30, re, .02);
        for (let i = 0; i < 6; i++)
            for (let d of [-1, 1])
                P(h, d * (2.6 + i * 3), -Nt + 24, 1.8, 30, re, .02);
        P(h, st + .35, (z[0] + z[1]) / 2, .7, z[1] - z[0] - 1.5, re, .02);
        let u = 15909376;
        P(h, (Bt + 1 + nt) / 2, Jt, nt - Bt - 1, .3, u, .025);
        for (let i = 0; i < 14; i++) {
            let d = (i + .5) * v / 28;
            h.box(nt + mt * Math.sin(d), .025, -(ot - mt * Math.cos(d)), .3, .01, ze / 14 + .08, u, {
                ry: -v / 2 + d
            })
        }
        P(h, Zt, ot + 15, .3, 30, u, .025);
        for (let[i,d] of [[-27.8, 0], [-27.2, 0], [-26.4, 1], [-25.8, 1]])
            for (let T = z[0] + .5; T < z[1] - .5; T += d ? 2 : 99)
                P(h, i, d ? T + .5 : (z[0] + z[1]) / 2, .25, d ? 1 : z[1] - z[0] - 1, u, .025);
        for (let[i,d] of [[70, 3], [130, 2], [250, 1]])
            for (let T of [-1, 1])
                for (let C = 0; C < d; C++)
                    P(h, T * (7.5 + C * 3.4), i, 1.8, 22, re, .02);
        for (let i = 0; i < 3; i++)
            for (let d = 0; d < 20; d++)
                P(h, -J + 1 + d * 2, _ + i * 2, 2, 2, (d + i) % 2 ? bt : tt, .02);
        for (let i = 0; i < 14; i++)
            P(h, i * 7.3 % 9 - 4.5 + (i % 2 ? 4.2 : -4.2), 60 + i * 37 % 150, .55, 26 + i % 4 * 9, 4869455, .015);
        for (let i of $e)
            P(h, (I + 24.5 - 25) / 2, i, -25 - I - 24.5, .35, 15909376, .02),
            P(h, I + 27, i, .35, 6, 15909376, .02);
        s(h.build(), $.marks, !1, !0),
        yield;
        let c = [];
        for (let i = -Nt + 10; i <= _ + Mt - 12; i += 30)
            for (let d of [-1, 1])
                d < 0 && i > z[0] - 2 && i < z[1] + 14 || c.push([d * (J + .7), i]);
        this.lampAt = c,
        this.lampRun = c.length;
        for (let i = Bt + 6; i < -J - 4; i += 8)
            for (let d of [z[0] - .5, z[1] + .5])
                d > z[1] && i > -32 || c.push([i, d]);
        let y = new x.MeshBasicMaterial({
            color: 16777215
        })
          , p = new x.MeshBasicMaterial({
            map: Fe.glow,
            color: 16773568,
            transparent: !0,
            opacity: .5,
            depthWrite: !1,
            blending: x.AdditiveBlending
        });
        this.lamps = new x.InstancedMesh(new x.BoxGeometry(.3,.48,.3),y,c.length),
        this.halos = new x.InstancedMesh(new x.PlaneGeometry(4.4,4.4).rotateX(-v / 2),p,c.length);
        let b = new x.Matrix4;
        c.forEach( ([i,d], T) => {
            this.lamps.setMatrixAt(T, b.makeTranslation(i, .24, -d)),
            this.halos.setMatrixAt(T, b.makeTranslation(i, .04, -d))
        }
        ),
        this.lampTint(),
        t.add(this.lamps, this.halos);
        let k = new N
          , g = new N;
        for (let i = -4; i <= 4; i++)
            k.box(i * 4.4, .22, Nt - 4, .5, .44, .3, tt),
            g.box(i * 4.4, .22, -(_ + Mt - 6), .5, .44, .3, tt);
        s(k.build(), $.green),
        s(g.build(), $.red),
        yield;
        let M = r;
        r.box(I - 22, 7.5, -100, 44, 15, 250, 15131092),
        r.box(I + .2, 1, -100, .4, 2, 250, 13617595);
        for (let i = 0; i < 6; i++)
            r.box(I - 20, 17.6, -(-3.5 + i * 45), 48, 1.2, 43, 15987953, {
                rz: i % 2 ? .07 : -.07
            });
        for (let i = 0; i < 12; i++)
            r.box(I + 1.5, 16.2, -(-18 + i * 22), .4, 2.4, .4, 14277854);
        for (let i = 0; i < 27; i++)
            M.box(I + .05, 5, -(-20 + i * 9.2), .25, 7.6, 8.6, 6131637);
        r.box(I + .25, 10.6, -us, .3, 8.4, 106, 12170148);
        for (let i of $e) {
            r.box(I + 11.5, 5, -i, 23, 3.1, 3, 14014682),
            r.box(I + 11.5, 6.6, -i, 23, .2, 3.2, 12172736),
            r.box(I + 20, 1.7, -i, .7, 3.4, .7, 8028294),
            r.box(I + 23.2, 5, -i, 3.2, 3.6, 3.8, 13225424);
            for (let d of [-1, 1])
                M.box(I + 11.5, 5.2, -i + d * 1.52, 21, .5, .05, 6131637)
        }
        r.cyl(-118, 22, -238, 3.1, 44, 15526628, {
            seg: 14
        }),
        r.cyl(-118, 46.6, -238, 6.2, 5, 2371642, {
            seg: 16,
            top: 1.12
        }),
        r.cyl(-118, 49.6, -238, 7.2, 1, 15921902, {
            seg: 16
        }),
        r.box(-118, 53, -238, .3, 6, .3, 13840687),
        r.box(-118, 55, -238, .32, 1, .32, tt);
        for (let i of [-24, 128, 176, 224])
            r.box(-62, 13, -i, .5, 26, .5, 9080982),
            r.box(-62, 26.2, -i, 3.2, 1.2, .5, 6252140),
            M.box(-61.7, 26.2, -i, 2.8, .9, .1, 16774358);
        r.box(-58, 1.7, -54, 12, 2.6, 2.8, 2781109),
        r.box(-58, 2.2, -54, 11.6, .8, 2.85, 1910576),
        r.box(-58, 3.05, -54, 12, .1, 2.8, tt),
        r.box(-54, 1.4, -102, 2.4, 2, 2.4, 15921902),
        r.cyl(-54, 1.7, -106.4, 1.1, 6, 14277854, {
            axis: "z",
            seg: 12
        }),
        r.box(-54, .5, -105, 2.4, .5, 9, 3159610);
        for (let[i,d] of [[-50, 140], [-66, 30]])
            r.box(i, .7, -d, 2.6, .9, 1.6, 15910144),
            r.box(i - .6, 1.5, -d, 1.1, .7, 1.4, 15910144);
        for (let[i,d,T,C] of [[96, 110, 62, 54], [104, 320, 70, 60]])
            r.box(i, 8, -d, T, 16, C, 12896716),
            r.box(i, 16.8, -d, T + 2, 1.6, C + 2, 9871525),
            r.box(i - T / 2 - .1, 6, -d, .3, 11, C * .7, 5858155);
        for (let i = -8; i <= 8; i++)
            r.box(i * 4, 1, -(_ + Mt), 4, 2, .3, i % 2 ? 13840687 : tt);
        r.box(-27, 3.4, -44, .18, 6.8, .18, 10133670),
        r.box(-25.7, 6.3, -44, 2.6, .7, .7, 15764004, {
            rz: -.12
        });
        for (let i of [-1, 1]) {
            let d = ve + i * zs
              , T = Te + Se / 2 + .3;
            r.cyl(ne, T / 2, -d, .09, T, 13215072, {
                seg: 8
            });
            for (let C = .9; C < T - .1; C += .95)
                r.cyl(ne, C, -d, .105, .07, 9400376, {
                    seg: 8
                });
            for (let C of [Te + Se / 2 - .08, Te - Se / 2 + .05])
                r.box(ne, C, -(d - i * .3), .03, .03, .62, 15129803)
        }
        r.box(-21.6, 3.6, -dt, .26, 7.2, .26, 7168599),
        r.box(-21.6, 7, -dt, 1.5, .14, .14, 7168599),
        r.box(-20.9, 4.2, -dt, .5, .7, .3, 3159610);
        for (let i = 0; i < 3; i++)
            r.box(-17.3, 3.75 - i * .12, -dt + (i - 1) * .35, 10.7, .05, .05, 1118481, {
                rz: -.63
            });
        yield;
        let m = 7
          , f = () => (m = m * 16807 % 2147483647) / 2147483647
          , S = [0, 1, 2, 3, 4].map( () => new N)
          , E = [16777215, 15920354, 16777215, 15265522, 16051424]
          , A = (i, d, T, C, j, it) => {
            let Z = j * 3 + .4;
            if (S[it].box(i, Z / 2, -d, T, Z, C, E[it], {
                uv: qs(Math.floor(f() * 4) * .25),
                skipTop: !0,
                skipBottom: !0
            }),
            r.box(i, Z + .15, -d, T + .3, .3, C + .3, 12170410),
            f() < .8) {
                let $s = 1 + Math.floor(f() * 3);
                for (let Be = 0; Be < $s; Be++)
                    B(i - T / 3 + Be * 2.2, Z + .3, -d + C / 4)
            }
            f() < .6 && r.box(i + T / 4, Z + 1.4, -d - C / 4, 3.2, 2.8, 3.6, 13814717),
            f() < .18 && (r.box(i, Z + 4.5, -d, T * .7, 3.2, .3, [16763679, 13840687, 1990580][Math.floor(f() * 3)]),
            r.box(i, Z + 2.2, -d + .4, .3, 4.4, .3, 5593952))
        }
          , B = (i, d, T) => r.cyl(i, d + .7, T, .8, 1.4, 1842463, {
            seg: 6
        });
        for (let i = 0; i < 34; i++)
            A(215 + f() * 150, -60 + i * 22 + f() * 10, 14 + f() * 10, 14 + f() * 10, 5 + Math.floor(f() * 12), [0, 1, 3, 4][i % 4]);
        for (let i = 0; i < 22; i++)
            A(-190 + i * 20 + f() * 8, _ + Mt + 150 + f() * 120, 14 + f() * 10, 14 + f() * 10, 6 + Math.floor(f() * 14), [3, 0, 4, 1][i % 4]);
        for (let i = 0; i < 18; i++)
            A(-225 - f() * 110, -30 + i * 26 + f() * 10, 14 + f() * 10, 14 + f() * 10, 4 + Math.floor(f() * 9), [1, 0, 2, 4][i % 4]);
        S.forEach( (i, d) => {
            i.v && (s(i.build(), $.facades[d], !0, !0).userData.part = "city")
        }
        );
        let L = s(new x.PlaneGeometry(900,1100).rotateX(-v / 2), new x.MeshLambertMaterial({
            map: wo()
        }), !1, !0);
        L.userData.part = "grass",
        L.position.set(0, -.06, -(_ / 2)),
        L.material.map.repeat.set(900 / 22, 1100 / 22),
        s(r.build(), $.solid, !0, !0).userData.part = "scenery",
        yield;
        let U = new N;
        for (let i = 0; i < 18; i++) {
            let d = i * 2.399 + 1
              , T = 390 + f() * 210
              , C = Math.cos(d) * T
              , j = _ / 2 + Math.sin(d) * T
              , it = 140 + f() * 120
              , Z = i % 4;
            U.quad(C, 62 + f() * 60 + it * .22, -j, it, it / 2, Math.atan2(-C, j - _ / 2), [Z % 2 * .5, Z < 2 ? .5 : 0, Z % 2 * .5 + .5, Z < 2 ? 1 : .5])
        }
        let at = {};
        yield*yo(at);
        let F = s(U.build(), new x.MeshBasicMaterial({
            map: at.tex,
            color: D.cloud,
            transparent: !0,
            depthWrite: !1,
            fog: !1
        }));
        F.renderOrder = -.5,
        F.userData.part = "clouds",
        yield,
        this.banner = s(xo(Es, Se), new x.MeshBasicMaterial({
            map: po(),
            vertexColors: !0,
            toneMapped: !1
        })),
        this.banner.position.set(ne, Te, -ve),
        this.banner.rotation.order = "YXZ",
        this.banner.rotation.y = v / 2,
        yield;
        let St = new x.MeshBasicMaterial({
            map: bo(),
            color: 14276300,
            transparent: !0,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -3,
            polygonOffsetUnits: -6
        })
          , wt = (i, d, T, C, j) => {
            let it = s(ko(i, d, T), St);
            return it.rotation.x = -v / 2,
            it.position.set(C, .03, -j),
            it
        }
        ;
        wt(30, 13, [0, .5, 1, 1], 0, _ - 22),
        wt(11, 11, [0, 0, .5, .5], 0, 34),
        wt(3, 3.6, [.62, 0, .88, .5], Me, dt),
        this.pad = s(new x.PlaneGeometry(6.4,10).rotateX(-v / 2), new x.MeshBasicMaterial({
            map: Fe.glow,
            color: 3532543,
            transparent: !0,
            opacity: .8,
            depthWrite: !1,
            blending: x.AdditiveBlending
        })),
        this.pad.position.set(Me, .05, -dt);
        let yt = It(8, 256)
          , Dt = yt.getContext("2d")
          , Tt = Dt.createLinearGradient(0, 0, 0, 256);
        Tt.addColorStop(0, "rgba(60,230,255,0)"),
        Tt.addColorStop(.7, "rgba(60,230,255,.35)"),
        Tt.addColorStop(1, "rgba(140,240,255,.9)"),
        Dt.fillStyle = Tt,
        Dt.fillRect(0, 0, 8, 256),
        this.column = s(new x.CylinderGeometry(1.5,1.5,15,16,1,!0).translate(0, 7.5, 0), new x.MeshBasicMaterial({
            map: Pt(yt, !1),
            transparent: !0,
            opacity: .5,
            depthWrite: !1,
            side: x.DoubleSide,
            blending: x.AdditiveBlending
        })),
        this.column.position.set(Me, 0, -dt),
        yield;
        let ce = new N;
        go(ce, 0, 0);
        let At = this.plane = new x.Group;
        At.rotation.order = "YXZ";
        let ss = new x.Mesh(ce.build(),$.solid);
        ss.castShadow = o,
        At.add(ss);
        let fe = this.prop = new x.Group;
        fe.position.set(0, 1.42, -3.62),
        At.add(fe);
        let Ee = new N;
        for (let i of [-1, 1])
            Ee.box(0, i * .48, 0, .13, .92, .035, bt, {
                ry: i * .32
            }),
            Ee.box(0, i * .9, 0, .13, .1, .04, Ce, {
                ry: i * .32
            });
        fe.add(new x.Mesh(Ee.build(),$.solid)),
        this.blur = new x.Mesh(new x.CircleGeometry(.98,24),new x.MeshBasicMaterial({
            color: 14212578,
            transparent: !0,
            opacity: 0,
            depthWrite: !1,
            side: x.DoubleSide
        })),
        fe.add(this.blur);
        let de = new N;
        for (let i of [-1, 1])
            de.add(ks(i, Ws, -1.55, .75, 1.42, 1.66, [0, .5, 1, 1]), Re(0, 0, 0, 1, 1, 1), tt),
            de.add(ks(i, Ns, 2.1, 3.5, 1.5, 1.78, [.28, .05, 1, .45]), Re(0, 0, 0, 1, 1, 1), tt),
            de.add(Ts.plane, Re(i * .06, 2.62, 4.36, .74, .74, 1, 0, i * v / 2, 0), tt, {
                uv: (d, T, C, j) => [(i > 0 ? 1 - C : C) * .25, j * .5]
            });
        At.add(new x.Mesh(de.build(),new x.MeshBasicMaterial({
            map: mo(),
            color: 13684936,
            transparent: !0,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -1,
            polygonOffsetUnits: -2
        }))),
        this.beacon = new x.Mesh(new N().box(0, 3.38, 4.6, .14, .12, .14, tt).build(),$.red),
        At.add(this.beacon),
        At.scale.setScalar(et),
        t.add(At),
        yield;
        let ft = new N;
        ft.box(0, .55, 0, 2.4, .6, 1.3, 15910144),
        ft.box(-.55, 1.05, 0, 1.2, .5, 1.2, 15910144),
        ft.box(-.55, 1.75, 0, 1.3, .08, 1.3, 3159610);
        for (let i of [-.6, .6]) {
            ft.box(-1.1, 1.4, i, .07, .7, .07, 3159610),
            ft.box(0, 1.4, i, .07, .7, .07, 3159610);
            for (let d of [-.75, .75])
                ft.cyl(d, .28, i, .28, .18, bt, {
                    axis: "z",
                    seg: 10
                })
        }
        ft.box(-.5, 1.25, 0, .4, .5, .36, 13033514),
        ft.sph(-.5, 1.62, 0, .12, .13, .12, 9263675),
        ft.box(1.2, .9, 0, .08, .16, .9, 16747008);
        let Qt = new N;
        Qt.box(0, .46, 0, 2.5, .12, 1.4, 8226187);
        for (let i of [-.6, .6])
            for (let d of [-.85, .85])
                Qt.cyl(d, .2, i, .2, .14, bt, {
                    axis: "z",
                    seg: 8
                });
        for (let i of [-1.2, 1.2])
            for (let d of [-.66, .66])
                Qt.box(i, 1, d, .06, 1, .06, 5857640);
        for (let[i,d,T,C,j,it,Z] of [[-.7, .72, -.25, .9, .4, .6, 11735598], [.35, .72, .2, 1, .4, .7, 1990580], [-.6, .72, .42, .8, .4, .45, 3116878], [.2, 1.1, -.1, .9, .36, .6, 7027598], [-.55, 1.1, .1, .7, .36, .5, 14263361], [0, 1.44, 0, .8, .3, .5, 2236962]])
            Qt.box(i, d, T, C, j, it, Z);
        let Bs = ft.build()
          , Os = Qt.build();
        this.train = [0, 1, 2, 3].map(i => {
            let d = s(i ? Os : Bs, $.solid, !0);
            return d.visible = !1,
            {
                m: d,
                off: i * 3.25,
                hit: !1
            }
        }
        );
        let We = i => new N().box(0, 0, 0, .8, .32, .55, i).box(0, .2, 0, .3, .08, .06, 2236962).build();
        this.loot = [We(11735598), We(1990580), We(14263361), new N().box(0, 0, 0, .95, .03, .7, 3108789).box(0, .02, .2, .95, .02, .08, 15262938).box(0, .02, -.2, .95, .02, .08, 15262938).build(), new N().cyl(0, 0, 0, .2, .26, 15921898, {
            seg: 10
        }).cyl(0, -.16, 0, .21, .08, 11735598, {
            seg: 10
        }).sph(0, .15, 0, .2, .08, .2, 15263968).build(), new N().sph(0, 0, 0, .1, .12, .1, 15902976, {
            low: !0
        }).build()];
        let pt = new N;
        for (let i of [-.1, .1])
            pt.box(i, .42, 0, .14, .84, .16, 2372170);
        pt.box(0, 1.15, 0, .42, .62, .24, 13033514),
        pt.box(0, 1.05, 0, .43, .06, .25, 14278112),
        pt.box(0, 1.3, 0, .43, .06, .25, 14278112),
        pt.sph(0, 1.62, 0, .12, .14, .12, 9263675),
        pt.sph(0, 1.7, 0, .13, .08, .13, 1709330);
        for (let i of [-.14, .14])
            pt.box(i, 1.62, 0, .06, .12, .12, 13840687);
        let os = new N().box(0, -.28, 0, .1, .56, .1, 13033514).box(0, -.6, 0, .09, .12, .09, 9263675).box(0, -.92, 0, .07, .56, .07, 16738816).build()
          , te = this.marshal = new x.Group;
        te.add(new x.Mesh(pt.build(),$.solid)),
        this.arms = [-1, 1].map(i => {
            let d = new x.Mesh(os,$.solid);
            return d.position.set(i * .26, 1.42, 0),
            te.add(d),
            d
        }
        ),
        te.rotation.order = "YXZ",
        te.traverse(i => {
            i.castShadow = o
        }
        ),
        t.add(te),
        yield;
        let as = s(new x.PlaneGeometry(102,8), new x.MeshBasicMaterial({
            map: uo(),
            toneMapped: !1
        }));
        as.position.set(I + .45, 10.6, -us),
        as.rotation.y = v / 2,
        yield;
        let is = []
          , pe = st - qt - ae - 3;
        for (let i = 0; i < 2; i++)
            for (let d = 0; d < 4; d++) {
                let T = fs((i * 4 + d) % 3 === 2 ? "rickshaw" : "auto");
                T.grp.position.set(pe - 13.8 - i * 4.6, 0, -(z[0] + 2.5 + d * 5.4 + (i ? 2.7 : 0))),
                T.grp.rotation.y = -v / 2 + ((d + i) % 3 - 1) * .05,
                is.push(T)
            }
        yield;
        for (let i of Ss(is))
            i.castShadow = o,
            i.userData.part = "queue",
            t.add(i);
        yield;
        let q = [];
        for (let i = 0; i < 3; i++)
            for (let d = 0; d < 4; d++)
                q.push([pe - i * 4.6, z[0] + 3.5 + d * 5.4 + (i % 2 ? 2.7 : 0), -v / 2 + (q.length % 5 - 2) * .04]);
        let Ls = q.length
          , ns = (i, d) => Math.hypot(i + 62, d + 24) < 4;
        for (let i = pe + 4; i < -30; i += 5.5)
            ns(i, z[0] - 5.5) || q.push([i, z[0] - 5.5, (q.length % 3 - 1) * .08]);
        for (let i = pe + 2; i < -44; i += 5.5)
            ns(i, z[1] + 5.5) || q.push([i, z[1] + 5.5, v + (q.length % 3 - 1) * .08]);
        for (let i = 0; i < 12; i++)
            q.push([29.5 + i % 2 * 3.4, -44 + Math.floor(i / 2) * 6.8 + i % 2 * 2.2, (i % 3 - 1) * .06]);
        for (let i of $e)
            for (let d = 0; d < 3; d++)
                q.push([I + 27 + d * 4.2, i + (d - 1) * 3.1, v / 2 + (d - 1) * .2]);
        for (let i = 0; i < 6; i++)
            q.push([52 + i % 2 * 18, 84 + Math.floor(i / 2) * 18, (i % 2 ? -1 : 1) * v / 2]);
        let[_s,Hs] = Mo()
          , Gt = new x.InstancedMesh(_s,$.solidI,q.length)
          , Ft = new x.InstancedMesh(Hs,$.solidI,q.length)
          , Ne = new x.Matrix4
          , Is = new x.Quaternion
          , Ps = new x.Euler
          , Ds = new x.Vector3(1,1,1)
          , Gs = new x.Color(1,1,1)
          , Fs = new x.Color;
        q.forEach( ([i,d,T], C) => {
            Ne.compose(new x.Vector3(i,0,-d), Is.setFromEuler(Ps.set(0, T, 0)), Ds),
            Gt.setMatrixAt(C, Ne),
            Ft.setMatrixAt(C, Ne),
            Gt.setColorAt(C, Gs),
            Ft.setColorAt(C, Fs.setHex(cs[C * 5 % cs.length]))
        }
        ),
        Gt.castShadow = Ft.castShadow = o,
        Gt.userData.part = Ft.userData.part = "teslas",
        t.add(Gt, Ft),
        this.lots = q,
        this.lightMeshes = [Gt, Ft],
        this.crowdRows = Ls,
        yield;
        let ue = [[-24.5, 62], [24.5, 118], [-24.5, 170], [24.5, 244], [-24.5, 300], [24.5, 362], [-24.5, 452], [24.5, 492], [-52, 36], [-52, 84], [-52, 132], [26.5, 2], [26.5, -24]];
        this.crewAt = ue.map( ([i,d]) => ({
            x: i,
            s: d,
            yaw: i < 0 ? -v / 2 : v / 2
        })),
        this.crewBody = new x.InstancedMesh(pt.build(),$.solidI,ue.length),
        this.crewArms = new x.InstancedMesh(os,$.solidI,ue.length * 2);
        for (let i = 0; i < ue.length; i++)
            this.crewBody.setColorAt(i, new x.Color(1,1,1)),
            this.crewArms.setColorAt(2 * i, new x.Color(1,1,1)),
            this.crewArms.setColorAt(2 * i + 1, new x.Color(1,1,1));
        this.crewBody.userData.part = this.crewArms.userData.part = "crew",
        this.crewBody.castShadow = this.crewArms.castShadow = o,
        this.crewBody.frustumCulled = this.crewArms.frustumCulled = !1,
        t.add(this.crewBody, this.crewArms),
        yield,
        this.folkMesh = {};
        for (let i of Object.keys(Je)) {
            let d = Ms(i, !1)
              , T = s(d, $.solid, !0);
            T.visible = !1,
            T.rotation.order = "YXZ",
            T.userData.part = "folk",
            this.folkMesh[i] = {
                m: T,
                calm: d,
                up: i === "cow" ? d : Ms(i, !0)
            }
        }
        this.trolley = {
            m: s(vs(!0), $.solid, !0),
            full: null,
            empty: vs(!1)
        },
        this.trolley.full = this.trolley.m.geometry,
        this.trolley.m.visible = !1,
        this.folkLoot = {
            phone: new N().box(0, 0, 0, .1, .17, .02, 1382170).box(0, 0, -.012, .085, .15, .005, 6272232).build(),
            stick: new N().box(0, 0, 0, .03, 1.1, .03, 3159610).build(),
            kettle: new N().cyl(0, 0, 0, .15, .26, 13225168, {
                seg: 10
            }).box(0, .02, -.2, .05, .05, .2, 13225168, {
                rx: .6
            }).box(0, .2, .1, .03, .12, .1, 3159610).build(),
            cup: new N().cyl(0, 0, 0, .035, .07, 16184556, {
                seg: 6
            }).build(),
            bag: new N().box(0, 0, 0, .52, .3, .6, 3963080).box(0, 0, 0, .53, .31, .05, 15921898).build()
        },
        ut.add(t),
        this.built = !0
    },
    lampTint() {
        let t = new x.Color(1,1,1)
          , o = new x.Color(.25,.45,1);
        for (let s = 0; s < this.lampAt.length; s++) {
            let e = s < this.lampRun ? t : o;
            this.lamps.setColorAt(s, e),
            this.halos.setColorAt(s, e)
        }
        this.lamps.instanceColor.needsUpdate = !0,
        this.halos.instanceColor.needsUpdate = !0
    },
    weather() {
        hs("morning");
        let t = we.stage
          , o = t.SKY.material.uniforms;
        o.top.value.setHex(D.top),
        o.hor.value.setHex(D.hor),
        o.sunCol.value.setHex(D.sunCol),
        o.sunDir.value.set(D.sunOff[0], D.sunOff[1], D.sunOff[2]).normalize(),
        this.sunOff = D.sunOff,
        o.sky.value.set(0, 0, 0, 0),
        ut.fog.color.setHex(D.hor),
        ut.background.setHex(D.hor),
        ut.fog.near = D.fog[0],
        ut.fog.far = D.fog[1],
        t.SUN.color.setHex(D.sun[0]),
        t.SUN.intensity = D.sun[1],
        t.HEMI.color.setHex(D.hemi[0]),
        t.HEMI.groundColor.setHex(D.hemi[1]),
        t.HEMI.intensity = D.hemi[2],
        t.RENDERER.toneMappingExposure = D.exposure,
        t.GROUND.material.color.setHex(co)
    },
    buildIdle() {
        if (this.built || this.idling)
            return;
        this.idling = !0;
        let t = window.requestIdleCallback || (s => setTimeout(s, 30))
          , o = () => {
            if (this.built || this.on || ht.state !== "menu") {
                this.idling = !1;
                return
            }
            this.building || (this.building = this.steps()),
            this.building.next().done ? (this.compileHidden(),
            this.idling = !1) : t(o)
        }
        ;
        t(o)
    },
    board(t, o=!1) {
        let s = w("#races");
        if (t) {
            if (ht.state !== "menu" || this.on || this.boardOpen)
                return;
            this.boardOpen = !0,
            s.hidden = !1,
            w("#menu").hidden = !0,
            this.buildIdle();
            let e = w("#rbRunwayImg");
            !e.getAttribute("src") && Ut.runway && (e.src = Ut.runway);
            let a = w("#rbMarketImg");
            !a.getAttribute("src") && Ut.market && (a.src = Ut.market);
            let n = w("#rbMamaImg");
            Y.openMama && !n.getAttribute("src") && Ut.mama && (n.src = Ut.mama),
            this.paintBoard(),
            w("#rbNote").textContent = "",
            w("#rbRow").scrollLeft = 0,
            w("#rbRow .rb-poster:not([hidden])").focus({
                preventScroll: !0
            }),
            Xt.event("race_board", {
                action: "open"
            }),
            Y.loadMarket && setTimeout( () => {
                this.boardOpen && Y.loadMarket()
            }
            , 400),
            Y.loadMama && setTimeout( () => {
                this.boardOpen && Y.loadMama()
            }
            , 700),
            Q.on && Q.refresh().then( () => {
                this.boardOpen && (this.paintBoard(),
                w("#rbBoard").hidden || this.boardList(!0, this.listRace))
            }
            )
        } else {
            if (!this.boardOpen)
                return;
            this.boardOpen = !1,
            s.hidden = !0,
            w("#rbBoard").hidden = !0,
            o || (w("#menu").hidden = !1,
            w("#raceBtn").focus({
                preventScroll: !0
            }))
        }
    },
    go(t, o, s) {
        if (this.going)
            return;
        this.going = !0;
        let e = o.querySelector(".rb-go")
          , a = e ? e.textContent : "";
        e && (e.textContent = lo),
        w("#rbNote").textContent = "",
        t().then(n => {
            if (this.going = !1,
            e && (e.textContent = a),
            !!this.boardOpen) {
                if (!n) {
                    this.failed(s);
                    return
                }
                this.board(!1, !0);
                try {
                    n.enter()
                } catch (r) {
                    console.error(r)
                }
                !n.on && ht.state === "menu" && this.board(!0)
            }
        }
        )
    },
    failed(t) {
        Xt.event("race_board", {
            action: "fail",
            race: t
        });
        let o = navigator.onLine !== !1
          , s = !0;
        try {
            s = sessionStorage.getItem(ys) === "1"
        } catch {}
        if (o && !s) {
            try {
                sessionStorage.setItem(ys, "1")
            } catch {}
            w("#rbNote").textContent = Xe.reload,
            setTimeout( () => location.reload(), 700);
            return
        }
        w("#rbNote").textContent = o ? Xe.retry : Xe.offline
    },
    boardList(t, o) {
        let s = w("#rbBoard");
        if (!t) {
            s.hidden = !0,
            w("#rbWeek").focus({
                preventScroll: !0
            });
            return
        }
        let e = [...Y.openMama ? [["mama", "ডন বনাম মামা"]] : [], ...Y.openMarket ? [["market", "মার্কেট"]] : [], ["plane", "রানওয়ে"]];
        e.some( ([p]) => p === o) || (o = e.some( ([p]) => p === this.listRace) ? this.listRace : e[0][0]);
        let a = s.hidden;
        this.listRace = o;
        let n = w("#rbTabs");
        n.replaceChildren();
        for (let[p,b] of e) {
            let k = document.createElement("button");
            k.type = "button",
            k.setAttribute("role", "tab"),
            k.textContent = b,
            k.setAttribute("aria-selected", String(p === o)),
            k.addEventListener("click", () => this.boardList(!0, p)),
            n.append(k)
        }
        let r = w("#rbList")
          , h = Q.rows(o)
          , u = (p, ...b) => {
            let k = document.createElement("li");
            k.className = p;
            for (let[g,M] of b) {
                let m = document.createElement(g);
                m.textContent = M,
                k.append(m)
            }
            return k
        }
        ;
        if (r.replaceChildren(),
        !h)
            r.append(u("w-wait", ["span", je.wait]));
        else if (!h.length)
            r.append(u("w-wait", ["span", je.empty]));
        else
            for (let p of h)
                r.append(u(p.me ? "me" : "", ["b", `${vt(String(p.n))}.`], ["span", p.me ? `${p.name} (${je.you})` : p.name], ["i", `${p.time} সে`]));
        let c = Q.mine(o)
          , y = w("#rbMe");
        if (y.hidden = !(c.rank && !(h && h.some(p => p.me))),
        y.hidden || (y.textContent = `আপনি #${vt(String(c.rank))} · ${Q.secs(c.best)} সে`),
        s.hidden = !1,
        a) {
            let p = n.querySelector('[aria-selected="true"]');
            p && p.focus({
                preventScroll: !0
            }),
            Xt.event("race_board", {
                action: "list",
                race: o
            })
        }
    },
    paintBoard() {
        let t = ct.won("race", void 0, !1)
          , o = 0;
        try {
            o = Number(localStorage.getItem("baperRasta.raceBest")) || 0
        } catch {}
        let s = w("#rbPrize");
        s.textContent = t ? `আজকের ${kt(gs)} নেওয়া হয়েছে ✓` : `আজকের প্রথম জয়ে ${kt(gs)}`,
        s.className = t ? "done" : "won",
        w("#rbBest").textContent = o ? `সব সময়ের সেরা ${he(o, 1)} সে` : "প্রথম শো আপনার",
        zt.poster(w("#rbStars"), "plane"),
        w("#rbWeek").hidden = !Q.on,
        Q.poster(w("#rbWkPlane"), "plane"),
        Q.poster(w("#rbWkMama"), "mama");
        let e = w("#rbMarket")
          , a = e.querySelector(".rb-stamp")
          , n = !Y.openMarket;
        e.classList.toggle("soon", n),
        a.classList.toggle("soon", n),
        a.textContent = n ? "শীঘ্রই আসিতেছে!" : "চলিতেছে!",
        e.querySelector(".rb-go").hidden = n;
        {
            let p = !1;
            try {
                p = !!localStorage.getItem("baperRasta.marketSeen")
            } catch {}
            w("#rbMNew").hidden = n || p
        }
        let r = !!Y.openMama;
        if (w("#rbMama").hidden = !r,
        r) {
            let p = !1
              , b = 0;
            try {
                p = !!localStorage.getItem("baperRasta.mamaSeen"),
                b = Number(localStorage.getItem("baperRasta.mamaBest")) || 0
            } catch {}
            w("#rbMaNew").hidden = p;
            let k = ct.won("mama", void 0, !1)
              , g = ct.pays("mama")
              , M = w("#rbMaPrize");
            M.textContent = k ? `আজকের ${kt(g)} নেওয়া হয়েছে ✓` : `আজকের প্রথম জয়ে ${kt(g)}`,
            M.className = k ? "done" : "won",
            w("#rbMaBest").textContent = b ? `সব সময়ের সেরা ${he(b, 1)} সে` : "প্রথম শো আপনার",
            zt.poster(w("#rbMaStars"), "mama")
        }
        let h = ct.won("market", void 0, !1)
          , u = ct.pays("market")
          , c = 0;
        try {
            c = Number(localStorage.getItem("baperRasta.marketBest")) || 0
        } catch {}
        let y = w("#rbMPrize");
        y.textContent = n ? "মুক্তি: শীঘ্রই" : h ? `আজকের ${kt(u)} নেওয়া হয়েছে ✓` : `আজকের প্রথম জয়ে ${kt(u)}`,
        y.className = n ? "" : h ? "done" : "won",
        w("#rbMBest").textContent = n ? "" : c ? `সব সময়ের সেরা ${he(c, 1)} সে` : "প্রথম শো আপনার",
        w("#rbMStars").hidden = n,
        n || zt.poster(w("#rbMStars"), "market"),
        n ? w("#rbWkMarket").hidden = !0 : Q.poster(w("#rbWkMarket"), "market")
    },
    richCrowd() {
        if (this.rich)
            return;
        this.rich = !0;
        let t = []
          , o = new x.Matrix4().makeScale(0, 0, 0);
        for (let s = 0; s < this.crowdRows; s++) {
            let[e,a,n] = this.lots[s]
              , r = fs(s % 3 === 1 ? "rickshaw" : "auto");
            r.grp.position.set(e, 0, -a),
            r.grp.rotation.y = n,
            t.push(r);
            for (let h of this.lightMeshes)
                h.setMatrixAt(s, o)
        }
        for (let s of this.lightMeshes)
            s.instanceMatrix.needsUpdate = !0;
        for (let s of Ss(t))
            s.castShadow = De.casts,
            this.grp.add(s)
    },
    compileHidden() {
        this.built && (this.grp.visible = !0,
        Ge.compile(this.grp, rt, ut),
        this.grp.visible = !1)
    },
    enter() {
        if (this.on || ht.state !== "menu")
            return;
        W.init(),
        document.activeElement && document.activeElement.blur && document.activeElement.blur(),
        this.built || this.build();
        let t = we.stage;
        this.was = {
            time: we.name
        },
        Js.end(),
        this.ox = Math.round(l.x) + ps,
        this.oz = Math.round(l.z) + ps,
        this.grp.position.set(this.ox, 0, this.oz),
        this.grp.visible = !0;
        let o = new Set([t.SKY, t.GROUND, ye, ye.target, lt.o.grp, lt.jetGlow, this.grp, ...vo(R)]);
        this.hidden = ut.children.filter(s => s.visible && !s.isLight && !o.has(s));
        for (let s of this.hidden)
            s.visible = !1;
        this.weather(),
        ht.state = "race",
        this.on = !0,
        w("#menu").hidden = !0,
        w("#race").hidden = !1,
        w("#touch").hidden = !es,
        w("#touch").classList.add("racing"),
        Zs.show(!1),
        X.reset(),
        this.engine = W.prop(),
        this.best = 0;
        try {
            this.best = Number(localStorage.getItem("baperRasta.raceBest")) || 0
        } catch {}
        this.start(!0),
        Ge.compile(ut, rt)
    },
    exit() {
        if (this.on) {
            this.on = !1,
            this.engine && (this.engine.stop(),
            this.engine = null);
            for (let t of this.hidden)
                t.visible = !0;
            this.hidden = [],
            this.grp.visible = !1,
            l.smokeGap = 0,
            hs(this.was.time),
            De.apply(),
            l.jump = null,
            l.air = 0,
            w("#race").hidden = !0,
            w("#touch").classList.remove("racing");
            for (let t in V)
                V[t] = !1;
            ds(),
            ht.home()
        }
    },
    start(t=!1) {
        R.reset(),
        X.reset(),
        lt.reset(this.wx(st - 1.3), this.wz(Ht), -v / 2),
        l.smokeGap = 0,
        Object.assign(this, {
            state: "intro",
            t: t ? 0 : Ye - .9,
            raceT: 0,
            pd: 0,
            pv: 0,
            alt: 0,
            rams: 0,
            ramT: 0,
            swatT: 0,
            swatSide: 0,
            shove: null,
            pitch: 0,
            vy: 0,
            said: {},
            n: 0,
            stallT: 0,
            superT: 0,
            hooked: !1,
            hits: 0,
            bumps: 0,
            perfect: !1,
            foul: !1,
            pressed: !1,
            heldEarly: !1,
            result: "",
            endT: 0,
            ts: 1,
            fall: 0,
            lifted: !1,
            blasted: !1,
            spin: 0,
            trainOn: !1,
            fly: null,
            trainX: -38,
            lampsOut: 0,
            lampT: 0,
            barT: 0,
            gapWas: "",
            flashT: 0,
            dustT: 0,
            grassT: 0,
            ended: !1,
            fl: 0,
            bigT: 0,
            sndT: 0
        }),
        this.pad.visible = !0,
        this.column.visible = !0;
        for (let o of this.train)
            o.hit = !1,
            o.m.visible = !1;
        for (let o of this.crewAt)
            o.cur = o.yaw,
            o.zl = o.zr = void 0;
        this.pickFolk(),
        this.lampTint(),
        this.marshal.position.set(jt[0], 0, -jt[1]),
        this.marshal.rotation.set(0, v / 2, 0),
        this.marshal.visible = !0,
        w("#rEnd").hidden = !0,
        w("#rBig").hidden = !0,
        w("#rTop").hidden = !1,
        w("#rQuit").hidden = !1,
        w("#touch").hidden = !es,
        this.placePlane(),
        this.cam = null,
        this.props(0, ie, st - 1.3, Ht),
        this.frameCam(1, !0),
        Xt.event("race_start", {
            race: "plane",
            from: t ? "board" : "again"
        }),
        Q.start("plane"),
        Et.place(null),
        this.placeMark = null
    },
    pickFolk() {
        let t = n => {
            for (let r = n.length - 1; r > 0; r--) {
                let h = Math.floor(Math.random() * (r + 1));
                [n[r],n[h]] = [n[h], n[r]]
            }
            return n
        }
          , o = t(["selfie", "tea", "lost"])
          , s = Math.random() < .5
          , e = (this.folkPick || o).length
          , a = t([0, 1, 2, 3]);
        !this.folkPick && s ? (o.splice(Math.floor(Math.random() * 4), 0, "cow"),
        a = [0, 1, 2, 3]) : a = a.slice(0, e).sort( (n, r) => n - r);
        for (let n in this.folkMesh)
            this.folkMesh[n].m.visible = !1;
        this.trolley.m.visible = !1,
        this.trolley.m.geometry = this.trolley.full,
        this.folk = (this.folkPick || o).map( (n, r) => {
            let[h,u] = fo[a[r]]
              , c = Je[n].walk
              , y = Math.random() < .5 ? -1 : 1
              , p = {
                kind: n,
                k: Je[n],
                mesh: this.folkMesh[n],
                s: h + Math.random() * (u - h),
                x: Qe[0] + Math.random() * (Qe[1] - Qe[0]),
                dir: y,
                y: 0,
                state: "calm",
                t: Math.random() * 6,
                ry: c ? -y * v / 2 : n === "cow" ? v / 2 : v,
                rx: 0,
                z: 0,
                ptr: null
            };
            return p.mesh.m.visible = !0,
            p.mesh.m.geometry = p.mesh.calm,
            n === "lost" && (this.trolley.m.visible = !0),
            p
        }
        )
    },
    input() {
        if (this.pilot)
            return this.pilot(this);
        let t = V.KeyA || V.ArrowLeft || se.left
          , o = V.KeyD || V.ArrowRight || se.right
          , s = (o ? 1 : 0) - (t ? 1 : 0);
        return {
            gas: !!(V.KeyW || V.ArrowUp || se.gas || oe.gas),
            brake: !!(V.KeyS || V.ArrowDown || se.brake || oe.brake),
            steer: s || oe.steer || 0,
            analog: !s && !!oe.steer,
            boost: !!(V.ShiftLeft || V.ShiftRight || V.Space || se.boost || oe.boost)
        }
    },
    big(t, o="", s=1.2) {
        let e = w("#rBig");
        e.textContent = t,
        e.className = o,
        e.hidden = !1,
        this.bigT = s
    },
    say(t, o, s=3, e=2) {
        this.said[t] || (this.said[t] = !0,
        X.show("dialogue", o, s, e))
    },
    wx(t) {
        return this.ox + t
    },
    wz(t) {
        return this.oz - t
    },
    prog() {
        return Ot(l.x - this.ox, this.oz - l.z)
    },
    pm: {
        x: 0,
        s: 0,
        yaw: 0
    },
    placePlane() {
        let t = ao(this.pd, this.pm)
          , o = -Math.sin(t.yaw)
          , s = Math.cos(t.yaw);
        this.sp = Ot(t.x + o * qt, t.s + s * qt),
        this.pmP = Ot(t.x, t.s)
    },
    local(t, o) {
        let s = this.pm
          , e = -Math.sin(s.yaw)
          , a = Math.cos(s.yaw)
          , n = t - s.x
          , r = o - s.s;
        return this._loc.along = n * e + r * a,
        this._loc.across = n * a - r * e,
        this._loc
    },
    _loc: {
        along: 0,
        across: 0
    },
    planeStep(t) {
        let o = this.pd
          , s = ms
          , e = this.pv;
        if (o < Lt + ze) {
            let a = o < Lt ? Math.min(s.taxi, Math.sqrt(s.turn * s.turn + 2 * s.brake * (Lt - o))) : s.turn;
            e = e < a ? Math.min(a, e + s.acc * t) : Math.max(a, e - s.brake * t)
        } else
            e += s.run * (1 - (e / s.top) ** 2 * .6) * t;
        this.pv = e,
        this.pd += e * t,
        this.placePlane()
    },
    ram(t) {
        this.rams++,
        this.ramT = 2.5,
        this.swatT = .9,
        this.swatSide = t,
        this.swatHit = !1,
        this.pv *= ms.ram,
        l.v *= .8,
        l.bumpY = .14,
        this.shoveOff(t, 6),
        R.hitWord(0, l.x, 2.4, l.z, 1.7),
        R.sparks(l.x, 1.1, l.z, 18),
        R.shake(.4),
        W.crash(l.x, l.z, .8, "metal"),
        W.hit("car"),
        X.show("dialogue", G.ram, 2.4, 3)
    },
    shoveOff(t, o) {
        let s = this.pm
          , e = -Math.sin(s.yaw)
          , a = Math.cos(s.yaw);
        this.shove = {
            x: t * a * o,
            s: -t * e * o,
            t: .3
        }
    },
    step(t, o) {
        let s = l.x - this.ox
          , e = this.oz - l.z
          , a = Ot(s, e);
        if (this.t += t,
        this.state === "intro" && this.t >= Ye && (this.state = "count",
        this.t = 0,
        this.n = 0),
        this.state === "count") {
            let f = o.gas || o.boost;
            X.show("hint", G.ready, .4, 1),
            this.n < 3 && this.t >= Ue[this.n] && (this.big(vt(String(3 - this.n)), "num", .8),
            W.tap(1),
            this.n++),
            f && this.t > Ue[3] - no && (this.heldEarly = !0),
            this.t >= Ue[3] && (this.state = "run",
            this.raceT = 0,
            this.big("টান!", "go", .9),
            W.chime(),
            X.clear("hint"),
            this.say("go", G.go, 3.2),
            this.heldEarly && (this.foul = !0,
            this.stallT = ro,
            W.whistle(),
            X.show("hint", G.foul, 2.2, 3)))
        }
        let n = this.state === "done" || this.state === "end"
          , r = this.state === "run" || n;
        this.state === "run" && (this.raceT += t,
        !this.pressed && !this.foul && (o.gas || o.boost) && (this.pressed = !0,
        this.raceT <= io && (this.perfect = !0,
        l.v = 3.5,
        l.pitch = .34,
        this.big(G.perfect, "good", 1),
        W.coin(2),
        lt.smoke(5, .6, 1.6, .2)))),
        this.stallT > 0 && (this.stallT -= t),
        this.superT > 0 && (this.superT -= t);
        let h = Math.abs(s) <= J + 1.2 && e > -Nt && e < _ + Mt
          , u = e >= z[0] - .6 && e <= z[1] + .6 && s >= Bt && s <= -J
          , c = s >= -xs + z[1] - 1 && s < -J && e > z[1] && e <= s + xs + .6
          , y = !h && !u && !c
          , p = this.state === "run" && this.stallT <= 0
          , b = p && (o.gas || o.boost) && !o.brake;
        if (l.boost = b && (o.boost || this.superT > 0),
        l.throttle = b ? 1 : 0,
        !n) {
            let f = (this.superT > 0 ? Ae.v : l.boost ? Wt.boost : Wt.cruise) * (y ? .55 : 1);
            b && l.v < f && (l.v += (this.superT > 0 ? Ae.acc : l.boost ? Wt.accBoost : Wt.acc) * (1 - (l.v / f) ** 2 * .75) * t),
            p && o.brake && (l.v = Math.max(0, l.v - (Wt.brake + Wt.brakeFast * Math.max(0, l.v - Wt.cruise)) * t)),
            !b && !o.brake && (l.v -= Math.min(l.v, (.5 + .01 * l.v * l.v) * t)),
            l.v > f && (l.v = Math.max(f, l.v - (y ? 12 : 4) * t)),
            l.braking = p && o.brake && l.v > .2,
            l.steer = Qs(l.steer, p ? o.steer : 0, o.analog, t);
            let S = Math.abs(l.v)
              , E = 2.6 * K(S / 2, 0, 1) / (1 + S * .07)
              , A = oo(s, e)
              , B = e > ot + 15 ? 1.1 : 1.6;
            l.yawRate = -l.steer * E,
            l.yaw = K(l.yaw + l.yawRate * t, A - B, A + B)
        }
        this.spin && (l.yaw += this.spin * t,
        this.spin = O(this.spin, 0, 1.6, t),
        l.v = O(l.v, 0, 1.8, t)),
        lt.setFrame(),
        l.vx = l.fx * l.v,
        l.vz = l.fz * l.v,
        l.x += l.vx * t,
        l.z += l.vz * t,
        this.shove && (this.shove.t -= t) > 0 && (l.x += this.shove.x * t,
        l.z -= this.shove.s * t),
        y && l.v > 3 && ((this.grassT -= t) <= 0 && (this.grassT = .12,
        l.bumpY = .07,
        R.puff(l.x, .3, l.z + 1, 1.6, .6, 12167034, .3)),
        this.say("grass", G.grass, 2));
        {
            let f = l.x - this.ox
              , S = this.oz - l.z;
            S > z[1] + 30 ? Math.abs(f) > J + 13 && (l.x = this.ox + Math.sign(f) * (J + 13),
            l.yaw *= .5) : (l.x = this.ox + K(f, Bt + 1.5, J + 13),
            S < z[0] - 12 && (l.z = this.oz - (z[0] - 12)))
        }
        if (this.state === "run" && s > -75 && s < -28 && e < z[1] + 2 && X.show("hint", G.turnTip, .3, 2),
        r) {
            let f = this.sp - a
              , S = n ? 1 : f > 80 ? .6 : f > 60 ? .75 : f > 45 ? .9 : 1;
            this.planeStep(t * S),
            this.sp > _ + 10 && (this.pitch = O(this.pitch, .22, 1.8, t),
            this.vy = Math.min(9, this.vy + 5 * t),
            this.pitch > .07 && (this.alt += this.vy * t))
        }
        let k = this.local(s, e)
          , g = k.along
          , M = k.across
          , m = M < 0 ? -1 : 1;
        if (this.ramT > 0 && (this.ramT -= t),
        r && this.alt < 1.5) {
            if (Math.abs(M) < to && g > -ae - 1.3 && g < qt + 1.3) {
                let S = -Math.sin(this.pm.yaw)
                  , E = Math.cos(this.pm.yaw)
                  , A = Math.hypot(l.vx - this.pv * S, -l.vz - this.pv * E);
                this.state === "run" && this.ramT <= 0 && A > 3 ? this.ram(m) : (l.x += m * E * 12 * t,
                l.z += m * S * 12 * t,
                l.v *= 1 - .6 * t,
                this.ramT <= 0 && this.say("side", G.side, 2.2, 3))
            }
            let f = -ae - (g + 1.3);
            if (f > 0 && f < 26 && Math.abs(M) < eo && this.pv > 4) {
                let S = 1 - f / 26
                  , E = -Math.sin(this.pm.yaw)
                  , A = Math.cos(this.pm.yaw);
                l.x += m * A * 7 * S * t,
                l.z += m * E * 7 * S * t,
                l.v = Math.max(4, l.v - 8 * S * t),
                R.shake(.02),
                this.say("wash", G.wash, 2.2, 3)
            }
        }
        if (this.swatT > 0 && (this.swatT -= t,
        !this.swatHit && this.swatT < .55 && this.alt < 1.5 && Math.abs(M) < Vt + .6 && Math.abs(g - ge) < 2.4 && (this.swatHit = !0,
        l.v *= .9,
        this.shoveOff(m, 9),
        l.bumpY = .12,
        R.hitWord(1, l.x, 2.6, l.z, 1.6),
        R.shake(.35),
        W.hit("car"),
        X.show("dialogue", G.swat, 2.2, 3))),
        this.fly && !n) {
            let f = Math.abs(M) < Vt + .8 && Math.abs(ge - g) < 3.5 && this.alt < 1;
            this.superT > 0 ? (this.fly.y = O(this.fly.y, (f ? .3 : Ae.fly) + Math.sin(this.t * 8) * .07, 3, t),
            this.fly.vy = 1.2,
            l.air = this.fly.y,
            l.jump = this.fly) : (this.fly = null,
            l.jump = null,
            l.air = 0,
            l.smokeGap = 0,
            l.bumpY = .18,
            W.thud(l.x, l.z, .8),
            R.puff(l.x, .2, l.z, 2.2, .7, 13482904),
            lt.smoke(6, .8, 2.2, .3),
            R.shake(.25))
        }
        if (r && this.alt < 1 && Math.abs(M) < Vt && Math.abs(ge - g) < 1.4 && this.say("wing", G.wing, 2.4, 3),
        this.state === "run" && this.course(t, a, s),
        this.props(t, a, s, e),
        this.state === "run") {
            let f = a + 1.3 >= _
              , S = this.sp >= _;
            (f || S) && this.finish(f && (!S || (a + 1.3 - _) / Math.max(l.v, 1) >= (this.sp - _) / Math.max(this.pv, 1)), a)
        } else
            n && this.after(t, a)
    },
    course(t, o, s) {
        this.dtNow = t;
        let e = o + 1.3 - this.sp;
        e > 3 && this.raceT > 2 && this.say("pass", G.pass, 3),
        e < -6 && this.said.pass && this.say("back", G.back, 3),
        !this.trainOn && o > ke - 125 && (this.trainOn = !0,
        this.say("train", G.train, 2.6, 3));
        for (let a of this.train) {
            if (a.hit)
                continue;
            let n = this.trainX - a.off;
            Math.abs(o - ke) < 2.1 && Math.abs(s - n) < 1.9 && this.smash(a, n)
        }
        for (let a of this.folk)
            this.meet(a, o, s);
        !this.hooked && o > dt - 95 && o < dt && X.show("hint", G.hookTip, .5, 2),
        !this.hooked && Math.abs(o - dt) < 5.4 && Math.abs(s - Me) < 3.3 && (this.hooked = !0,
        this.superT = Ae.sec,
        this.pad.visible = !1,
        this.column.visible = !1,
        W.zap(l.x, l.z),
        W.powerDown(),
        R.sparks(l.x, 1.2, l.z, 26),
        R.shake(.3),
        X.clear("hint"),
        this.big(G.hook, "good", 1.6),
        this.fly = l.jump = {
            y: .45,
            vy: 1.5,
            apex: !1
        },
        l.air = .45,
        l.smokeGap = .09)
    },
    meet(t, o, s) {
        let e = t.s - o
          , a = t.k
          , n = this.dtNow;
        if (e < 75 && e > 5 && this.say("folk-" + t.kind, a.near, 2.6, 2),
        t.state === "calm" && this.state === "run" && (t.aimed || 0) < 2 && e > 26 && e < (t.aimed ? 48 : 95)) {
            let r = (e - 18) / Math.max(l.v, 8)
              , h = K(s + (Math.random() - .5) * 1.6, Kt[0], Kt[1]);
            t.aim = h,
            t.aimV = t.kind === "cow" ? .8 : K(Math.abs(h - t.x) / r, .8, t.kind === "selfie" ? 2.8 : 3.2),
            t.aimed = (t.aimed || 0) + 1
        }
        if (t.state === "calm" || t.state === "scared") {
            let r = e > -1 && e < 22 && Math.abs(t.x - s) < 5 || t.s - this.sp > -2 && t.s - this.sp < 24 && t.x > Zt - Vt - 2.5;
            t.kind !== "cow" && r !== (t.state === "scared") && (t.state = r ? "scared" : "calm",
            t.mesh.m.geometry = r ? t.mesh.up : t.mesh.calm,
            r || (t.ry = 0)),
            Math.abs(o - t.s) < 1.3 + a.hs && Math.abs(s - t.x) < .75 + a.hx && !(t.kind === "cow" && l.air > .9) && this.bump(t, s)
        } else
            t.state === "bumped" && Math.abs(o - t.s) < 1.3 + a.hs && Math.abs(s - t.x) < .75 + a.hx && l.air <= .9 && (l.x += (s < t.x ? -1 : 1) * 9 * n,
            l.v *= 1 - 3 * n)
    },
    bump(t, o) {
        let s = this.wx(t.x)
          , e = this.wz(t.s)
          , a = t.x < o ? -1 : 1
          , n = this.superT > 0 || l.air > .6;
        if (t.kind === "cow") {
            t.state = "bumped",
            l.v *= .5,
            l.yaw += a * .3,
            l.x -= a * .6,
            l.bumpY = .2,
            R.shake(.5),
            W.thud(s, e, 1),
            W.crash(s, e, .5, "plastic"),
            R.hitWord(2, s, 2, e, 1.6),
            R.puff(s, .4, e, 1.8, .6, 13482904),
            this.big("হাম্বা!", "lose", .9),
            X.show("dialogue", t.k.hit, 2.4, 3);
            return
        }
        this.bumps++,
        t.state = "fly",
        t.t = 0,
        t.mesh.m.geometry = t.mesh.up,
        t.vy = 6.5 + l.v * .1 + (n ? 2 : 0),
        t.vs = l.v * 1.05 + 3,
        t.vx = a * (2.6 + Math.random() * 1.2),
        t.spin = 7 + Math.random() * 3,
        l.bumpY = .08,
        R.hitWord(this.bumps % 2, s, 2.3, e, 1.8),
        R.shake(.3),
        W.pedHit(),
        R.flipFlops(s, e, t.vx, -t.vs);
        let r = this.folkLoot
          , h = (u, c, y, p=!1) => R.toss(u, s + (Math.random() - .5) * .6, c, e - .3, t.vx * .5 + (Math.random() - .5) * 2, y, -t.vs * .8 - Math.random() * 2, p);
        if (t.kind === "selfie")
            h(r.phone, 2.6, 9),
            h(r.stick, 2.2, 6);
        else if (t.kind === "tea") {
            h(r.kettle, 1.6, 7);
            for (let u = 0; u < 4; u++)
                h(r.cup, 1.4, 5 + u);
            W.splat(s, e)
        } else if (t.kind === "lost") {
            for (let u = 0; u < 6; u++)
                h(this.loot[u % 3], 1.2, 5 + u * 1.1);
            h(r.bag, 1.4, 7),
            h(this.loot[3], 1.3, 6, !0),
            this.trolley.m.geometry = this.trolley.empty,
            t.roll = 3 + l.v * .2,
            R.debris(s, 1, e, 10, "van", 0, -1),
            W.crash(s, e, .7, "plastic"),
            R.shake(.35),
            l.v *= n ? .85 : .62,
            l.bumpY = .16
        }
        X.show("dialogue", t.k.hit, 2.4, 3)
    },
    smash(t, o) {
        t.hit = !0,
        t.m.visible = !1,
        this.hits++;
        let s = this.wx(o)
          , e = this.wz(ke)
          , a = l.v;
        R.debris(s, 1, e, 12, "van", 0, -1),
        R.hitWord(this.hits % 2 ? 2 : 0, s, 2.6, e - 2, 2),
        R.shake(.42),
        W.crash(s, e, 1, "plastic"),
        W.hit("car");
        for (let n = 0; n < 9; n++) {
            let r = n * 2.4
              , h = 5 + n % 4 * 1.6;
            R.toss(this.loot[n < 5 ? n : 5], s + Math.cos(r) * .5, 1.2, e + Math.sin(r) * .5, Math.cos(r) * (2 + n % 3), h, -a * .55 - n % 3 * 1.5, n === 3)
        }
        l.v *= .42,
        l.bumpY = .16,
        X.show("dialogue", G.bags[(this.hits - 1) % G.bags.length], 2, 3)
    },
    props(t, o, s, e) {
        let a = this.marshal
          , n = this.arms
          , r = this.t;
        if (this.state === "intro" || this.state === "count") {
            let g = this.state === "count" && this.n >= 1 ? 2.75 - .5 * Math.sin(r * 9) * (this.n >= 3 ? 1 : 0) : 2.1;
            n[0].rotation.set(0, 0, -g),
            n[1].rotation.set(0, 0, g)
        } else
            this.fall || (n[0].rotation.set(O(n[0].rotation.x, -1.5, 14, t), 0, O(n[0].rotation.z, -.2, 14, t)),
            n[1].rotation.set(O(n[1].rotation.x, -1.5, 14, t), 0, O(n[1].rotation.z, .2, 14, t)));
        if (!this.fall && this.state === "run" && (o + 1.3 > ws - .5 || this.sp > ws - .5) && (this.fall = .001,
        W.whoosh(this.wx(jt[0]), this.wz(jt[1]))),
        this.fall && this.fall < 1) {
            this.fall = Math.min(1, this.fall + t / .55);
            let g = this.fall;
            if (a.rotation.set(-Ze(Math.max(0, g * 1.6 - .6)) * 1.5, v / 2 + g * 7, 0),
            a.position.y = Math.sin(g * v) * .5 + (g >= 1 ? .14 : 0),
            n[0].rotation.set(0, 0, -2.6),
            n[1].rotation.set(0, 0, 2.6),
            g >= 1) {
                let M = this.wx(jt[0])
                  , m = this.wz(jt[1]);
                R.hitWord(3, M, 1.6, m, 1.4),
                R.puff(M, .3, m, 1.8, .6, 13482904),
                W.thud(M, m, .5)
            }
        }
        this.crew(t, e, s);
        for (let g of this.folk)
            this.folkMove(g, t);
        this.banner.rotation.x = this.state === "count" ? Math.sin(r * 7) * .04 : O(this.banner.rotation.x, 0, 3, t),
        this.trainOn && (this.trainX = Math.min(so, this.trainX + 5.2 * t));
        for (let g of this.train) {
            let M = this.trainX - g.off;
            g.m.visible = !g.hit && this.trainOn,
            g.m.position.set(M, 0, -ke)
        }
        if (this.hooked && (this.lampT -= t) <= 0) {
            this.lampT = .05;
            let g = new x.Color(.12,.12,.12)
              , M = new x.Color(0,0,0)
              , m = !1;
            for (; this.lampsOut < this.lampRun && this.lampAt[this.lampsOut][1] < o - 4; )
                this.lamps.setColorAt(this.lampsOut, g),
                this.halos.setColorAt(this.lampsOut, M),
                this.lampsOut++,
                m = !0;
            m && (this.lamps.instanceColor.needsUpdate = !0,
            this.halos.instanceColor.needsUpdate = !0)
        }
        this.superT > 0 && (this.dustT -= t) <= 0 && (this.dustT = .05,
        R.sparks(l.x, .25, l.z + 1.2, 3));
        let h = this.pad.visible ? .55 + .3 * Math.sin(r * 6) : 0;
        this.pad.material.opacity = h,
        this.column.material.opacity = h * .7;
        let u = this.plane
          , c = this.pm
          , y = -Math.sin(c.yaw)
          , p = Math.cos(c.yaw)
          , b = this.state === "intro" ? 9 : this.state === "count" ? 14 + this.t * 6 : 34 + this.pv * 2
          , k = this.swatT > 0 ? Math.sin((1 - this.swatT / .9) * v * 2) * (this.swatT / .9) * this.swatSide : 0;
        if (u.position.set(c.x, this.alt, -c.s),
        u.rotation.set(this.pitch, c.yaw - k * .16, k * .2),
        this.prop.rotation.z += b * t,
        this.blur.material.opacity = K((b - 12) / 40, 0, .32),
        this.beacon.visible = r * 1.3 % 1 < .14,
        this.pv > 3 && this.alt < 4 && (this.flashT -= t) <= 0 && (this.flashT = .12,
        R.puff(this.wx(c.x - y * (ae + 2)), .4 + this.alt, this.wz(c.s - p * (ae + 2)), (1.6 + this.pv * .05) * et, .5, 14472904, .35),
        Math.hypot(s - c.x, e - c.s) < 16 && this.state === "run" && this.fl++ % 4 === 0 && R.flash(this.wx(c.x - p * .64 * et + y * .35 * et), 1.98 * et, this.wz(c.s + y * .64 * et + p * .35 * et))),
        this.engine && (this.sndT -= t) <= 0) {
            this.sndT = .1;
            let g = Math.hypot(s - c.x, e - c.s);
            this.engine.set(K(1.1 - g / 140, .15, 1), this.state === "intro" ? .05 : this.state === "count" ? .1 + this.t * .08 : K(.35 + this.pv / 34, .35, 1))
        }
    },
    folkMove(t, o) {
        let s = t.mesh.m
          , e = t.k.walk;
        if (t.t += o,
        t.state === "calm" && t.aim !== void 0) {
            let a = t.aim - t.x
              , n = Math.sign(a);
            Math.abs(a) > .08 ? (t.x += n * Math.min(Math.abs(a), t.aimV * o),
            t.dir = n,
            t.ry = O(t.ry, -n * v / 2, 8, o),
            t.y = Math.abs(Math.sin(t.t * 9)) * .05) : (t.ry = O(t.ry, t.kind === "cow" ? t.ry : v, 5, o),
            t.y = 0),
            s.rotation.set(0, t.ry, 0)
        } else if (t.state === "calm" && e && this.state !== "intro")
            t.x += t.dir * e * o,
            (t.x < Kt[0] || t.x > Kt[1]) && (t.dir = -t.dir,
            t.x = K(t.x, Kt[0], Kt[1])),
            t.ry = O(t.ry, -t.dir * v / 2, 6, o),
            t.y = Math.abs(Math.sin(t.t * 7)) * .04,
            s.rotation.set(0, t.ry, Math.sin(t.t * 7) * .04);
        else if (t.state === "calm")
            s.rotation.set(0, t.ry + (t.kind === "cow" ? Math.sin(t.t * .7) * .12 : Math.sin(t.t * 1.4) * .25), 0),
            t.y = 0;
        else if (t.state === "scared")
            t.aim !== void 0 && Math.abs(t.aim - t.x) > .08 && (t.x += Math.sign(t.aim - t.x) * Math.min(Math.abs(t.aim - t.x), Math.max(t.aimV, 2) * o)),
            t.ry = O(t.ry, v, 10, o),
            t.y = Math.abs(Math.sin(t.t * 11)) * .2,
            s.rotation.set(0, t.ry, 0);
        else if (t.state === "fly" && (t.x += t.vx * o,
        t.s += t.vs * o,
        t.vy -= 16 * o,
        t.y += t.vy * o,
        t.vs *= 1 - .4 * o,
        s.rotation.set(t.t * t.spin, t.ry, 0),
        t.y <= 0 && t.vy < 0)) {
            t.y = .13,
            t.state = "down",
            t.ry = Math.atan2(t.vx, -t.vs) + v,
            s.rotation.set(v / 2, t.ry, 0);
            let a = this.wx(t.x)
              , n = this.wz(t.s);
            R.hitWord(3, a, 1.3, n, 1.6),
            R.puff(a, .3, n, 1.6, .6, 13482904),
            W.thud(a, n, .5),
            t.ptr = {
                x: a,
                z: n,
                y: 0,
                ry: t.ry,
                s: 1,
                mode: "down",
                dead: !1
            },
            R.dizzy(t.ptr, 8)
        }
        if (s.position.set(t.x, t.y, -t.s),
        t.kind === "lost") {
            let a = this.trolley.m;
            t.roll !== void 0 ? (t.roll = Math.max(0, t.roll - 2.5 * o),
            a.position.x += -Math.sin(a.rotation.y) * t.roll * o,
            a.position.z += -Math.cos(a.rotation.y) * t.roll * o) : (a.position.copy(s.position),
            a.position.y = 0,
            a.rotation.set(0, t.state === "scared" ? t.ry : s.rotation.y, 0))
        }
    },
    crew(t, o, s) {
        let e = this.crewAt
          , a = this.t
          , n = xt._m
          , r = xt._m2
          , h = xt._v
          , u = xt._q
          , c = xt._e
          , y = xt._one;
        for (let p = 0; p < e.length; p++) {
            let b = e[p]
              , k = o - b.s
              , g = s - b.x
              , M = this.state === "run" || this.state === "done"
              , m = M && k > -48 && k < 3
              , f = M && k >= 3 && k < 90;
            m && Math.abs(g) < 40 && Math.hypot(k, g) < 32 && this.say("crew", "মার্শাল: থামেন! থামেন! এটা রানওয়ে, রাস্তা না!", 2.6, 2);
            let E = (m || f ? Math.atan2(-g, k) : b.yaw) - (b.cur ?? b.yaw);
            E -= Math.round(E / (2 * v)) * 2 * v,
            b.cur = (b.cur ?? b.yaw) + E * Math.min(1, t * 5);
            let A = p * 1.7
              , B = m ? -(2.85 + .32 * Math.sin(a * 13 + A)) : f ? -.32 : -(1.25 + .6 * Math.sin(a * 2.4 + A))
              , L = m ? 2.85 + .32 * Math.sin(a * 13 + A + v) : f ? .32 : 1.25 + .6 * Math.sin(a * 2.4 + A + v);
            b.zl = O(b.zl ?? B, B, 10, t),
            b.zr = O(b.zr ?? L, L, 10, t),
            n.compose(h.set(b.x, 0, -b.s), u.setFromEuler(c.set(0, b.cur, 0)), y),
            this.crewBody.setMatrixAt(p, n);
            for (let U of [-1, 1])
                r.compose(h.set(U * .26, 1.42, 0), u.setFromEuler(c.set(0, 0, U < 0 ? b.zl : b.zr)), y).premultiply(n),
                this.crewArms.setMatrixAt(2 * p + (U > 0 ? 1 : 0), r)
        }
        this.crewBody.instanceMatrix.needsUpdate = !0,
        this.crewArms.instanceMatrix.needsUpdate = !0
    },
    finish(t, o) {
        this.state = "done",
        this.result = t ? "win" : "lose",
        this.endT = 0,
        this.ts = .3,
        this.gap = Math.abs(o + 1.3 - this.sp),
        this.time = this.raceT,
        X.clear("hint");
        let s = 0;
        if (t) {
            if (this.newBest = !!this.best && this.time < this.best,
            !this.best || this.time < this.best) {
                this.best = this.time;
                try {
                    localStorage.setItem("baperRasta.raceBest", String(this.time.toFixed(2)))
                } catch {}
            }
            s = ct.prize("race"),
            W.chime()
        }
        this.prize = s,
        this.stars = zt.earn("plane", {
            win: t,
            secs: +this.time.toFixed(1),
            perfect: !!this.perfect
        });
        {
            let e = this.placeMark = {};
            Q.finish("plane", t, this.time).then(a => {
                this.placeMark === e && Et.place(a)
            }
            )
        }
        Xt.event("race_end", {
            race: "plane",
            result: this.result,
            seconds: +this.time.toFixed(1),
            gap: Math.round(this.gap),
            perfect: this.perfect ? 1 : 0,
            hook: this.hooked ? 1 : 0,
            hits: this.hits,
            bumps: this.bumps,
            rams: this.rams
        })
    },
    after(t, o) {
        if (this.endT += t,
        this.result === "win") {
            if (!this.lifted && this.endT > .25 && (this.lifted = !0,
            this.fly = null,
            l.jump = {
                y: Math.max(.45, l.air),
                vy: 0,
                apex: !1
            },
            W.bump(),
            W.rocket(6),
            W.jumpVoice(),
            lt.smoke(12, 1, 2.8, .4),
            this.big("অটো এয়ারলাইন্স", "win", 3.4)),
            this.lifted) {
                let s = l.jump;
                s.vy = s.y > 45 ? 0 : Math.min(6.5, s.vy + 6 * t),
                s.y += s.vy * t,
                l.air = s.y,
                l.v = Math.max(l.v, 15),
                l.yaw = O(l.yaw, 0, 2, t)
            }
        } else {
            this.fly && (this.fly = null,
            l.jump = null,
            l.air = 0);
            let s = o + 1.3 >= _ || this.endT > 1.1;
            if (!this.blasted && s) {
                this.blasted = !0,
                this.spin = 9,
                R.shake(.6),
                W.crash(l.x, l.z, 1.1, "plastic"),
                W.trombone(.5);
                let e = lt.o.parts && lt.o.parts.hood;
                e && e.visible && (R.chunk(e, 2, 8, -6),
                e.visible = !1),
                lt.smoke(10, .8, 2.6, .4),
                R.debris(l.x, 1.2, l.z, 14, "player", 0, 1),
                this.big("প্লেনই আগে উড়ল", "lose", 3.2)
            }
            this.blasted && this.endT < 2.4 && (this.dustT -= t) <= 0 && (this.dustT = .08,
            R.puff(l.x, .5, l.z, 2.2, .7, 14275266, .6))
        }
        !this.ended && this.endT > 4.2 && this.card()
    },
    card() {
        this.ended = !0,
        this.state = "end";
        let t = this.result === "win"
          , o = he(Math.max(1, Math.round(this.gap)))
          , s = [];
        this.bumps && s.push(`ধাক্কা: ${vt(String(this.bumps))} জন (সবাই সুস্থ)`),
        this.rams && s.push(`প্লেনে গুঁতা: ${vt(String(this.rams))} বার`),
        Y.openMama && !ct.won("mama") ? s.push(`মামার রেসেও আজকের ${kt(ct.pays("mama"))} বাকি`) : Y.openMarket && !ct.won("market") && s.push(`মার্কেটেও আজকের ${kt(ct.pays("market"))} বাকি`),
        Et.show({
            race: "plane",
            title: t ? "উড্ডয়ন সফল ✈" : "প্লেন জিতেছে",
            sub: t ? `প্লেনের চেয়ে ${o} মিটার আগে` : this.hooked ? `মাত্র ${o} মিটার পেছনে। আরেকবার?` : `${o} মিটার পেছনে। রানওয়ের লাইটের হুকটা ধরেন: সুপার টান!`,
            tiles: t ? [...Et.timeTiles(this.time, this.best, this.newBest, e => he(e, 1)), ...Et.prizeTile(this.prize)] : [],
            earned: this.stars,
            details: s
        }),
        w("#rEnd").className = t ? "win" : "lose",
        w("#rEnd").hidden = !1,
        w("#rTop").hidden = !0,
        w("#rBig").hidden = !0,
        w("#touch").hidden = !0;
        for (let e in V)
            V[e] = !1;
        ds(),
        w("#rAgain").focus({
            preventScroll: !0
        })
    },
    frameCam(t, o=!1) {
        let s = ht.portrait
          , e = l.x - this.ox
          , a = this.oz - l.z
          , n = Ot(e, a)
          , r = this.pmP
          , h = this.cam || (this.cam = {
            pos: new x.Vector3,
            look: new x.Vector3,
            fov: 60
        })
          , u = xt._p
          , c = xt._l
          , y = xt._a
          , p = a > ot + 4 || e > nt + 4 ? 0 : e < -36 ? -v / 2 : l.yaw;
        this.camYaw = o || this.camYaw === void 0 ? p : O(this.camYaw, p, 3, t);
        let b = -Math.sin(this.camYaw)
          , k = Math.cos(this.camYaw)
          , g = (F, St, wt, yt) => F.set(this.wx(e + k * wt + b * yt), St, this.wz(a - b * wt + k * yt))
          , M = this.local(e, a)
          , m = K(1 - (Math.abs(r - n) - 12) / 14, 0, 1) * (this.alt < 6 ? 1 : 0)
          , f = K(1 - (Math.abs(ge - M.along - 1.2) - 2.4) / 4.5, 0, 1) * (Math.abs(M.across) < Vt + 1 && this.alt < 1 ? 1 : 0)
          , S = this.state === "run" || this.state === "done" || this.state === "end" ? K(1 - (n - ie) / 18, 0, 1) * (this.raceT < 3 ? 1 : 0) : 1
          , E = (s ? 8.4 : 6.6) + m * (s ? 1.6 : .8) - f * (s ? 1.6 : 1.2) + S * (s ? 7 : 3.2)
          , A = (s ? 4.6 : 3.4) + m * (s ? .6 : .3) - f * (s ? 3 : 1.85) + S * (s ? .2 : .4) + l.air * .5;
        g(u, A, -(s ? .8 : 1.1) + m * (s ? .7 : .3) + S * (s ? 2.3 : 2), -E),
        g(c, 1.3 + f * .9 + S * (s ? 2.2 : 1.5) + l.air * .8, 1.2 + m * (s ? 1.2 : 2.2) + S * (s ? 1.1 : .8), (s ? 10 : 7.5) + S * 4);
        let B = (s ? 66 : 62) + l.v * (s ? .9 : .7) + (l.boost ? 5 : 0) + (this.superT > 0 ? 8 : 0) + f * 6
          , L = 7;
        if (this.state === "intro") {
            let F = Ze(K((this.t - 1.1) / (Ye - 1.1), 0, 1));
            y.set(this.wx(ne + (s ? 36 : 30)), 1.6 + Math.sin(F * v) * 10, this.wz(ve)),
            u.lerp(y, 1 - F),
            u.y = Math.max(u.y, y.y * (1 - F) + A * F),
            y.set(this.wx(st - 2), s ? 3 : 2.8, this.wz(ve)),
            c.lerp(y, 1 - F),
            B = B * F + (s ? 60 : 44) * (1 - F),
            L = 60
        } else if (this.state === "done" || this.state === "end") {
            let F = Ze(K(this.endT / .5, 0, 1))
              , St = this.result === "win"
              , wt = 1.6 + this.alt
              , yt = e * (St ? .65 : .75)
              , Dt = St ? (1.2 + l.air) * .7 + wt * .3 : 1.4 + this.alt * .25
              , Tt = St ? n * .7 + r * .3 : n * .8 + r * .2
              , ce = Math.min(yt, 0) - (s ? 13 : 17);
            u.lerp(y.set(this.wx(ce), 2.4 + Dt * .45, this.wz(Tt + (s ? 30 : 24))), F),
            c.lerp(y.set(this.wx(yt), Dt, this.wz(Tt)), F),
            B += ((s ? 62 : 44) - B) * F,
            L = 3 + 30 * (1 - F)
        }
        o ? (h.pos.copy(u),
        h.look.copy(c),
        h.fov = B) : (h.pos.x = O(h.pos.x, u.x, L, t),
        h.pos.y = O(h.pos.y, u.y, L, t),
        h.pos.z = O(h.pos.z, u.z, Math.max(L, 14), t),
        h.look.x = O(h.look.x, c.x, L, t),
        h.look.y = O(h.look.y, c.y, L, t),
        h.look.z = O(h.look.z, c.z, Math.max(L, 14), t),
        h.fov = O(h.fov, B, 4, t));
        let U = R.trauma * R.trauma
          , at = performance.now() / 1e3;
        rt.position.set(h.pos.x + Math.sin(at * 29) * U * .24, Math.max(.6, h.pos.y + Math.sin(at * 26 + 1) * U * .19), h.pos.z + Math.sin(at * 31 + 2) * U * .24),
        rt.lookAt(h.look),
        Math.abs(rt.fov - h.fov) > .05 && (rt.fov = h.fov,
        rt.updateProjectionMatrix())
    },
    _p: new x.Vector3,
    _l: new x.Vector3,
    _a: new x.Vector3,
    _f: new x.Vector3,
    _m: new x.Matrix4,
    _m2: new x.Matrix4,
    _v: new x.Vector3,
    _q: new x.Quaternion,
    _e: new x.Euler,
    _one: new x.Vector3(1,1,1),
    hud(t) {
        if (this.bigT > 0 && (this.bigT -= t) <= 0 && (w("#rBig").hidden = !0),
        (this.barT -= t) > 0)
            return;
        this.barT = .1;
        let o = this.prog()
          , s = 196
          , e = h => (K((h - ie) / (_ - ie), 0, 1) * s).toFixed(1);
        w("#rAuto").style.transform = `translateX(${e(o + 1.3)}px)`,
        w("#rPlane").style.transform = `translateX(${e(this.sp)}px)`;
        let a = Math.round((o + 1.3 - this.sp) / 2) * 2
          , n = this.state === "run"
          , r = n ? a >= 0 ? `প্লেন ${vt(String(a))} মি পেছনে` : `প্লেন ${vt(String(-a))} মি সামনে` : this.state === "intro" || this.state === "count" ? "টেসলা বনাম প্লেন" : "";
        if (r !== this.gapWas) {
            this.gapWas = r;
            let h = w("#rGap");
            h.textContent = r,
            h.className = !n || a >= 0 ? "" : "behind"
        }
    },
    frame(t) {
        this.ts = O(this.ts, 1, this.state === "done" && this.endT < .3 ? 0 : 2.2, t);
        let o = t * (this.state === "done" ? this.ts : 1)
          , s = window.__steps || 1;
        for (let n = 0; n < s; n++)
            ht.frame++,
            ht.t += o,
            this.step(o, this.input()),
            R.update(o, ht.t);
        X.update(t),
        lt.render(o, ht.t),
        this.frameCam(t),
        this.hud(t);
        let e = we.stage
          , a = this.sunOff;
        if (e.SKY.position.copy(rt.position),
        e.GROUND.position.x = Math.round(l.x / 50) * 50,
        e.GROUND.position.z = Math.round(l.z / 50) * 50,
        ye.position.set(l.x + a[0], a[1], l.z + a[2]),
        ye.target.position.set(l.x, 0, l.z - 6),
        W.ready) {
            rt.getWorldDirection(this._f);
            let n = this.audio || (this.audio = {
                pedal: !1,
                charging: !1,
                street: !1,
                traffic: 0,
                walkers: 0,
                mob: 0,
                bus: null,
                onFoot: !1
            });
            n.v = l.v,
            n.throttle = l.throttle,
            n.boost = l.boost,
            n.alive = !0,
            n.turn = Math.abs(l.yawRate),
            n.brake = !!l.braking,
            n.camFwd = this._f,
            W.tick(o, rt, n)
        }
        Ge.render(ut, rt)
    }
};
export {Ws as HULL_E, xt as RACE, Ns as TAIL_E};
