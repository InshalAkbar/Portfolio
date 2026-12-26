/* Scroll fly-through: the scroll position drives the camera (frames of the background video). */
(function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COUNT = 191;
    const PX_PER_FRAME = 12;   // smaller = camera moves faster on scroll
    const IDLE_FPS = 14;         // slow drift while not scrolling

    const wrap = document.createElement("div");
    wrap.className = "video-bg";
    wrap.setAttribute("aria-hidden", "true");
    // two stacked canvases: zoom and cross-fade are done by the GPU, so scrolling stays light
    const layers = [0, 1].map(() => {
        const c = document.createElement("canvas");
        c.width = 768;
        c.height = 432;
        wrap.appendChild(c);
        return c;
    });
    const contexts = layers.map(c => c.getContext("2d", { alpha: false }));
    document.body.prepend(wrap);

    // load every 4th frame first, then fill the gaps
    const frames = [];
    const order = [...Array(COUNT).keys()].sort((a, b) => (a % 4 > 0) - (b % 4 > 0));
    order.forEach(i => {
        const img = new Image();
        img.src = "assets/video/frames/" + String(i).padStart(3, "0") + ".webp";
        frames[i] = img;
    });
    const ready = img => img.complete && img.naturalWidth;
    function nearest(i) {
        for (let d = 0; d < COUNT / 2; d++) {
            const a = frames[(i + d) % COUNT], b = frames[(i - d + COUNT) % COUNT];
            if (ready(a)) return a;
            if (ready(b)) return b;
        }
    }

    // sections fly in from depth, and fly past the camera as they leave
    const boxes = reduce ? [] : [...document.querySelectorAll("section:not(.hero-section):not(.cine) > .container")];
    const hero = reduce ? null : document.querySelector(".hero-section > .container, .hero-section > .container-fluid");
    const clamp = v => Math.max(0, Math.min(v, 1));

    // only touch the page when a value really changes
    const cache = new Map();
    function setStyle(el, prop, value) {
        let c = cache.get(el);
        if (!c) cache.set(el, c = {});
        if (c[prop] !== value) el.style[prop] = c[prop] = value;
    }

    function place(el, enter, exit) {
        const still = enter === 1 && exit === 0;
        setStyle(el, "transformOrigin", exit > 0 ? "50% 100%" : "50% 0");
        setStyle(el, "scale", still ? "" : (0.75 + 0.25 * enter + 0.18 * exit).toFixed(3));
        setStyle(el, "translate", still ? "" : "0 " + ((1 - enter) * 90).toFixed(0) + "px");
        setStyle(el, "opacity", still ? "" : ((0.1 + 0.9 * enter) * (1 - 0.85 * exit)).toFixed(2));
    }

    // section positions are measured once, not on every frame
    let spots = [];
    const measure = () => {
        spots = boxes.map(el => {
            const r = el.parentElement.getBoundingClientRect();
            return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
        });
    };
    new ResizeObserver(measure).observe(document.body);
    window.addEventListener("resize", measure);
    measure();

    let idle = 0, smooth = window.scrollY, last = performance.now(), shown = -1, ahead = -1;

    function tick(now) {
        const dt = Math.max(0, Math.min((now - last) / 1000, 0.1));
        last = now;
        idle += dt * IDLE_FPS;
        smooth += (window.scrollY - smooth) * Math.min(dt * 7, 1);
        const vh = window.innerHeight, y = window.scrollY;

        const index = Math.floor(idle + smooth / PX_PER_FRAME) % COUNT;
        const img = nearest(index);
        if (img && index !== shown) {
            contexts.forEach(c => c.drawImage(img, 0, 0, 768, 432));
            if (ready(frames[index])) shown = index;
        }
        // decode the next few frames before they are needed
        if (index !== ahead) {
            const step = window.scrollY < smooth - 1 ? -1 : 1;
            for (let k = 1; k <= 6; k++) {
                const next = frames[(index + step * k + COUNT) % COUNT];
                if (ready(next) && next.decode) next.decode().catch(() => {});
            }
            ahead = index;
        }

        // the camera dives forward through each screen of scrolling, then cross-fades
        const dive = reduce ? 0 : (smooth / (vh * 1.4)) % 1;
        const fade = clamp((dive - 0.75) / 0.25);
        setStyle(layers[0], "transform", "scale(" + (1 + 0.35 * dive).toFixed(3) + ")");
        setStyle(layers[1], "opacity", fade.toFixed(2));

        boxes.forEach((el, i) => place(el,
            clamp((vh - (spots[i].top - y)) / (vh * 0.6)),
            clamp((vh * 0.45 - (spots[i].bottom - y)) / (vh * 0.45))));
        if (hero) place(hero, 1, clamp(smooth / (vh * 0.9)));

        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    if (reduce) return;
    const heads = document.querySelectorAll(".section-heading");
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        e.target.classList.toggle("sa-in", e.isIntersecting || e.boundingClientRect.top < 0);
    }), { threshold: 0.2 });
    heads.forEach(h => { h.classList.add("sa-head"); io.observe(h); });
})();
