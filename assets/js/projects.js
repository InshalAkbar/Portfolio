
/* =========================================================
   PROJECT DATA  (single source of truth for Home + Projects page)
   ---------------------------------------------------------
   order      -> position in the list (1 = first). Home page shows the first HOME_PROJECT_COUNT.
   kind       -> "frontend" | "fullstack"  (drives the badge on every card)
   stack      -> small label next to the badge (Laravel / PHP / HTML • CSS • JS)
   emoji      -> icon shown on card hover
   short      -> short text for the card (full text is used in the modal)
   ========================================================= */

window.HOME_PROJECT_COUNT = 3;

window.projects = {

    project10: {
        id: 10,
        title: "Worktrack — Office & Employee Management System",
        kind: "fullstack",
        stack: "Laravel",
        emoji: "📊",
        category: "backend laravel fullstack",
        image: "./assets/images/worktrack.png",      // <- baad mein apni image isi naam se replace kar dena
        isVideo: false,
        short: "A comprehensive web-based Office & Employee Management System with Kanban task tracking, attendance, payroll and role-based access.",
        description: "A comprehensive web-based Office & Employee Management System featuring interactive Kanban task tracking, attendance monitoring, salary & payroll management, and role-based access control for Admins, Managers, and Employees.",
        technologies: ["Laravel 11", "PHP 8.2", "MySQL", "Bootstrap 5", "JavaScript", "Blade / AJAX"],
        github: "https://github.com/InshalAkbar/worktrack-office-management-system",
        live: "https://inshalakbar.github.io/worktrack-frontend/"
    },


    project7: {
        id: 7,
        kind: "fullstack",
        stack: "Laravel",
        emoji: "🎵",
        short: "A modern music streaming web app with user authentication, favorites, reviews, YouTube integration, advanced filters, and a full-featured admin dashboard with analytics.",
        title: "AURAILS — Music Streaming Platform",
        category: "backend laravel fullstack",
        image: "./assets/images/soundEproject_pic.png",
        video: "https://www.youtube.com/watch?v=Wn2QTEubNbk",
        isVideo: false,
        description: "A modern music streaming web app with user authentication, favorites, reviews, YouTube integration, advanced filters, and a full-featured admin dashboard with analytics.",
        technologies: ["Laravel 11", "PHP 8.2", "MySQL", "Bootstrap 5", "JavaScript", "Chart.js", "AJAX"],
        github: "https://github.com/InshalAkbar/AURAILS-Music-Streaming-Platform",
        live: "https://inshalakbar.github.io/aurails-music-frontend/" 
    },


    project2: {
        id: 2,
        kind: "fullstack",
        stack: "Laravel",
        emoji: "🌌",
        short: "A responsive, interactive Fandom Universe platform organizing content into 8 categories with an AI chatbot and admin panel.",
        title: "Fan Hub Plus - Fandom Universe",
        category: "backend laravel fullstack",
        image: "./assets/images/fanhub_plus.png",
        video: "https://youtu.be/AeT_RdBkOFk",
        isVideo: false,
        description: "A responsive, interactive Fandom Universe platform organizing content into 8 categories (Anime, Gaming, Movies, etc.) with an AI chatbot, admin panel, and interactive galleries.",
        technologies: ["Laravel 11", "PHP 8.2", "MySQL", "Bootstrap", "Custom CSS/JS", "AJAX"],
        github: "https://github.com/InshalAkbar/fanhub-plus",
        live: "https://inshalakbar.github.io/fanhub-plus-frontend/" 
    },


    project11: {
        id: 11,
        kind: "frontend",
        stack: "Angular",
        emoji: "🌊",
        short: "An immersive Angular ocean website to explore marine life, underwater destinations and conservation stories.",
        title: "AquaVista — Explore the Ocean",
        category: "frontend angular",
        image: "./assets/images/AquaVista_pic.png",
        isVideo: false,
        description: "An immersive ocean exploration website built with Angular. Visitors can discover marine creatures with category filters, explore underwater destinations, learn about ocean conservation and get in touch, all across a smooth, fully responsive multi-page experience.",
        technologies: ["Angular", "TypeScript", "SCSS", "Angular Router", "Responsive Design"],
        github: "https://github.com/InshalAkbar/AquaVista",
        live: "https://inshalakbar.github.io/AquaVista/"
    },


    project12: {
        id: 12,
        kind: "frontend",
        stack: "Angular",
        emoji: "🏎️",
        short: "A cinematic Angular hypercar showcase with interactive 3D cars, scroll animations and a live configurator.",
        title: "AutoVerse — Beyond the Limits",
        category: "frontend angular",
        image: "./assets/images/AutoVerse_pic.png",
        isVideo: false,
        description: "A cinematic hypercar showcase built with Angular. It features interactive 3D car models in Three.js, GSAP and Lenis powered scroll storytelling, an engineering hotspot explorer, interior views and a live configurator for paint, wheels and interior.",
        technologies: ["Angular", "TypeScript", "Three.js", "GSAP", "Lenis", "Responsive Design"],
        github: "https://github.com/InshalAkbar/AutoVerse",
        live: "https://inshalakbar.github.io/AutoVerse/"
    },


    project1: {
        id: 1,
        kind: "fullstack",
        stack: "PHP",
        emoji: "💒",
        short: "Professional wedding organizer management system with dynamic booking.",
        title: "Noor-E-Mehal",
        category: "backend database fullstack",
        image: "./assets/images/Noor-E-Mehal-pic.png",
        video: "https://youtu.be/O6YX07jrAOs",
        isVideo: false,
        description: "A professional wedding organizer management system built with PHP, MySQL, Bootstrap and JavaScript. Features include booking management, client dashboard, and event planning tools.",
        technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript", "Custom CSS/JS", "AJAX"],
        github: "https://github.com/InshalAkbar/Noor-E-Mehal-Wedding-Planner",
        live: "https://inshalakbar.github.io/noor-e-mehal-frontend/" 
    },


    project8: {
        id: 8,
        kind: "fullstack",
        stack: "Laravel",
        emoji: "🛒",
        short: "A modern multi-vendor e-commerce marketplace with vendor dashboards, admin controls, cart & checkout, wishlist, order tracking and analytics.",
        title: "StoreX — Multi-Vendor E-Commerce Marketplace",
        category: "backend laravel fullstack",
        image: "./assets/images/storex_pic.png",
        video: "https://www.youtube.com/watch?v=ot7_vJxEDAg",
        isVideo: false,
        description: "A modern multi-vendor e-commerce marketplace where independent vendors can list products and customers can shop seamlessly. Features complete vendor dashboards, admin controls, cart & checkout, wishlist, order tracking, and analytics — all built on Laravel.",
        technologies: ["Laravel 11", "PHP 8.3", "MySQL", "Bootstrap 5", "JavaScript", "jQuery", "AJAX", "Custom CSS", "Blade", "MVC", "Authentication", "Multi-Role System"],
        github: "https://github.com/InshalAkbar/StoreX-MultiVendor-Ecommerce",
        live: "https://inshalakbar.github.io/storex-ecommerce-frontend/" 
    },


    project6: {
        id: 6,
        kind: "fullstack",
        stack: "Laravel",
        emoji: "✈️",
        short: "A cinematic 3D travel platform where users explore destinations, get AI-powered trip itineraries, save favorites, and book trips.",
        title: "Travora — AI-Powered Travel Platform",
        category: "backend laravel fullstack",
        image: "./assets/images/travora.png",
        video: "https://youtu.be/RHO8X-IF08Q",
        isVideo: false,
        description: "A cinematic 3D travel platform where users explore destinations, get AI-powered trip itineraries, save favorites, and book trips. Includes a full admin dashboard for monitoring users, bookings, and AI conversations.",
        technologies: ["Laravel 9", "PHP 8", "MySQL", "Bootstrap 5", "Custom CSS/JS", "AJAX"],
        github: "https://github.com/InshalAkbar/Travora-Travel-Platform",
        live: "https://inshalakbar.github.io/travora-travel-frontend/" 
    },


    project9: {
        id: 9,
        kind: "frontend",
        stack: "HTML • CSS • JS",
        emoji: "🍔",
        short: "A dark-themed restaurant website with a deconstructed burger scroll effect, receipt printer animation and a simulated ordering flow.",
        title: "Bunzo — Premium Burger Brand & Restaurant Web App",
        category: "frontend",
        image: "./assets/images/bunzo_pic.png",
        isVideo: false,
        description: "A visually striking, dark-themed restaurant website featuring complex scroll-triggered animations. Built with a highly interactive UI, it includes a deconstructed burger scroll effect, a dynamic receipt printer animation, live location tracking, interactive menu filtering, and a fully simulated user authentication flow for a seamless ordering experience.",
        technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Canvas API", "LocalStorage", "Custom Animations"],
        github: "https://github.com/InshalAkbar/bunzo-burger-website",
        live: "https://inshalakbar.github.io/bunzo-burger-website/" // Live Link Added
    },


    project3: {
        id: 3,
        kind: "frontend",
        stack: "HTML • CSS • JS",
        emoji: "🏭",
        short: "Industrial plastic manufacturing company website with modern UI design.",
        title: "IDALY - Plastic Industrial",
        category: "frontend",
        image: "./assets/images/industry_web_pic.png",
        isVideo: false,
        description: "A modern industrial plastic manufacturing company website with a professional and clean UI design. Built with HTML5, CSS3, JavaScript and Bootstrap. Features product showcase, services, and contact sections.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        github: "https://github.com/InshalAkbar/IDALY---Plastic-Industrial",
        live: "https://inshalakbar.github.io/IDALY---Plastic-Industrial/" // Live Link Added
    },


    project5: {
        id: 5,
        kind: "frontend",
        stack: "HTML • CSS • JS",
        emoji: "👟",
        short: "Modern shoes & sneakers retail website with responsive design.",
        title: "Speedy",
        category: "frontend",
        image: "./assets/images/Speedy_web_pic.png",
        isVideo: false,
        description: "A modern shoes & sneakers retail website with responsive design and interactive shopping experience. Built with HTML5, CSS3, JavaScript and Bootstrap. Features product gallery, cart, and smooth animations.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        github: "https://github.com/InshalAkbar/Speedy_Website",
        live: "https://inshalakbar.github.io/Speedy_Website/" // Live Link Added
    },


    project4: {
        id: 4,
        kind: "frontend",
        stack: "HTML • CSS • JS",
        emoji: "🧮",
        surprise: false,   // tiny demo – Surprise Me skips it
        short: "Modern Glassmorphism and Neumorphic UI design Calculator",
        title: "Interactive Vanilla JavaScript Calculator",
        category: "frontend",
        image: "./assets/images/calculator.png",
        isVideo: false,
        description: "An elegant single-page web calculator featuring vibrant neon accents and soft dark UI aesthetics. Developed with Vanilla JavaScript and custom CSS styling, it offers fluid button press micro-interactions, robust input handling, and responsive layout scaling across all devices.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/InshalAkbar/Calculator",
        live: "https://inshalakbar.github.io/Calculator/" // Live Link Added
    }
};

