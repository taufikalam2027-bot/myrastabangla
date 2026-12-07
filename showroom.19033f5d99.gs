var H = {
    "board.base": ["কারখানা থেকে যেমন এসেছে।"],
    "board.maa": ["দেশের অর্ধেক গাড়ির পেছনে এটাই লেখা। এবার আপনারটাতেও।"],
    "board.hat": ["পেছনের সবাইকে বলা। আপনি নিজে কাউকে এক হাতও ছাড়েন না।"],
    "board.jolbi": ["পেছনের বাস দেখবে আর জ্বলবে।"],
    "board.license": ["কাগজ চাইলে বোর্ডটা দেখিয়ে দিন।"],
    "board.brake": ["ব্রেক তো এমনিতেই নাই।"],
    "board.tesla": ["রাস্তা না থাকলে ফুটপাত।"],
    "board.name": ["আপনার নাম অটোর পেছনে, প্রতিটা পত্রিকার ছবিতে।"],
    "hood.base": ["কারখানা থেকে যেমন এসেছে।"],
    "hood.peacock": ["রিকশা আর্টের রাজা, এবার আপনার মাথার ওপর।"],
    "hood.boat": ["জ্যামে বসে গ্রামের কথা মনে পড়বে।"],
    "hood.plane": ["রাস্তায় আটকে থাকেন, হুডে অন্তত উড়ুন।"],
    "hood.tiger": ["পেছনের বাস একটু হলেও ভয় পাবে।"],
    "led.base": ["অটোর নিজের বাতি।"],
    "led.wedding": ["মরিচ বাতি, বরযাত্রী ছাড়াই।"],
    "led.rainbow": ["সাত রঙ, একটাও সিগন্যাল মানে না।"],
    "led.flag": ["দেশপ্রেম, ব্যাটারিতে চলে।"],
    "sticker.base": ["পোস্টার যেমন আছে তেমন।"],
    "sticker.press": ["কিছুই বদলায় না। মামা তবুও ধরবে।"],
    "sticker.doctor": ["জরুরি রোগী দেখতে যাচ্ছেন। প্রতিদিন।"],
    "sticker.plate": ["দশ বছর ধরে আবেদনকৃত।"],
    "batt.base": ["কোম্পানি বলে ১০০ কিমি, চলে মোড় পর্যন্ত।", "৭০ কেজি সীসা। পুরান হলে ভেতরের সীসা কোথায় যায়, জিজ্ঞেস করবেন না।"],
    "batt.lead5": ["সিটের নিচে জায়গা শেষ, পাঁচ নম্বরটা পায়ের কাছে দড়ি দিয়ে বাঁধা।", "ভারী হলে পিকআপ কম। নিউটনের সূত্র, চা-পানিতে এই মামলা ক্লোজ হয় না।"],
    "batt.lithium": ["সীসা নাই, বিবেক সাফ। লাইনটা অবশ্য এখনো চোরাই।", "চার্জ দেড় গুণ, ভরে অর্ধেক সময়ে। খালি হলে BMS কারেন্ট কেটে দেয়, তখন ঠেলুন।"]
};
function Nt(lt) {
    let {$: r, bn: z, clamp: A, damp: M, taka: T, sfx: g, DAY: L, setTime: G, POCKET: m, CAM: ht, PEOPLE: R, PLAYER: j, RENDERER: V, TRAFFIC: O, SPONSOR: I, FILM: J, FILM_ART: B, mkCanvas: ct, ANALYTICS: E, G: $, camPos: F, toggleMute: dt, BATT: ft, BOARD: pt, HOOD: mt, LED: Q, STICKER: ut, stick: gt, MONEY: yt, SLOTS: xt, P: c, HOME: Z, WANTED: u, WHATSNEW: _, ITEM: y, ALL: bt, NO_NAME: W, radio: vt} = lt;
    for (let t in H)
        y[t] && (y[t].line = H[t][0],
        y[t].sci = H[t][1]);
    let D = {
        board: {
            word: "বোর্ড",
            icon: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10.5h10M8.5 14h7"/>',
            view: {
                az: .3,
                el: .17,
                f: [0, 1.02, .8],
                w: 2.05,
                h: 2.15,
                sway: .16
            }
        },
        hood: {
            word: "হুড",
            icon: '<path d="M4 18v-6a8 8 0 0 1 16 0v6"/><path d="M2.5 18h19"/>',
            view: {
                az: .62,
                el: .68,
                f: [0, 1.12, .12],
                w: 2.6,
                h: 2.95,
                sway: .26
            }
        },
        led: {
            word: "বাতি",
            icon: '<path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 0-4 10.4c.9.9 1.2 1.6 1.3 2.6h5.4c.1-1 .4-1.7 1.3-2.6A6 6 0 0 0 12 3z"/>',
            view: {
                az: .82,
                el: .27,
                f: [0, 1, .15],
                w: 2.9,
                h: 2.4,
                sway: .3
            }
        },
        sticker: {
            word: "স্টিকার",
            icon: '<path d="M5 4h14v10l-6 6H5z"/><path d="M13 20v-6h6"/>',
            view: {
                az: .2,
                el: .2,
                f: [.2, 1.4, 1.07],
                w: 1.5,
                h: 1.05,
                sway: .1
            }
        },
        batt: {
            word: "পার্টস",
            icon: '<rect x="3" y="7" width="16" height="11" rx="2"/><path d="M21 11v3M7 5v2M15 5v2M10 10.5l-1.5 3h3l-1.5 3"/>',
            view: {
                az: 1.4,
                el: .1,
                f: [0, .62, .05],
                w: 3.5,
                h: 2.1,
                sway: .1
            }
        }
    }
      , wt = {
        az: .82,
        el: .32,
        f: [0, 1, .1],
        w: 4,
        h: 3.1,
        sway: 0
    }
      , kt = .1
      , Mt = t => bt.filter(e => e.slot === t).sort( (e, s) => e.price - s.price)
      , v = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : {
        matches: !1
    }
      , q = 50
      , tt = "dusk"
      , et = "music_garage"
      , st = .55
      , at = 66.207
      , K = Math.PI * 2
      , p = null
      , Tt = 168
      , Et = {
        base: 60,
        peacock: 96,
        boat: 170,
        plane: 96,
        tiger: 128
    };
    function zt(t, e, s, o) {
        let a = l => "#" + o[l % o.length].toString(16).padStart(6, "0");
        t.fillStyle = "#0b1424",
        t.fillRect(0, 0, e, s),
        t.fillStyle = "#1b2a44",
        t.beginPath(),
        t.moveTo(e * .2, s * .62),
        t.lineTo(e * .2, s * .36),
        t.quadraticCurveTo(e * .2, s * .08, e * .5, s * .08),
        t.quadraticCurveTo(e * .8, s * .08, e * .8, s * .36),
        t.lineTo(e * .8, s * .62),
        t.closePath(),
        t.fill(),
        t.fillStyle = "#26395a",
        t.fillRect(e * .24, s * .6, e * .52, s * .28);
        let i = (l, n, d) => {
            t.save();
            let f = a(d);
            t.shadowColor = f,
            t.shadowBlur = 12,
            t.fillStyle = f,
            t.beginPath(),
            t.arc(l, n, 4.6, 0, K),
            t.fill(),
            t.restore()
        }
        ;
        for (let l = 0; l <= 12; l++) {
            let n = Math.PI * (l / 12);
            i(e * .5 - Math.cos(n) * e * .3, s * .36 - Math.sin(n) * s * .28, l)
        }
        let h = 0;
        for (let l = 0; l <= 8; l++)
            i(e * .24 + l * e * .065, s * .6, h++);
        for (let l = 1; l <= 3; l++)
            i(e * .76, s * .6 + l * s * .07, h++);
        for (let l = 7; l >= 0; l--)
            i(e * .24 + l * e * .065, s * .88, h++);
        for (let l = 2; l >= 1; l--)
            i(e * .24, s * .6 + l * s * .07 + s * .035, h++)
    }
    function it(t) {
        let e = t.slot === "board" ? 344 : 220
          , s = Tt
          , o = ct(e, s)
          , a = o.getContext("2d");
        if (t.slot === "batt")
            ft[t.key](a, e, s);
        else if (t.slot === "board") {
            let i = Math.max(e / 1075, s / 512);
            a.translate((e - 1075 * i) / 2, (s - 512 * i) / 2),
            a.scale(i, i),
            t.key === "base" ? B.board(a, 1075, 512) : pt[t.key](a, 1075, 512, u.myName() || W)
        } else if (t.slot === "hood") {
            let i = e / 512;
            a.scale(i, i),
            a.translate(0, -Et[t.key]),
            t.key === "base" ? B.canopy(a, 512, 512) : mt[t.key](a, 512, 676)
        } else if (t.slot === "led")
            zt(a, e, s, t.key === "base" ? Q.base : Q[t.key]);
        else {
            a.fillStyle = "#0d6b46",
            a.fillRect(0, 0, e, s);
            let i = 1.02;
            a.translate(e / 2, s / 2 + 6),
            a.scale(i, i),
            a.translate(-758, -100),
            B.poster(a, 856, 512),
            t.key !== "base" && gt(a, 856, 512, ut[t.key])
        }
        return o
    }
    let Lt = [{
        k: t => Math.round(t.cap * 100),
        say: t => `চার্জ ${z(t)}%`,
        icon: '<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>'
    }, {
        k: t => Math.round(t.fill * 100),
        say: t => `ফাস্ট চার্জ ${z(t / 100)}×`,
        icon: '<path d="M9 2v5M15 2v5M6 7h12v3a6 6 0 0 1-12 0zM12 16v6"/>',
        only: !0
    }, {
        k: t => Math.round(t.top * 100),
        say: t => `স্পিড ${z(t)}%`,
        icon: '<path d="M5 6l6 6-6 6M12 6l6 6-6 6"/>'
    }, {
        k: t => Math.round(t.acc * 100),
        say: t => `পিকআপ ${z(t)}%`,
        icon: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 17 4-5"/>'
    }, {
        k: t => Math.round(t.pedal * 100),
        say: t => `খালিতে ${z(t)}%`,
        icon: '<rect x="2.5" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3M6 12h2"/>',
        only: !0
    }]
      , Y = {
        cap: 1,
        fill: 1,
        acc: 1,
        top: 1,
        pedal: 1
    };
    function nt(t) {
        let[e,...s] = Lt
          , o = n => n.k(t) === n.k(Y)
          , a = n => n.k(t) < n.k(Y)
          , i = s.filter(n => !o(n))
          , h = [...i.filter(a), ...i.filter(n => !a(n))].slice(0, 2);
        return [e, ...s.filter(n => h.includes(n)), ...s.filter(n => o(n) && !n.only)].slice(0, 3).map(n => {
            let d = n.k(t)
              , f = Math.sign(d - n.k(Y));
            return {
                text: n.say(d),
                icon: n.icon,
                cls: f > 0 ? "up" : f < 0 ? "down" : "",
                more: f > 0
            }
        }
        )
    }
    return {
        wire() {
            r("#gBack").addEventListener("click", () => this.close()),
            r("#gMute").addEventListener("click", dt),
            r("#gListen").addEventListener("click", () => this.listen(!this.listening)),
            r("#gBuy").addEventListener("click", () => this.act()),
            r("#gName").addEventListener("submit", s => {
                s.preventDefault(),
                this.sendName()
            }
            ),
            r("#gNameIn").addEventListener("keydown", s => {
                s.key === "Escape" && (s.preventDefault(),
                this.renaming = !1,
                this.paint(),
                r("#gBuy").focus({
                    preventScroll: !0
                }))
            }
            ),
            r("#gItems").addEventListener("click", s => {
                let o = s.target.closest(".g-card");
                o && this.choose(o.dataset.id)
            }
            ),
            r("#gTabs").addEventListener("click", s => {
                let o = s.target.closest(".g-tab");
                o && this.showSlot(o.dataset.slot)
            }
            ),
            r("#rdTv").addEventListener("click", () => {
                (!p || !p.at) && (this.radioTap = !0)
            }
            ),
            r("#gLine").addEventListener("click", s => {
                s.target.id === "gRename" && (this.renaming = !0,
                this.paint(),
                r("#gNameIn").focus())
            }
            );
            let t = r("#gStage");
            t.addEventListener("pointerdown", s => {
                this.held = {
                    id: s.pointerId,
                    x: s.clientX,
                    y: s.clientY,
                    t: performance.now()
                },
                this.cam.spin = 0,
                t.classList.add("held");
                try {
                    t.setPointerCapture(s.pointerId)
                } catch {}
            }
            ),
            t.addEventListener("pointermove", s => {
                let o = this.held;
                if (!o || o.id !== s.pointerId)
                    return;
                let a = s.clientX - o.x
                  , i = s.clientY - o.y
                  , h = performance.now()
                  , l = Math.max(.008, (h - o.t) / 1e3);
                this.cam.uAz -= a * .007,
                this.cam.uEl = A(this.cam.uEl + i * .004, -.5, .7),
                this.cam.spin = -a * .007 / l,
                o.x = s.clientX,
                o.y = s.clientY,
                o.t = h
            }
            );
            let e = s => {
                this.held && this.held.id === s.pointerId && (performance.now() - this.held.t > 90 && (this.cam.spin = 0),
                this.held = null,
                t.classList.remove("held"))
            }
            ;
            t.addEventListener("pointerup", e),
            t.addEventListener("pointercancel", e),
            addEventListener("resize", () => {
                this.on && this.measure()
            }
            )
        },
        open() {
            if (!this.live || this.on || $.state !== "menu")
                return;
            g.init(),
            g.musicOn(et, st, at),
            this.on = !0,
            this.leaving = 0,
            this.partyT = 0,
            this.renaming = !1,
            this.held = null,
            this.tried.clear(),
            this.radioUp(),
            this.look = {
                ...this.wear
            },
            this.shown = m.taka;
            let t = y[this.wish]
              , e = this.goal();
            t && !this.owns(t.id) && this.offered(t) ? (this.slot = t.slot,
            this.look[t.slot] = t.id) : this.slot = e && m.has(e.price) ? e.slot : "board";
            for (let n of O.list)
                Math.hypot(n.x - c.x, n.z - c.z) < 16 && O.remove(n);
            O.list = O.list.filter(n => !n.dead);
            for (let n of R.list)
                (n.mode === "walk" || n.mode === "stand") && !n.chunkOwned && Math.hypot(n.x - c.x, n.z - c.z) < 8 && (n.dead = !0);
            R.list = R.list.filter(n => !n.dead),
            this.time = "",
            !L.pinned && L.name !== tt && (this.time = L.name,
            G(tt));
            let s = this.cam
              , o = F.x - c.x
              , a = F.z - c.z
              , i = F.y - 1.2
              , h = Math.hypot(o, a, i) || 1;
            s.az = Math.atan2(o * c.rx + a * c.rz, -(o * c.fx + a * c.fz)),
            s.d = h,
            s.el = Math.asin(A(i / h, -1, 1)),
            s.near = 1,
            s.f = [0, 1.2, 0],
            s.uAz = 0,
            s.uEl = 0,
            s.spin = 0,
            s.t = 0,
            J.own = !!I.slots.auto,
            this.dress(),
            r("#menu").hidden = !0,
            r("#garage").hidden = !1,
            this.tabs(),
            this.cards(),
            this.paint(),
            this.measure(),
            this.opened && this.opened(),
            _.tap("gTab-" + this.slot),
            this.ctr.x = this.vp.cx,
            this.ctr.y = this.vp.cy;
            let l = r("#gTip");
            l.hidden = this.tipped,
            this.tipped = !0,
            r("#gBack").focus({
                preventScroll: !0
            }),
            E.event("garage", {
                action: "open",
                taka: m.taka
            })
        },
        listen(t) {
            if (!this.on || t === this.listening)
                return;
            this.listening = t,
            this.held = null,
            t || (this.cam.uAz = 0,
            this.cam.uEl = 0,
            this.cam.spin = 0),
            r("#garage").classList.toggle("listen", t),
            r("#garage").classList.add("drawn"),
            r(".g-sheet").inert = t;
            let e = r("#gListen");
            e.setAttribute("aria-expanded", String(!t)),
            e.querySelector("b").textContent = t ? "গ্যারেজ" : "শুধু গান",
            e.setAttribute("aria-label", t ? "গ্যারেজের কার্ড ফিরিয়ে আনুন" : "কার্ড সরিয়ে শুধু গান শুনুন"),
            t && (p && p.at ? p.air || (p.cur ? p.play() : p.begin()) : this.radioTap = !0),
            this.measure(),
            e.focus({
                preventScroll: !0
            }),
            E.event("garage", {
                action: t ? "listen" : "cards"
            })
        },
        close() {
            this.on && (this.listen(!1),
            r("#garage").classList.remove("drawn"),
            this.on = !1,
            this.leaving = .7,
            this.held = null,
            g.musicOff(),
            p && p.unmount(),
            this.radioTap = !1,
            this.look = {
                ...this.wear
            },
            J.own = !1,
            this.dress(),
            this.time && G(this.time),
            r("#garage").hidden = !0,
            r("#gFx").textContent = "",
            r("#menu").hidden = !1,
            this.arts.clear(),
            r("#gItems").textContent = "",
            $.menuRecord(),
            r("#garageBtn").focus({
                preventScroll: !0
            }),
            this.left && this.left())
        },
        radioUp() {
            let t = () => {
                !this.on || !p || (p.mount({
                    set: r("#gTv"),
                    screen: r("#rdScreen"),
                    panel: r("#gRadio"),
                    list: r("#rdList"),
                    muted: () => g.muted,
                    event: e => E.event("radio", e),
                    air: e => {
                        this.on && (e ? g.musicOff() : g.musicOn(et, st, at))
                    }
                    ,
                    changed: () => {
                        this.on && this.measure()
                    }
                }),
                this.radioTap && (this.radioTap = !1,
                p.begin()))
            }
            ;
            if (p) {
                t();
                return
            }
            this.radioFile || (this.radioFile = vt().then(e => {
                p = e.RADIO,
                window.__at && (window.__at.RADIO = p,
                window.__at.RADIO_STATIONS = e.RADIO_STATIONS)
            }
            ).catch(e => {
                this.radioFile = null,
                console.warn("radio: not loaded", e)
            }
            )),
            this.radioFile.then(t)
        },
        tabs() {
            r("#gTabs").innerHTML = xt.map(t => `<button class="g-tab" id="gTab-${t}" type="button" role="tab" data-slot="${t}"><svg viewBox="0 0 24 24" aria-hidden="true">${D[t].icon}</svg><span>${D[t].word}</span></button>`).join(""),
            _.paint()
        },
        showSlot(t) {
            this.slot !== t && (this.slot = t,
            this.renaming = !1,
            this.cam.uAz = 0,
            this.cam.uEl = 0,
            this.cam.spin = 0,
            _.tap("gTab-" + t),
            this.cards(),
            this.paint(),
            this.measure())
        },
        cards() {
            let t = r("#gItems");
            t.dataset.slot = this.slot,
            t.textContent = "";
            let e = 0;
            for (let s of Mt(this.slot)) {
                if (!this.offered(s))
                    continue;
                let o = document.createElement("button");
                o.type = "button",
                o.className = "g-card",
                o.dataset.id = s.id,
                o.style.setProperty("--i", e++);
                let a = document.createElement("span");
                a.className = "g-art",
                this.arts.has(s.id) || this.arts.set(s.id, it(s)),
                a.appendChild(this.arts.get(s.id));
                let i = document.createElement("span");
                i.className = "g-nm",
                i.textContent = this.cardName(s);
                let h = document.createElement("span");
                h.className = "g-tag",
                o.append(a, i, h),
                t.appendChild(o)
            }
            this.reveal(!0)
        },
        reveal(t) {
            let e = r("#gItems")
              , s = e.querySelector(`[data-id="${this.look[this.slot]}"]`);
            s && e.scrollTo({
                left: s.offsetLeft - (e.clientWidth - s.offsetWidth) / 2,
                top: s.offsetTop - (e.clientHeight - s.offsetHeight) / 2,
                behavior: t || v.matches ? "auto" : "smooth"
            })
        },
        cardName(t) {
            return t.named ? `${u.myName() || W} পরিবহন` : t.name
        },
        present(t) {
            let e = y[t];
            return !e || !e.price ? null : {
                id: t,
                slot: e.slot,
                name: this.cardName(e),
                line: e.line,
                art: it(e),
                chips: e.kit ? nt(e.kit) : []
            }
        },
        paint() {
            r("#gTaka").textContent = T(this.shown);
            for (let a of r("#gTabs").children) {
                let i = a.dataset.slot === this.slot;
                a.classList.toggle("on", i),
                a.setAttribute("aria-selected", i ? "true" : "false")
            }
            for (let a of r("#gItems").children) {
                let i = y[a.dataset.id]
                  , h = this.owns(i.id)
                  , l = this.wear[i.slot] === i.id
                  , n = a.querySelector(".g-tag");
                a.classList.toggle("on", l),
                a.setAttribute("aria-pressed", this.look[i.slot] === i.id ? "true" : "false"),
                n.className = "g-tag " + (l ? "worn" : h ? "own" : "price"),
                n.textContent = l ? "লাগানো" : i.price ? h ? "আপনার" : T(i.price) : "আসল",
                h || n.style.setProperty("--p", Math.min(100, m.taka / i.price * 100).toFixed(0) + "%"),
                a.setAttribute("aria-label", `${this.cardName(i)}, ${l ? "লাগানো আছে" : h ? "আপনার" : T(i.price)}`)
            }
            let t = y[this.look[this.slot]]
              , e = r("#gLine")
              , s = t.named && u.on
              , o = r("#gSpec");
            if (e.textContent = t.line,
            o.hidden = !t.kit,
            o.textContent = "",
            t.kit) {
                for (let i of nt(t.kit)) {
                    let h = document.createElement("b");
                    h.className = "g-chip" + (i.cls ? " " + i.cls : "") + (i.more ? " more" : ""),
                    h.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${i.icon}</svg>`,
                    h.append(i.text),
                    o.appendChild(h)
                }
                let a = document.createElement("small");
                a.className = "g-sci",
                a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.3-.6-.6-2.3z"/></svg>',
                a.append(t.sci),
                e.appendChild(a)
            }
            if (s && u.myName() && !this.renaming) {
                let a = document.createElement("button");
                a.type = "button",
                a.id = "gRename",
                a.className = "g-rename",
                a.textContent = "নাম বদলান",
                e.append(" ", a)
            }
            I.slots.auto && (this.slot === "board" && I.slots.auto.board || this.slot === "sticker" && I.slots.auto.panel) && e.append(" এখন অটোর পেছনে বিজ্ঞাপন চলছে: রাস্তায় এটা দেখা যাবে বিজ্ঞাপন শেষ হলে।"),
            this.paintAct(t)
        },
        paintAct(t) {
            let e = r("#gBuy")
              , s = r("#gName")
              , [o,a] = e.children
              , i = this.owns(t.id)
              , h = this.wear[t.slot] === t.id
              , l = t.named && u.on && (this.renaming || !u.myName());
            if (s.hidden = !l,
            e.hidden = l,
            l) {
                this.renaming && !r("#gNameIn").value && (r("#gNameIn").value = u.myName());
                return
            }
            let n = ""
              , d = ""
              , f = "";
            h ? (n = "worn",
            d = "লাগানো আছে ✓") : i ? d = "লাগান" : m.has(t.price) ? d = `কিনুন · ${T(t.price)}` : (n = "short",
            d = `আর ${T(t.price - m.taka)} লাগবে`,
            f = "সবুজ দাগে যাত্রী নামান, ভাড়া জমবে পকেটে",
            e.style.setProperty("--p", (m.taka / t.price).toFixed(3))),
            e.className = "cta g-buy" + (n ? " " + n : ""),
            o.textContent = d,
            a.textContent = f,
            a.hidden = !f,
            e.setAttribute("aria-disabled", n ? "true" : "false")
        },
        choose(t) {
            let e = y[t];
            e && (this.renaming = !1,
            this.look[e.slot] !== t && !v.matches && r("#gSpark").animate([{
                opacity: .6,
                transform: "translate(-50%, -50%) scale(.7)"
            }, {
                opacity: 0,
                transform: "translate(-50%, -50%) scale(1.3)"
            }], {
                duration: 340,
                easing: "ease-out"
            }),
            this.look[e.slot] = t,
            this.dress(),
            e.kit && e.key !== "base" && (this.partyT = Math.max(this.partyT, .9)),
            this.cam.uAz = 0,
            this.cam.uEl = 0,
            this.cam.spin = 0,
            this.reveal(),
            !this.owns(t) && this.wish !== t && (this.wish = t,
            this.save()),
            this.tried.has(t) || (this.tried.add(t),
            E.event("garage", {
                action: "try",
                item: t,
                price: e.price
            })),
            this.paint(),
            e.kit && this.measure())
        },
        act() {
            let t = y[this.look[this.slot]]
              , e = r("#gBuy");
            if (this.wear[t.slot] !== t.id) {
                if (this.owns(t.id)) {
                    this.wear[t.slot] = t.id,
                    this.install(),
                    this.save(),
                    this.paint(),
                    E.event("garage", {
                        action: "wear",
                        item: t.id
                    }),
                    v.matches || e.animate([{
                        transform: "scale(.97)"
                    }, {
                        transform: "none"
                    }], {
                        duration: 160,
                        easing: "ease-out"
                    }),
                    g.coin(0),
                    this.partyT = .8;
                    return
                }
                if (!yt.buy(t.id)) {
                    v.matches || e.animate([{
                        transform: "translateX(-5px)"
                    }, {
                        transform: "translateX(5px)"
                    }, {
                        transform: "translateX(-3px)"
                    }, {
                        transform: "none"
                    }], {
                        duration: 240
                    });
                    return
                }
                this.own.add(t.id),
                this.wear[t.slot] = t.id,
                this.install(),
                this.wish === t.id && (this.wish = ""),
                this.save(),
                this.paint(),
                E.event("garage", {
                    action: "buy",
                    item: t.id,
                    price: t.price
                }),
                this.celebrate()
            }
        },
        celebrate() {
            this.partyT = 2.4;
            let t = r("#gFx")
              , e = this.vp
              , s = document.createElement("b");
            if (s.className = "g-stamp",
            s.textContent = "ঝাক্কাস!",
            s.style.left = e.cx + "px",
            s.style.top = e.cy + "px",
            v.matches) {
                g.coin(0),
                t.appendChild(s),
                s.animate([{
                    opacity: 1
                }, {
                    opacity: 1,
                    offset: .8
                }, {
                    opacity: 0
                }], {
                    duration: 1500
                }).onfinish = () => s.remove();
                return
            }
            let o = r("#gPurse").getBoundingClientRect()
              , a = o.left + 16
              , i = o.top + o.height / 2
              , h = 7;
            for (let l = 0; l < h; l++) {
                let n = document.createElement("i");
                n.className = "coin",
                n.textContent = "৳",
                t.appendChild(n);
                let d = Math.min(i, e.cy) - 30 - l * 8;
                n.animate([{
                    transform: `translate(${a}px, ${i}px) scale(.7)`,
                    opacity: 0
                }, {
                    transform: `translate(${(a + e.cx) / 2 + (l - 3) * 10}px, ${d}px) scale(1.1)`,
                    opacity: 1,
                    offset: .5
                }, {
                    transform: `translate(${e.cx + (l - 3) * 6}px, ${e.cy}px) scale(.5)`,
                    opacity: .9
                }], {
                    duration: 620,
                    delay: l * 60,
                    easing: "cubic-bezier(.3, .1, .4, 1)",
                    fill: "backwards"
                }).onfinish = () => {
                    n.remove(),
                    g.coin(l),
                    l === h - 1 && this.on && this.burst(t, e, s)
                }
            }
            r("#gPurse").animate([{
                transform: "scale(1.18)"
            }, {
                transform: "none"
            }], {
                duration: 420,
                easing: "cubic-bezier(.2, 1.8, .4, 1)"
            })
        },
        burst(t, e, s) {
            t.appendChild(s),
            s.animate([{
                transform: "translate(-50%, -50%) rotate(-7deg) scale(.4)",
                opacity: 0
            }, {
                transform: "translate(-50%, -50%) rotate(-7deg) scale(1.2)",
                opacity: 1,
                offset: .14
            }, {
                transform: "translate(-50%, -50%) rotate(-7deg) scale(1)",
                opacity: 1,
                offset: .24
            }, {
                transform: "translate(-50%, -50%) rotate(-7deg) scale(1)",
                opacity: 1,
                offset: .82
            }, {
                transform: "translate(-50%, -70%) rotate(-7deg) scale(1)",
                opacity: 0
            }], {
                duration: 1500,
                easing: "ease-out"
            }).onfinish = () => s.remove();
            let o = ["#ff3fa4", "#2ee6ff", "#ffcb1f", "#4dff95", "#ffffff"];
            for (let a = 0; a < 30; a++) {
                let i = document.createElement("i");
                i.className = "g-bit",
                i.style.background = o[a % o.length],
                t.appendChild(i);
                let h = a * 2.39996
                  , l = 70 + a * 37 % 110
                  , n = Math.cos(h) * l
                  , d = Math.sin(h) * l * .8 - 30
                  , f = e.cx
                  , x = e.cy;
                i.animate([{
                    transform: `translate(${f}px, ${x}px) rotate(0deg) scale(.4)`,
                    opacity: 1
                }, {
                    transform: `translate(${f + n}px, ${x + d}px) rotate(${180 + a * 40}deg) scale(1)`,
                    opacity: 1,
                    offset: .45
                }, {
                    transform: `translate(${f + n * 1.2}px, ${x + d + 120}px) rotate(${360 + a * 60}deg) scale(.7)`,
                    opacity: 0
                }], {
                    duration: 1100 + a % 5 * 90,
                    easing: "cubic-bezier(.2, .7, .4, 1)"
                }).onfinish = () => i.remove()
            }
        },
        async sendName() {
            if (this.sending)
                return;
            let t = r("#gNameIn")
              , e = r("#gNameGo")
              , s = r("#gLine");
            this.sending = !0,
            e.disabled = !0,
            s.textContent = u.nameSay("busy");
            let o = await u.sendName(t.value.trim());
            if (this.sending = !1,
            e.disabled = !1,
            !o.ok) {
                s.textContent = o.error === "device" ? "আগে একটা রান খেলে আসুন, তারপর নাম দিন।" : u.nameSay(o.error),
                t.focus();
                return
            }
            u.named(o.name, "garage"),
            this.renaming = !1,
            t.value = "",
            this.on && (this.arts.delete("board.name"),
            this.look.board === "board.name" && (this.painted.board = "",
            this.dress()),
            this.slot === "board" && this.cards(),
            this.paint(),
            r("#gBuy").focus({
                preventScroll: !0
            }))
        },
        measure() {
            let t = innerWidth
              , e = innerHeight
              , s = document.querySelector(".g-sheet")
              , o = s.offsetLeft > 40
              , a = o && !this.listening ? s.offsetLeft : t
              , i = o || this.listening ? e : s.offsetTop
              , h = r("#garage")
              , l = r("#gTv")
              , n = p ? p.box() : null;
            h.style.setProperty("--stw", a + "px"),
            h.style.setProperty("--sth", i + "px"),
            h.style.setProperty("--tvb", l.offsetTop + l.offsetHeight + "px");
            let d = 0
              , f = 0;
            if (n && this.listening)
                f = Math.max(0, n.b - 22);
            else if (n) {
                let N = Math.min(a, i - n.b)
                  , C = Math.min(a - n.r, i);
                Math.max(N, C) >= 60 && (N >= C ? f = Math.max(0, n.b - 22) : d = n.r)
            }
            let x = a - d
              , w = i - f;
            this.vp = {
                W: t,
                H: e,
                vw: x,
                vh: w,
                cx: d + x / 2,
                cy: f + w * (o ? .52 : .54)
            };
            let k = r("#gStage").style;
            k.setProperty("--gx", (this.vp.cx / t * 100).toFixed(1) + "%"),
            k.setProperty("--gy", (this.vp.cy / e * 100).toFixed(1) + "%"),
            r("#gTip").style.setProperty("--tx", this.vp.cx + "px");
            let S = r("#gSpark").style;
            S.left = this.vp.cx + "px",
            S.top = this.vp.cy + "px"
        },
        fit(t, e) {
            let s = this.vp
              , o = 2 * Math.tan(q * Math.PI / 360);
            return Math.max(t / (o * s.vw / s.H), e / (o * s.vh / s.H)) * 1.08
        },
        aim(t, e, s, o) {
            let a = this.cam, i = this.listening ? wt : D[this.slot].view, h = 1 - Math.exp(-4.5 * s), l, n, d, f;
            if (this.on)
                a.t += s,
                this.held || (a.uAz += (a.spin + (this.listening && !v.matches ? kt : 0)) * s,
                a.spin *= Math.exp(-3.5 * s)),
                l = i.az + a.uAz + (v.matches ? 0 : Math.sin(a.t * .42) * i.sway),
                n = A(i.el + a.uEl, .05, 1.3),
                d = this.fit(i.w, i.h) * (1 - .1 * Math.min(1, this.partyT)),
                f = i.f;
            else {
                let b = t.x - c.x
                  , U = t.z - c.z
                  , rt = t.y - 1.2;
                l = Math.atan2(b * c.rx + U * c.rz, -(b * c.fx + U * c.fz)),
                d = Math.hypot(b, U, rt) || 1,
                n = Math.asin(A(rt / d, -1, 1)),
                f = [0, 1.2, 0]
            }
            let x = l - a.az;
            a.az += (x - K * Math.round(x / K)) * h,
            a.el += (n - a.el) * h,
            a.d += (d - a.d) * h;
            for (let b = 0; b < 3; b++)
                a.f[b] += (f[b] - a.f[b]) * h;
            let w = c.x + c.rx * a.f[0] - c.fx * a.f[2]
              , k = c.z + c.rz * a.f[0] - c.fz * a.f[2]
              , S = Math.cos(a.az)
              , N = Math.sin(a.az)
              , C = -c.fx * S + c.rx * N
              , ot = -c.fz * S + c.rz * N
              , P = Math.cos(a.el)
              , St = Math.sin(a.el);
            this.on ? a.near = M(a.near, $.viewClear(w + C * a.d * P, k + ot * a.d * P, w, k) ? 1 : .7, 2.5, s) : a.near = M(a.near, 1, 4, s);
            let X = a.d * a.near;
            return e.set(w, a.f[1], k),
            t.set(w + C * X * P, a.f[1] + X * St, k + ot * X * P),
            this.on ? q : o
        },
        tick(t) {
            this.partyT > 0 && (this.partyT = Math.max(0, this.partyT - t)),
            j.ledT.value += t * (this.partyT > 0 ? 9 : 2.2),
            p && p.tick(),
            j.ring.material.opacity = .46 + .1 * Math.sin(this.cam.t * 1.6),
            V.toneMappingExposure = M(V.toneMappingExposure, L.cur.exposure * L.cur.lift, 3, t),
            this.shown !== m.taka && (this.shown = this.shown > m.taka ? Math.max(m.taka, this.shown - Math.max(1, Math.ceil((this.shown - m.taka) * t * 4))) : m.taka,
            r("#gTaka").textContent = T(this.shown))
        },
        lens(t) {
            if (this.leaving > 0 && (this.leaving -= t,
            $.state !== "menu" && (this.leaving = 0)),
            !this.on && !this.lensK)
                return;
            if (this.lensK = M(this.lensK, this.on ? 1 : 0, 7, t),
            !this.on && this.lensK < .01) {
                this.lensK = 0,
                Z.on = !1;
                return
            }
            let e = this.vp
              , s = this.lensK
              , o = Z.off
              , a = this.ctr;
            a.x = M(a.x, e.cx, 9, t),
            a.y = M(a.y, e.cy, 9, t),
            ht.setViewOffset(e.W, e.H, o.x + (e.W / 2 - a.x - o.x) * s, o.y + (e.H / 2 - a.y - o.y) * s, e.W, e.H)
        }
    }
}
export {Nt as SHOWROOM};
