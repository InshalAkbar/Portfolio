/* =========================================================
   PROJECTS PAGE
   - Cinematic scroll timeline (camera moves + chapters), inspired by Cinematic3DScroll
   - 3D orbit + "Surprise Me" spin (same logic as Fan Hub Plus orbit)
   - filter counter
   ========================================================= */
(function () {
    "use strict";

    /* ---------- filter counter ---------- */
    var countEl = document.getElementById("filterCount");
    function updateCount() {
        if (!countEl) return;
        countEl.textContent = document.querySelectorAll("#allProjectsContainer .project-card-wrapper:not(.hide-project)").length;
    }
    document.querySelectorAll(".filter-btn").forEach(function (b) { b.addEventListener("click", function () { setTimeout(updateCount, 0); }); });
    updateCount();

    /* ---------- orbit ---------- */
    var section = document.getElementById("cine");
    var stage = document.getElementById("orbitStage");
    var ring = document.getElementById("orbitRing");
    var shuffle = document.getElementById("orbitShuffle");
    var hint = document.getElementById("orbitHint");
    var list = window.projectList || [];
    if (!section || !stage || !ring || !list.length) return;

    var N = list.length;
    var STEP = 360 / N;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    stage.style.setProperty("--step", STEP + "deg");
    function setRadius() {
        var cw = parseFloat(getComputedStyle(stage).getPropertyValue("--cw")) || 250;
        stage.style.setProperty("--radius", Math.round((cw * 1.1) / (2 * Math.tan(Math.PI / N))) + "px");
    }
    setRadius();

    ring.innerHTML = list.map(function (p, i) {
        return '<div class="orbit-card" style="--i:' + i + '" data-key="' + p.key + '" role="button" tabindex="0" aria-label="' + p.title.replace(/"/g, "&quot;") + '">' +
            '<div class="orbit-card__inner">' +
            '<img src="' + p.image + '" alt="" loading="lazy" draggable="false" decoding="async">' +
            '<span class="orbit-card__type ' + (p.kind === "fullstack" ? "is-fullstack" : "") + '">' + (p.kind === "fullstack" ? "Full Stack" : "Frontend") + '</span>' +
            '<span class="orbit-card__label">' + p.title + '</span>' +
            '</div></div>';
    }).join("");
    var cards = Array.prototype.slice.call(ring.querySelectorAll(".orbit-card"));

    /* ---------- easing (cubic-bezier, same curves as the tutorial's CustomEase) ---------- */
    function bezier(x1, y1, x2, y2) {
        function cx(t) { return 3 * x1 * t * (1 - t) * (1 - t) + 3 * x2 * t * t * (1 - t) + t * t * t; }
        function cy(t) { return 3 * y1 * t * (1 - t) * (1 - t) + 3 * y2 * t * t * (1 - t) + t * t * t; }
        return function (x) {
            if (x <= 0) return 0; if (x >= 1) return 1;
            var lo = 0, hi = 1, t = x;
            for (var i = 0; i < 18; i++) { var v = cx(t); if (Math.abs(v - x) < 1e-4) break; if (v < x) lo = t; else hi = t; t = (lo + hi) / 2; }
            return cy(t);
        };
    }
    var E = {
        silk: bezier(.45, .05, .55, .95), smooth: bezier(.25, .1, .25, 1), flow: bezier(.33, 0, .2, 1),
        linear: bezier(.4, 0, .6, 1), inOut: function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    };

    /* camera keyframes  [zoom(px), lift(px), tilt(deg), pan(px)] – durations 1,1,2,3.5,1 like the tutorial */
    var R = parseFloat(getComputedStyle(stage).getPropertyValue("--radius")) || 420;
    function shots() {
        R = parseFloat(stage.style.getPropertyValue("--radius")) || 420;
        var narrow = window.innerWidth < 768;
        return [
            { to: [0, 0, 0, 0], d: 1, e: E.silk },
            { to: [90, 34, 15, 0], d: 1, e: E.flow },
            { to: [R * .45, 12, 7, narrow ? 40 : 120], d: 2, e: E.linear },
            { to: [R * (narrow ? .62 : .8), 0, 0, narrow ? 10 : 30], d: 3.5, e: E.inOut },
            { to: [0, -12, -8, narrow ? -40 : -150], d: 1, e: E.smooth }
        ];
    }
    var SHOTS = shots();
    var TOTAL = SHOTS.reduce(function (a, s) { return a + s.d; }, 0);
    function camera(p) {
        var t = p * TOTAL, acc = 0, prev = [0, 0, 0, 0];
        for (var i = 0; i < SHOTS.length; i++) {
            var s = SHOTS[i];
            if (t <= acc + s.d || i === SHOTS.length - 1) {
                var u = s.e(Math.min(1, Math.max(0, (t - acc) / s.d)));
                return prev.map(function (v, k) { return v + (s.to[k] - v) * u; });
            }
            acc += s.d; prev = s.to;
        }
        return prev;
    }

    /* ---------- chapters (fade in / hold / fade out, 20% each) ---------- */
    var chapters = Array.prototype.slice.call(document.querySelectorAll(".cine-chapter"));
    function paintChapters(p) {
        var seg = 1 / chapters.length;
        chapters.forEach(function (el, i) {
            var u = (p - i * seg) / seg, o = 0;
            if (u >= 0 && u <= 1) {
                if (i === 0 && u < .2) o = 1;
                else if (u < .2) o = E.smooth(u / .2);
                else if (u > .8 && i !== chapters.length - 1) o = E.smooth((1 - u) / .2);
                else if (u > .88 && i === chapters.length - 1) o = E.smooth((1 - u) / .12);
                else o = 1;
            }
            el.style.opacity = o.toFixed(3);
            el.style.transform = "translateY(" + ((1 - o) * 18).toFixed(1) + "px)";
        });
    }

    /* ---------- state ---------- */
    var st = { p: 0, ps: 0, extra: 0, scrollRot: 0, playing: false, sp: 0, rot0: 0, rot1: 0, picked: 0,
               dragging: false, hover: false, dragX: 0, dragRot: 0, dragMoved: 0, op: 0 };
    var SURPRISE_SECONDS = reduce ? 2.2 : 7.5;        // length of the Surprise Me cinematic
    var ROT_EASE = bezier(.4, .02, .2, 1);              // fast spin that glides to a stop on the chosen card
    var blockers = ["wheel", "touchmove", "keydown"];
    function stopEvent(e) { if (e.type === "keydown" && ["Escape", "Tab"].indexOf(e.key) !== -1) return; e.preventDefault(); }
    function lockScroll() { blockers.forEach(function (n) { window.addEventListener(n, stopEvent, { passive: false }); }); }
    function unlockScroll() { blockers.forEach(function (n) { window.removeEventListener(n, stopEvent); }); }
    var AUTO = reduce ? 0 : 4.2;                     // deg / second idle rotation
    var progressEl = document.getElementById("cineProgress");
    var scrollHint = document.getElementById("cineScroll");
    var canvas = document.getElementById("cineLines");
    var ctx = canvas ? canvas.getContext("2d") : null;
    var cw = 0, ch = 0;
    function resizeCanvas() {
        if (!canvas) return;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        cw = canvas.clientWidth; ch = canvas.clientHeight;
        canvas.width = cw * dpr; canvas.height = ch * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();

    /* light particle arcs around the orbit – brighter while it spins (rotational inertia) */
    var arcs = [];
    for (var a = 0; a < 16; a++) arcs.push({ ang: Math.random() * 6.28, span: .5 + Math.random() * 1.1, y: (Math.random() - .5) * 1.5, r: .92 + Math.random() * .3, sp: .6 + Math.random() * 1.2 });

    function readScroll() { return 0; }      // scrolling no longer drives the animation – only Surprise Me does

    var last = performance.now(), lastTotal = 0, rafId = null, inView = true;
    function frame(now) {
        var dt = Math.min(64, now - last) / 1000; last = now;

        st.p = readScroll();
        st.ps += (st.p - st.ps) * Math.min(1, dt * 5.5);           // smoothing (like ScrollSmoother)
        st.scrollRot = st.ps * 1080;

        var pp = st.ps, total, cam;

        if (st.playing) {
            /* Surprise Me = the same cinematic timeline as the scroll animation, played automatically */
            st.sp = Math.min(1, st.sp + dt / SURPRISE_SECONDS);
            var r = ROT_EASE(st.sp);
            total = st.rot0 + (st.rot1 - st.rot0) * r;                 // 3+ full turns, lands on the chosen card
            cam = camera(st.sp);
            var settle = E.smooth(Math.min(1, Math.max(0, (st.sp - .86) / .14)));   // camera glides back to the front
            cam = cam.map(function (v) { return v * (1 - settle); });
            pp = st.sp;
            if (st.sp >= 1) {
                st.playing = false;
                st.extra = total - st.scrollRot;                        // hand the rotation back to normal mode
                unlockScroll();
                onSpinEnd();
            }
        } else {
            if (!st.dragging && !st.hover) st.extra -= AUTO * dt;
            total = st.scrollRot + st.extra;
            cam = camera(st.ps);
        }

        ring.style.transform = "translate3d(" + cam[3].toFixed(1) + "px," + cam[1].toFixed(1) + "px," + cam[0].toFixed(1) + "px) rotateX(" + cam[2].toFixed(2) + "deg) rotateY(" + total.toFixed(2) + "deg)";
        ring.style.opacity = (!st.playing && st.ps > .93) ? Math.max(0, 1 - (st.ps - .93) / .07).toFixed(3) : 1;

        paintChapters(pp);
        if (progressEl) progressEl.style.width = (pp * 100).toFixed(1) + "%";
        if (scrollHint) scrollHint.style.opacity = pp > .03 ? 0 : 1;

        /* particles */
        var vel = total - lastTotal; lastTotal = total;
        var speed = Math.abs(vel);
        st.op += ((speed > .02 ? Math.min(speed * .55, .85) : 0) - st.op) * .15;
        if (ctx) {
            ctx.clearRect(0, 0, cw, ch);
            if (st.op > .01) {
                var cx = cw / 2 + cam[3] * .6, cy = ch * .54 + cam[1], base = Math.min(cw * .5, 560) * (1 + cam[0] / 1400);
                ctx.lineWidth = 1.4; ctx.lineCap = "round";
                arcs.forEach(function (ar) {
                    ar.ang += vel * .02 * ar.sp;
                    var rad = base * ar.r, ry = rad * .2, oy = ar.y * 150;
                    ctx.beginPath();
                    for (var s = 0; s <= 24; s++) {
                        var ang = ar.ang + ar.span * (s / 24);
                        var x = cx + Math.cos(ang) * rad, y = cy + oy + Math.sin(ang) * ry;
                        if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                    }
                    ctx.strokeStyle = "rgba(125,185,255," + st.op.toFixed(3) + ")";
                    ctx.stroke();
                });
            }
        }
        rafId = requestAnimationFrame(frame);
    }
    function start() { if (rafId === null) { last = performance.now(); rafId = requestAnimationFrame(frame); } }
    function stop() { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } }
    new IntersectionObserver(function (en) { inView = en[0].isIntersecting; if (inView && !document.hidden) start(); else stop(); }, { threshold: 0 }).observe(section);
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else if (inView) start(); });
    start();

    window.addEventListener("resize", function () { setRadius(); SHOTS = shots(); resizeCanvas(); });

    /* ---------- interaction: hover pause + drag ---------- */
    stage.addEventListener("pointerenter", function () { st.hover = true; });
    stage.addEventListener("pointerleave", function () { st.hover = false; });
    stage.addEventListener("pointerdown", function (e) {
        if (st.playing || e.button !== 0) return;
        st.dragging = true; st.dragMoved = 0; st.dragX = e.clientX; st.dragRot = st.extra;
        stage.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", function (e) {
        if (!st.dragging) return;
        var dx = e.clientX - st.dragX;
        st.dragMoved = Math.max(st.dragMoved, Math.abs(dx));
        st.extra = st.dragRot + dx * .3;
    });
    function endDrag() { st.dragging = false; stage.classList.remove("is-dragging"); }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    cards.forEach(function (card) {
        function open() { if (window.openProjectModal) window.openProjectModal(card.dataset.key); }
        card.addEventListener("click", function () { if (st.dragMoved > 6) return; open(); });
        card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });

    /* ---------- Surprise Me ---------- */
    function onSpinEnd() {
        shuffle.classList.remove("is-spinning");
        var card = cards[st.picked], item = list[st.picked];
        if (!card || !item) return;
        card.classList.add("is-chosen");
        hint.textContent = "✦ " + item.title + " ✦";
        setTimeout(function () {
            card.classList.remove("is-chosen");
            if (window.openProjectModal) window.openProjectModal(item.key);
        }, 1100);
    }

    shuffle.addEventListener("click", function () {
        if (st.playing) return;

        // pick a random "good" project (items with surprise:false, e.g. tiny demos, are skipped)
        var pool = [];
        list.forEach(function (p, i) { if (p.surprise !== false) pool.push(i); });
        var idx = pool[Math.floor(Math.random() * pool.length)];

        // jump to the start of the cinematic so the whole move plays from the top
        window.scrollTo(0, section.offsetTop);
        st.p = 0; st.ps = 0; st.scrollRot = 0;

        var desired = -idx * STEP;
        var total0 = st.extra;
        var forward = (((desired - total0) % 360) + 360) % 360;       // same direction as the scroll rotation (+)
        st.picked = idx;
        st.rot0 = total0;
        st.rot1 = total0 + 1080 + forward;                            // 3 turns + land exactly on the card
        st.sp = 0;
        st.playing = true;
        lockScroll();

        cards.forEach(function (c) { c.classList.remove("is-chosen"); });
        shuffle.classList.add("is-spinning");
        hint.textContent = "Shuffling the multiverse…";
    });

    /* reset hint text when the modal closes */
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hint.textContent = N + " projects in orbit · drag to spin"; });
})();