/* ---------- ordered list ---------- */
window.projectList = Object.keys(window.projects).map(function (key) {
    var p = window.projects[key]; p.key = key; return p;
});
(function () {
    // Worktrack first, then the rest in the order they were written
    window.projectList.sort(function (a, b) { return 0; });
    window.projectList.forEach(function (p, i) {
        p.number = String(i + 1).padStart(2, "0");
    });
})();

/* ---------- tech -> icon ---------- */
(function () {
    var DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
    var map = [
        [/laravel/i, DEV + "laravel/laravel-original.svg"],
        [/^php/i, DEV + "php/php-original.svg"],
        [/mysql/i, DEV + "mysql/mysql-original.svg"],
        [/bootstrap/i, DEV + "bootstrap/bootstrap-original.svg"],
        [/^javascript/i, DEV + "javascript/javascript-original.svg"],
        [/jquery/i, DEV + "jquery/jquery-original.svg"],
        [/^html/i, DEV + "html5/html5-original.svg"],
        [/^css/i, DEV + "css3/css3-original.svg"],
        [/chart\.js/i, "https://cdn.simpleicons.org/chartdotjs/FF6384"]
    ];
    var bi = [
        [/ajax/i, "bi-arrow-repeat"], [/blade/i, "bi-arrow-repeat"], [/custom css/i, "bi-code-square"],
        [/canvas/i, "bi-code-square"], [/localstorage/i, "bi-hdd"], [/animation/i, "bi-magic"],
        [/mvc|auth|role/i, "bi-shield-check"]
    ];
    window.techIconHTML = function (name) {
        for (var i = 0; i < map.length; i++) if (map[i][0].test(name)) return '<img src="' + map[i][1] + '" class="tech-icon" alt="" loading="lazy">';
        for (var j = 0; j < bi.length; j++) if (bi[j][0].test(name)) return '<i class="bi ' + bi[j][1] + ' tech-icon"></i>';
        return '<i class="bi bi-code-slash tech-icon"></i>';
    };
})();

