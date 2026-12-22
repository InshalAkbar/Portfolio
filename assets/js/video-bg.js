/* Video background whose playback follows the scroll (fly-through feel). */
(function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const wrap = document.createElement("div");
    wrap.className = "video-bg";
    wrap.setAttribute("aria-hidden", "true");
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.poster = "assets/video/bg-poster.jpg";
    video.src = "assets/video/bg-scrub.mp4";
    wrap.appendChild(video);
    document.body.prepend(wrap);

    if (reduce) return;

    // iOS needs one play() before seeking will paint frames
    const prime = () => video.play().then(() => video.pause()).catch(() => {});
    prime();
    window.addEventListener("touchstart", prime, { once: true, passive: true });

    const IDLE_SPEED = 0.6;   // video speed while not scrolling
    const PX_PER_SEC = 250;   // smaller = faster movement on scroll

    const zooms = [...document.querySelectorAll("section:not(.hero-section):not(.cine) > .container")];
    zooms.forEach(el => el.classList.add("sa-zoom"));

    const heads = document.querySelectorAll(".section-heading");
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        e.target.classList.toggle("sa-in", e.isIntersecting || e.boundingClientRect.top < 0);
    }), { threshold: 0.2 });
    heads.forEach(h => { h.classList.add("sa-head"); io.observe(h); });

    let idle = 0, smooth = window.scrollY, last = performance.now();

    function frame(now) {
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        idle += dt * IDLE_SPEED;
        smooth += (window.scrollY - smooth) * Math.min(dt * 6, 1);

        if (video.duration && !video.seeking) {
            const t = (idle + smooth / PX_PER_SEC) % video.duration;
            if (Math.abs(t - video.currentTime) > 1 / 30) video.currentTime = t;
        }

        const vh = window.innerHeight;
        zooms.forEach(el => {
            // measure the parent section, which is not transformed
            const top = el.parentElement.getBoundingClientRect().top;
            const p = Math.max(0, Math.min((vh - top) / (vh * 0.6), 1));
            el.style.scale = p === 1 ? "" : (0.88 + 0.12 * p).toFixed(3);
            el.style.translate = p === 1 ? "" : "0 " + ((1 - p) * 70).toFixed(1) + "px";
            el.style.opacity = p === 1 ? "" : (0.2 + 0.8 * p).toFixed(3);
        });

        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();
