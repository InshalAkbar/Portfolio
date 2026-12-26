/* =========================================================
   PRO DARK DEVELOPER PORTFOLIO
   Main JavaScript
   Author: Inshal Akber
   ========================================================= */


/* =========================================================
   01. PAGE LOADER
========================================================= */

(function hideLoaderOnReady() {

    function hideLoader() {
        const loader = document.getElementById("pageLoader");
        if (loader) {
            loader.classList.add("hide");
        }
    }

    window.addEventListener("load", function () {
        setTimeout(hideLoader, 700);
    });

    setTimeout(hideLoader, 3000);

})();


/* =========================================================
   02. DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ================= TYPING ANIMATION ================= */

    const typingText = document.getElementById("typingText");

    const typingWords = [
        "Software Engineer",
        "Full Stack Developer",
        "Laravel Developer",
        ".Net Developer",
        "Frontend Developer",
        "Backend Developer"
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        if (!typingText) return;

        const currentWord = typingWords[wordIndex];

        if (!isDeleting) {

            typingText.textContent =
                currentWord.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1800);
                return;
            }

        } else {

            typingText.textContent =
                currentWord.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {
                isDeleting = false;
                wordIndex++;
                if (wordIndex >= typingWords.length) {
                    wordIndex = 0;
                }
            }

        }

        const typingSpeed = isDeleting ? 50 : 90;
        setTimeout(typeEffect, typingSpeed);
    }

    if (typingText) {
        setTimeout(typeEffect, 1000);
    }


    /* ================= NAVBAR SCROLL EFFECT ================= */

    const navbar = document.getElementById("mainNavbar");

    function navbarScroll() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", navbarScroll);
    navbarScroll();


    /* ================= SCROLL PROGRESS BAR ================= */

    const scrollProgress = document.getElementById("scrollProgress");

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        if (documentHeight <= 0) return;

        const scrollPercentage = (scrollTop / documentHeight) * 100;

        scrollProgress.style.width = scrollPercentage + "%";
    }

    window.addEventListener("scroll", updateScrollProgress);
    updateScrollProgress();


    /* ================= ACTIVE NAV LINK ================= */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function updateActiveNav() {

        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {

                navLinks.forEach(link => link.classList.remove("active"));

                const activeLink = document.querySelector(
                    `.nav-link[href="#${sectionId}"]`
                );

                if (activeLink) activeLink.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNav);
    updateActiveNav();


    /* ================= MOBILE NAV AUTO CLOSE ================= */

    const navbarMenu = document.getElementById("navbarMenu");

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            if (
                window.innerWidth < 992 &&
                navbarMenu &&
                navbarMenu.classList.contains("show")
            ) {
                const toggleButton =
                    document.querySelector(".navbar-toggler");
                if (toggleButton) toggleButton.click();
            }
        });
    });


    /* ================= NUMBER COUNTER ================= */

    const counters = document.querySelectorAll("[data-count]");
    let countersStarted = false;

    function startCounters() {

        if (countersStarted) return;

        const statsSection = document.querySelector(".hero-stats");
        if (!statsSection) return;

        const sectionPosition =
            statsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight * 0.85;

        if (sectionPosition < screenPosition) {

            countersStarted = true;

            counters.forEach(counter => {

                const target = Number(counter.getAttribute("data-count"));
                let current = 0;
                const duration = 1500;
                const intervalTime = 20;
                const increment = target / (duration / intervalTime);

                const suffix =
                    counter.textContent.includes("%") ? "%" : "+";

                const counterInterval = setInterval(() => {

                    current += increment;

                    if (current >= target) {
                        current = target;
                        clearInterval(counterInterval);
                    }

                    counter.textContent =
                        Math.floor(current) + suffix;

                }, intervalTime);
            });
        }
    }

    window.addEventListener("scroll", startCounters);
    startCounters();


    /* ================= PROJECT FILTER ================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card-wrapper");

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            const filter = this.getAttribute("data-filter");

            projectCards.forEach(card => {

                const category = card.getAttribute("data-category");
                const categoryList = category ? category.split(" ") : [];

                if (
                    filter === "all" ||
                    categoryList.includes(filter)
                ) {
                    card.classList.remove("hide-project");
                } else {
                    card.classList.add("hide-project");
                }
            });
        });
    });


    /* =========================================================
       FEEDBACK MODAL LOGIC
       ========================================================= */

    const feedbackModal = document.getElementById("feedbackModal");
    const feedbackModalOverlay = document.getElementById("feedbackModalOverlay");
    const feedbackModalClose = document.getElementById("feedbackModalClose");
    const feedbackForm = document.getElementById("feedbackForm");
    const feedbackProjectName = document.getElementById("feedbackProjectName");
    const feedbackSuccess = document.getElementById("feedbackSuccess");
    const ratingStars = document.querySelectorAll("#ratingStars i");
    const ratingLabel = document.getElementById("ratingLabel");

    let selectedRating = 0;


    function openFeedbackModal(projectTitle) {

        if (!feedbackModal) return;

        if (feedbackProjectName) {
            feedbackProjectName.textContent = projectTitle || "this project";
        }

        if (feedbackForm) feedbackForm.reset();
        selectedRating = 0;
        updateStars(0);

        if (ratingLabel) {
            ratingLabel.textContent = "Tap a star to rate";
            ratingLabel.classList.remove("active");
        }

        if (feedbackSuccess) {
            feedbackSuccess.classList.remove("show");
        }

        feedbackModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }


    function closeFeedbackModal() {

        if (!feedbackModal) return;

        feedbackModal.classList.remove("active");
        document.body.style.overflow = "";
    }


    const feedbackButtons = document.querySelectorAll("[data-feedback]");

    feedbackButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            const projectTitle = this.getAttribute("data-project-title") || "";
            openFeedbackModal(projectTitle);
        });
    });


    if (feedbackModalClose) {
        feedbackModalClose.addEventListener("click", closeFeedbackModal);
    }

    if (feedbackModalOverlay) {
        feedbackModalOverlay.addEventListener("click", closeFeedbackModal);
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && feedbackModal && feedbackModal.classList.contains("active")) {
            closeFeedbackModal();
        }
    });


    const ratingLabels = {
        1: "Poor",
        2: "Fair",
        3: "Good",
        4: "Very Good",
        5: "Excellent"
    };

    function updateStars(rating) {
        ratingStars.forEach(star => {
            const starRating = Number(star.getAttribute("data-rating"));
            if (starRating <= rating) {
                star.classList.add("active");
            } else {
                star.classList.remove("active");
            }
        });
    }


    ratingStars.forEach(star => {
        star.addEventListener("mouseenter", function () {
            const hoverRating = Number(this.getAttribute("data-rating"));
            ratingStars.forEach(s => {
                const sr = Number(s.getAttribute("data-rating"));
                if (sr <= hoverRating) {
                    s.classList.add("hovered");
                } else {
                    s.classList.remove("hovered");
                }
            });
        });

        star.addEventListener("click", function () {
            selectedRating = Number(this.getAttribute("data-rating"));
            updateStars(selectedRating);
            if (ratingLabel) {
                ratingLabel.textContent = ratingLabels[selectedRating];
                ratingLabel.classList.add("active");
            }
        });
    });


    const ratingStarsContainer = document.getElementById("ratingStars");

    if (ratingStarsContainer) {
        ratingStarsContainer.addEventListener("mouseleave", function () {
            ratingStars.forEach(s => s.classList.remove("hovered"));
        });
    }


    if (feedbackForm) {
        feedbackForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("feedbackName").value.trim();
            const email = document.getElementById("feedbackEmail").value.trim();
            const message = document.getElementById("feedbackMessage").value.trim();

            if (!name || !email || !message) return;

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) return;

            if (feedbackSuccess) {
                feedbackSuccess.classList.add("show");
            }

            feedbackForm.reset();
            selectedRating = 0;
            updateStars(0);

            if (ratingLabel) {
                ratingLabel.textContent = "Tap a star to rate";
                ratingLabel.classList.remove("active");
            }

            setTimeout(() => {
                closeFeedbackModal();
            }, 3500);
        });
    }


    /* ================= PROJECT DETAILS MODAL ================= */

    const projectModal = document.getElementById("projectModal");
    const modalOverlay = document.getElementById("modalOverlay");
    const modalClose = document.getElementById("modalClose");
    const modalImage = document.getElementById("modalProjectImage");
    const modalVideo = document.getElementById("modalProjectVideo");
    const modalImageContainer = document.querySelector(".modal-image");
    const modalNumber = document.getElementById("modalProjectNumber");
    const modalTitle = document.getElementById("modalProjectTitle");
    const modalDescription = document.getElementById("modalProjectDescription");
    const modalTech = document.getElementById("modalProjectTech");
    const modalGithub = document.getElementById("modalGithub");
    const modalImageLiveBtn = document.getElementById("modalImageLiveBtn");

    let currentProjectTitle = "";
    let currentProjectId = "";
    let modalYouTubeIframe = null;


    function isYouTubeVideo(url) {
        if (!url) return false;
        return (url.includes("youtube.com") || url.includes("youtu.be"));
    }


    function getYouTubeEmbedUrl(url) {
        if (!url) return "";
        let videoId = "";
        if (url.includes("youtu.be/")) {
            videoId = url.split("youtu.be/")[1].split("?")[0].split("&")[0];
        } else if (url.includes("watch?v=")) {
            videoId = url.split("watch?v=")[1].split("&")[0];
        } else if (url.includes("/embed/")) {
            videoId = url.split("/embed/")[1].split("?")[0].split("&")[0];
        }
        if (!videoId) return "";
        return `https://www.youtube.com/embed/${videoId}?rel=0`;
    }


    function createYouTubeIframe(videoUrl) {
        if (!modalImageContainer) return;
        if (modalYouTubeIframe) {
            modalYouTubeIframe.remove();
            modalYouTubeIframe = null;
        }
        const embedUrl = getYouTubeEmbedUrl(videoUrl);
        if (!embedUrl) return;
        modalYouTubeIframe = document.createElement("iframe");
        modalYouTubeIframe.src = embedUrl;
        modalYouTubeIframe.title = "YouTube video player";
        modalYouTubeIframe.setAttribute("frameborder", "0");
        modalYouTubeIframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        modalYouTubeIframe.setAttribute("allowfullscreen", "");
        modalYouTubeIframe.style.width = "100%";
        modalYouTubeIframe.style.height = "100%";
        modalYouTubeIframe.style.border = "0";
        modalYouTubeIframe.style.display = "block";
        modalYouTubeIframe.style.background = "#000";
        modalImageContainer.appendChild(modalYouTubeIframe);
    }


    function removeYouTubeIframe() {
        if (modalYouTubeIframe) {
            modalYouTubeIframe.src = "about:blank";
            modalYouTubeIframe.remove();
            modalYouTubeIframe = null;
        }
    }


    const projectButtons = document.querySelectorAll("[data-project]");

    function openProject(projectId) {
            const project = window.projects && window.projects[projectId];
            if (!project) return;

            currentProjectTitle = project.title;
            currentProjectId = projectId;

            removeYouTubeIframe();

            if (modalVideo) {
                modalVideo.pause();
                modalVideo.removeAttribute("src");
                modalVideo.load();
                modalVideo.style.display = "none";
            }

            if (modalImage) modalImage.style.display = "none";


            if (project.isVideo && project.video) {
                if (isYouTubeVideo(project.video)) {
                    createYouTubeIframe(project.video);
                } else if (modalVideo) {
                    modalVideo.style.display = "block";
                    modalVideo.src = project.video;
                    if (project.image) modalVideo.poster = project.image;
                    modalVideo.muted = true;
                    modalVideo.load();
                    modalVideo.play().catch(() => {});
                }
            } else {
                if (modalImage) {
                    modalImage.style.display = "block";
                    modalImage.src = project.image;
                    modalImage.alt = project.title;
                }
            }

            if (modalNumber) modalNumber.textContent = project.number;
            const modalType = document.getElementById("modalProjectType");
            if (modalType && window.projectBadgeHTML) modalType.innerHTML = window.projectBadgeHTML(project);
            if (modalTitle) modalTitle.textContent = project.title;
            if (modalDescription) modalDescription.textContent = project.description;

            if (modalTech) {
                modalTech.innerHTML = "";
                project.technologies.forEach(tech => {
                    const span = document.createElement("span");
                    span.textContent = tech;
                    modalTech.appendChild(span);
                });
            }

            if (modalGithub) modalGithub.href = project.github;

            /* ============ SET LIVE PREVIEW LINK & TEXT ============ */
            if (modalImageLiveBtn) {
                if (project.live && project.live.trim() !== "" && project.live !== "#") {
                    modalImageLiveBtn.href = project.live;
                    modalImageLiveBtn.style.display = "inline-flex"; 
                    
                    // Check if it's a Laravel/PHP/Backend project
                    if (project.category.includes("backend") || project.category.includes("laravel") || project.category.includes("database") || project.category.includes("fullstack")) {
                        modalImageLiveBtn.innerHTML = '<i class="bi bi-box-arrow-up-right"></i> Live Frontend Demo';
                    } else {
                        modalImageLiveBtn.innerHTML = '<i class="bi bi-box-arrow-up-right"></i> Live Demo';
                    }
                } else {
                    modalImageLiveBtn.href = "#";
                    modalImageLiveBtn.style.display = "none"; 
                }
            }

            if (projectModal) projectModal.classList.add("active");
            document.body.style.overflow = "hidden";
    }

    window.openProjectModal = openProject;

    projectButtons.forEach(button => {
        button.addEventListener("click", function () {
            openProject(this.getAttribute("data-project"));
        });
    });


    const modalFeedbackBtn = document.getElementById("modalFeedback");

    if (modalFeedbackBtn) {
        modalFeedbackBtn.addEventListener("click", function () {
            if (projectModal) projectModal.classList.remove("active");
            removeYouTubeIframe();
            if (modalVideo) {
                modalVideo.pause();
                modalVideo.removeAttribute("src");
                modalVideo.load();
                modalVideo.style.display = "none";
            }
            openFeedbackModal(currentProjectTitle);
        });
    }


    function closeProjectModal() {
        if (projectModal) projectModal.classList.remove("active");
        document.body.style.overflow = "";
        removeYouTubeIframe();
        if (modalVideo) {
            modalVideo.pause();
            modalVideo.currentTime = 0;
            modalVideo.removeAttribute("src");
            modalVideo.load();
            modalVideo.style.display = "none";
        }
        if (modalImage) modalImage.style.display = "none";
    }


    if (modalClose) modalClose.addEventListener("click", closeProjectModal);
    if (modalOverlay) modalOverlay.addEventListener("click", closeProjectModal);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && projectModal && projectModal.classList.contains("active")) {
            closeProjectModal();
        }
    });


    /* ================= CONTACT FORM ================= */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                showFormMessage("Please fill in all fields.", "error");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showFormMessage("Please enter a valid email address.", "error");
                return;
            }

            showFormMessage("Message validated successfully! We will connect this form to the backend next.", "success");
            contactForm.reset();
        });
    }


    function showFormMessage(message, type) {
        const oldMessage = document.querySelector(".form-message");
        if (oldMessage) oldMessage.remove();

        const messageBox = document.createElement("div");
        messageBox.className = "form-message";
        messageBox.textContent = message;
        messageBox.style.marginTop = "15px";
        messageBox.style.padding = "12px 15px";
        messageBox.style.borderRadius = "7px";
        messageBox.style.fontSize = "12px";
        messageBox.style.fontFamily = '"JetBrains Mono", monospace';

        if (type === "success") {
            messageBox.style.color = "#86efac";
            messageBox.style.background = "rgba(34, 197, 94, 0.08)";
            messageBox.style.border = "1px solid rgba(34, 197, 94, 0.2)";
        } else {
            messageBox.style.color = "#fca5a5";
            messageBox.style.background = "rgba(239, 68, 68, 0.08)";
            messageBox.style.border = "1px solid rgba(239, 68, 68, 0.2)";
        }

        contactForm.appendChild(messageBox);
        setTimeout(() => {
            if (messageBox) messageBox.remove();
        }, 5000);
    }


    /* ================= BACK TO TOP ================= */

    const backToTop = document.getElementById("backToTop");

    function handleBackToTop() {
        if (!backToTop) return;
        if (window.scrollY > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    }

    window.addEventListener("scroll", handleBackToTop);

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }


    /* ================= REVEAL ANIMATION ================= */

    const revealElements = document.querySelectorAll(
        ".project-card-wrapper, .service-card, .skill-category, .highlight-item, .terminal-window"
    );

    revealElements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    });

    function revealOnScroll() {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight - 80;
            if (elementTop < screenPosition) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();


    /* ================= MOUSE GLOW ================= */

    const mouseGlow = document.createElement("div");
    mouseGlow.className = "mouse-glow";
    mouseGlow.style.position = "fixed";
    mouseGlow.style.width = "180px";
    mouseGlow.style.height = "180px";
    mouseGlow.style.borderRadius = "50%";
    mouseGlow.style.pointerEvents = "none";
    mouseGlow.style.zIndex = "999";
    mouseGlow.style.background = "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)";
    mouseGlow.style.transform = "translate(-50%, -50%)";
    mouseGlow.style.left = "-200px";
    mouseGlow.style.top = "-200px";
    mouseGlow.style.transition = "left 0.12s ease-out, top 0.12s ease-out";

    document.body.appendChild(mouseGlow);

    document.addEventListener("mousemove", function (event) {
        mouseGlow.style.left = event.clientX + "px";
        mouseGlow.style.top = event.clientY + "px";
    });


    /* ================= PROJECT CARD TILT ================= */

    const projectCardsForTilt = document.querySelectorAll(".project-card");

    projectCardsForTilt.forEach(card => {
        card.addEventListener("mousemove", function (event) {
            if (window.innerWidth < 992) return;
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -2;
            const rotateY = ((x - centerX) / centerX) * 2;
            card.style.transform = `translateY(-8px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "";
        });
    });


    /* ================= HERO BACKGROUND BALLS ================= */

    const techPit = document.getElementById("techPit");
    const heroSection = techPit && techPit.parentElement; // the section that holds the balls

    if (techPit && heroSection) {

        const techIcons = [
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", alt: "HTML5" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", alt: "CSS3" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", alt: "JavaScript" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", alt: "TypeScript" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", alt: "Bootstrap" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg", alt: "jQuery" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", alt: "Tailwind" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", alt: "React" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg", alt: "Vue" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", alt: "PHP" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", alt: "Laravel" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", alt: "MySQL" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", alt: "Node.js" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", alt: "Python" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg", alt: "Redis" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/composer/composer-original.svg", alt: "Composer" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg", alt: "NPM" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", alt: "Git" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", alt: "GitHub", invert: true },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", alt: "VS Code" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", alt: "Figma" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg", alt: "SSMS" },
            { url: "https://cdn.simpleicons.org/adobecreativecloud/DA1F26", alt: "Adobe CC" },
            { url: "https://cdn.simpleicons.org/wordpress/3B9AD9", alt: "WordPress" },
            { url: "https://cdn.simpleicons.org/shopify/7AB55C", alt: "Shopify" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", alt: "C#" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", alt: "HTML5" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", alt: "CSS3" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", alt: "JavaScript" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", alt: "PHP" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", alt: "Laravel" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", alt: "MySQL" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", alt: "Bootstrap" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", alt: "Git" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", alt: "GitHub", invert: true },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", alt: "VS Code" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg", alt: "jQuery" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", alt: "Node.js" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", alt: "Tailwind" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", alt: "Figma" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", alt: "Python" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg", alt: "Redis" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg", alt: "NPM" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/composer/composer-original.svg", alt: "Composer" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", alt: "HTML5" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", alt: "CSS3" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", alt: "Laravel" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", alt: "PHP" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", alt: "JavaScript" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", alt: "MySQL" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", alt: "Git" },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", alt: "GitHub", invert: true },
            { url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", alt: "Bootstrap" }
        ];

        const balls = [];
        let pitWidth = 0;
        let pitHeight = 0;
        const mouse = { x: -9999, y: -9999 };
        const BALL_SIZE = 60;

        function updatePitSize() {
            const rect = heroSection.getBoundingClientRect();
            pitWidth = rect.width;
            pitHeight = rect.height;
            if (!pitHeight || pitHeight < 200) pitHeight = window.innerHeight;
            if (!pitWidth || pitWidth < 200) pitWidth = window.innerWidth;
        }

        function createBall(icon, index, total) {
            const ball = document.createElement("div");
            ball.className = "tech-ball";
            if (icon.invert) ball.classList.add("github");
            ball.innerHTML = `<img src="${icon.url}" alt="${icon.alt}" onerror="this.parentElement.style.display='none'">`;
            techPit.appendChild(ball);

            const cols = Math.ceil(Math.sqrt(total * (pitWidth / Math.max(pitHeight, 1))));
            const rows = Math.ceil(total / cols);

            const col = index % cols;
            const row = Math.floor(index / cols);

            const cellW = pitWidth / cols;
            const cellH = pitHeight / rows;

            const x = (col * cellW) + (Math.random() * Math.max(1, cellW - BALL_SIZE));
            const y = (row * cellH) + (Math.random() * Math.max(1, cellH - BALL_SIZE));

            balls.push({
                element: ball,
                size: BALL_SIZE,
                radius: BALL_SIZE / 2,
                x: Math.max(0, Math.min(x, Math.max(0, pitWidth - BALL_SIZE))),
                y: Math.max(0, Math.min(y, Math.max(0, pitHeight - BALL_SIZE))),
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2
            });
        }

        function initBalls() {
            updatePitSize();
            techIcons.forEach((icon, index) => createBall(icon, index, techIcons.length));
            animateBalls();
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                initBalls();
            });
        });

        document.addEventListener("mousemove", function (event) {
            const rect = techPit.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        });

        document.addEventListener("mouseleave", function () {
            mouse.x = -9999;
            mouse.y = -9999;
        });

        window.addEventListener("resize", function () {
            updatePitSize();
        });

        function animateBalls() {
            const W = pitWidth;
            const H = pitHeight;

            balls.forEach((b, i) => {
                const dxMouse = (b.x + b.radius) - mouse.x;
                const dyMouse = (b.y + b.radius) - mouse.y;
                const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

                if (distMouse < 130 && distMouse > 0) {
                    const force = (130 - distMouse) / 130;
                    b.vx += (dxMouse / distMouse) * force * 2.5;
                    b.vy += (dyMouse / distMouse) * force * 2.5;
                }

                b.x += b.vx;
                b.y += b.vy;

                b.vx *= 0.98;
                b.vy *= 0.98;

                const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
                if (speed < 0.3) {
                    b.vx += (Math.random() - 0.5) * 0.5;
                    b.vy += (Math.random() - 0.5) * 0.5;
                }

                if (b.x <= 0) { b.x = 0; b.vx = Math.abs(b.vx) * 0.9; }
                if (b.x + b.size >= W) { b.x = W - b.size; b.vx = -Math.abs(b.vx) * 0.9; }
                if (b.y <= 0) { b.y = 0; b.vy = Math.abs(b.vy) * 0.9; }
                if (b.y + b.size >= H) { b.y = H - b.size; b.vy = -Math.abs(b.vy) * 0.9; }

                for (let j = i + 1; j < balls.length; j++) {
                    const other = balls[j];
                    const dx = (b.x + b.radius) - (other.x + other.radius);
                    const dy = (b.y + b.radius) - (other.y + other.radius);
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const minDist = b.radius + other.radius;

                    if (dist < minDist && dist > 0) {
                        const angle = Math.atan2(dy, dx);
                        const overlap = (minDist - dist) / 2;

                        b.x += Math.cos(angle) * overlap;
                        b.y += Math.sin(angle) * overlap;
                        other.x -= Math.cos(angle) * overlap;
                        other.y -= Math.sin(angle) * overlap;

                        const nx = dx / dist;
                        const ny = dy / dist;
                        const dvx = b.vx - other.vx;
                        const dvy = b.vy - other.vy;
                        const dotProduct = dvx * nx + dvy * ny;

                        if (dotProduct > 0) {
                            const impulse = dotProduct * 0.9;
                            b.vx -= impulse * nx;
                            b.vy -= impulse * ny;
                            other.vx += impulse * nx;
                            other.vy += impulse * ny;
                        }
                    }
                }

                b.element.style.transform = `translate(${b.x}px, ${b.y}px)`;
            });

            requestAnimationFrame(animateBalls);
        }
    }


    /* ================= CURRENT YEAR ================= */

    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector(".footer-bottom span");

    if (footerYear) {
        footerYear.textContent = `© ${currentYear} Inshal Akber. All rights reserved.`;
    }


    /* =========================================================
       SERVICES 3D CAROUSEL  (autoplay, drag/swipe, arrows, keyboard, mouse parallax)
       ========================================================= */
    (function initServicesCarousel() {
        const track = document.getElementById("servicesTrack");
        const container = document.getElementById("servicesCarousel");
        if (!track || !container) return;

        const cards = Array.from(track.querySelectorAll(".svc-card"));
        const total = cards.length;
        const prevBtn = document.getElementById("svcPrev");
        const nextBtn = document.getElementById("svcNext");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let active = 0;
        let entered = false;
        let autoTimer = null;
        let hovering = false;
        let dragging = false;
        let dragStartX = 0;
        let dragMoved = 0;
        let wheelAcc = 0;
        let wheelTimer = null;

        function spacing() {
            const cw = cards[0].offsetWidth || 380;
            const room = container.clientWidth / 2 - cw * 0.34;
            return Math.max(cw * 0.34, Math.min(cw * 0.9, room));
        }

        function layout() {
            const gap = spacing();
            cards.forEach((card, i) => {
                let d = ((i - active) % total + total) % total;
                if (d > total / 2) d -= total;           // -1 | 0 | 1 (shortest way round)
                const abs = Math.abs(d);

                card.classList.toggle("active", d === 0);
                card.classList.toggle("is-side", abs === 1);

                if (!entered) {                           // stacked before the entrance animation
                    card.style.transform = "translateX(0) translateZ(-260px) scale(.7)";
                    card.style.opacity = 0;
                    card.style.zIndex = 1;
                    return;
                }
                if (d === 0) {
                    card.style.transform = "translateX(0) translateZ(0) rotateY(0deg) scale(1)";
                    card.style.opacity = 1;
                    card.style.zIndex = 10;
                } else if (abs === 1) {
                    card.style.transform =
                        `translateX(${d * gap}px) translateZ(-150px) rotateY(${-d * 32}deg) scale(.86)`;
                    card.style.opacity = 0.78;
                    card.style.zIndex = 5;
                } else {
                    card.style.transform = `translateX(${Math.sign(d) * gap * 1.4}px) translateZ(-300px) scale(.6)`;
                    card.style.opacity = 0;
                    card.style.zIndex = 1;
                }
            });
        }

        function go(index) {
            active = ((index % total) + total) % total;
            layout();
            restartAuto();
        }
        const next = () => go(active + 1);
        const prev = () => go(active - 1);

        /* ---- autoplay ---- */
        function restartAuto() {
            clearInterval(autoTimer);
            if (reduceMotion) return;
            autoTimer = setInterval(() => {
                if (!hovering && !dragging && !document.hidden) { active = (active + 1) % total; layout(); }
            }, 5500);
        }

        /* ---- entrance animation (runs once when scrolled into view) ---- */
        layout();
        new IntersectionObserver((entries, obs) => {
            if (!entries[0].isIntersecting) return;
            obs.disconnect();
            cards.forEach((c, i) => { c.style.transitionDelay = (i * 90) + "ms"; });
            entered = true;
            layout();
            setTimeout(() => cards.forEach(c => { c.style.transitionDelay = ""; }), 1100);
            restartAuto();
        }, { threshold: 0.25 }).observe(container);

        /* ---- click on a side card ---- */
        cards.forEach((card, i) => {
            card.addEventListener("click", e => {
                if (dragMoved > 6) { e.preventDefault(); return; }
                if (active !== i) go(i);
            });
        });

        /* ---- arrows + keyboard ---- */
        if (prevBtn) prevBtn.addEventListener("click", prev);
        if (nextBtn) nextBtn.addEventListener("click", next);
        container.addEventListener("keydown", e => {
            if (e.key === "ArrowRight") { e.preventDefault(); next(); }
            if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
        });

        /* ---- drag / swipe (mouse + touch) ---- */
        container.addEventListener("pointerdown", e => {
            if (e.target.closest(".svc-arrow")) return;
            dragging = true; dragMoved = 0; dragStartX = e.clientX;
            container.classList.add("is-dragging");
        });
        window.addEventListener("pointermove", e => {
            if (!dragging) return;
            dragMoved = Math.max(dragMoved, Math.abs(e.clientX - dragStartX));
        });
        window.addEventListener("pointerup", e => {
            if (!dragging) return;
            dragging = false;
            container.classList.remove("is-dragging");
            const dx = e.clientX - dragStartX;
            if (Math.abs(dx) > 55) { dx < 0 ? next() : prev(); }
            setTimeout(() => { dragMoved = 0; }, 0);
        });
        window.addEventListener("pointercancel", () => { dragging = false; container.classList.remove("is-dragging"); });

        /* ---- trackpad horizontal swipe ---- */
        container.addEventListener("wheel", e => {
            if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
            e.preventDefault();
            wheelAcc += e.deltaX;
            if (wheelAcc > 80) { next(); wheelAcc = 0; }
            else if (wheelAcc < -80) { prev(); wheelAcc = 0; }
            clearTimeout(wheelTimer);
            wheelTimer = setTimeout(() => { wheelAcc = 0; }, 200);
        }, { passive: false });

        /* ---- hover: pause autoplay + mouse parallax / glare on the active card ---- */
        container.addEventListener("pointerenter", () => { hovering = true; });
        container.addEventListener("pointerleave", () => {
            hovering = false;
            cards.forEach(c => { c.style.removeProperty("--mx"); c.style.removeProperty("--my"); });
        });
        container.addEventListener("pointermove", e => {
            const card = track.querySelector(".svc-card.active");
            if (!card || reduceMotion) return;
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width;
            const y = (e.clientY - r.top) / r.height;
            card.style.setProperty("--mx", x.toFixed(3));
            card.style.setProperty("--my", y.toFixed(3));
        });

        window.addEventListener("resize", layout);
    })();


});