/* ---------- project type badge ---------- */
window.projectBadgeHTML = function (p) {
    var isFull = p.kind === "fullstack";
    var icon = isFull ? "bi-layers-half" : "bi-window-stack";
    var label = isFull ? "Full Stack" : "Frontend";
    return '<span class="project-type-badge ' + (isFull ? "is-fullstack" : "is-frontend") + '" title="' +
        (isFull ? "Frontend + Backend (database, auth, admin)" : "Frontend only (HTML, CSS, JavaScript)") + '">' +
        '<i class="bi ' + icon + '"></i>' + label + '<em>' + p.stack + '</em></span>';
};

/* ---------- card renderer ---------- */
window.renderProjectCard = function (p) {
    var tech = p.technologies.slice(0, 7).map(function (t) { return "<span>" + window.techIconHTML(t) + " " + t + "</span>"; }).join("");
    var overlayBtn = p.isVideo
        ? '<button type="button" class="project-view-btn" data-project="' + p.key + '"><i class="bi bi-play-circle"></i> View Project</button>'
        : '<button type="button" class="project-view-btn" data-project="' + p.key + '"><i class="bi bi-eye"></i> View Project</button>';
    return '' +
    '<div class="col-md-6 col-lg-4 project-card-wrapper" data-category="' + p.category + '">' +
      '<div class="project-card">' +
        '<div class="project-image">' +
          '<img src="' + p.image + '" alt="' + p.title.replace(/"/g, "&quot;") + '" loading="lazy">' +
          window.projectBadgeHTML(p) +
          '<div class="project-overlay">' +
            '<div style="position:absolute;top:15px;left:15px;font-size:40px;z-index:5;">' + p.emoji + '</div>' +
            overlayBtn +
          '</div>' +
        '</div>' +
        '<div class="project-content">' +
          '<span class="project-number">' + p.number + '</span>' +
          '<h3>' + p.title + '</h3>' +
          '<p>' + p.short + '</p>' +
          '<div class="project-tech">' + tech + '</div>' +
          '<div class="project-links">' +
            '<a href="' + p.github + '" target="_blank" rel="noopener" class="text-btn">GitHub <i class="bi bi-arrow-up-right"></i></a>' +
            '<button type="button" class="text-btn" data-project="' + p.key + '">Details <i class="bi bi-arrow-right"></i></button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
};

/* ---------- render into whichever container exists on this page ---------- */
(function () {
    var home = document.getElementById("projectsContainer");        // home: top projects only
    var all = document.getElementById("allProjectsContainer");      // projects page: everything
    if (home) home.innerHTML = window.projectList.slice(0, window.HOME_PROJECT_COUNT).map(window.renderProjectCard).join("");
    if (all) all.innerHTML = window.projectList.map(window.renderProjectCard).join("");
    var count = document.querySelectorAll("[data-project-count]");
    count.forEach(function (el) { el.textContent = window.projectList.length; });
})();
