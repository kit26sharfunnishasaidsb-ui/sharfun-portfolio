
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. PAGE LOADING ANIMATION
    // =====================================

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
        document.body.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(12px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 700,
                easing: "ease-out"
            }
        );
    }

    // =====================================
    // 2. ACTIVE NAVIGATION
    // =====================================

    const navLinks = document.querySelectorAll(".navbar a");

    let currentPage = window.location.pathname
        .split("/")
        .pop();

    if (!currentPage || currentPage === "") {
        currentPage = "index.html";
    }

    navLinks.forEach(function (link) {

        const linkPage = new URL(
            link.href,
            window.location.href
        ).pathname.split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }

    });

    // =====================================
    // 3. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".page-heading, " +
        ".about-layout, " +
        ".education-card, " +
        ".info-card, " +
        ".skills-intro, " +
        ".skill-card, " +
        ".creative-card, " +
        ".learning-banner, " +
        ".project-card, " +
        ".project-cta, " +
        ".contact-card, " +
        ".contact-message"
    );

    if (
        !prefersReducedMotion &&
        "IntersectionObserver" in window
    ) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.animate(
                            [
                                {
                                    opacity: 0,
                                    transform: "translateY(25px)"
                                },
                                {
                                    opacity: 1,
                                    transform: "translateY(0)"
                                }
                            ],
                            {
                                duration: 650,
                                easing: "ease-out",
                                fill: "both"
                            }
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    }

    // =====================================
    // 4. AUTOMATIC FOOTER YEAR
    // =====================================

    const footerYears = document.querySelectorAll(
        ".footer-year"
    );

    footerYears.forEach(function (year) {
        year.textContent = new Date().getFullYear();
    });

    // =====================================
    // 5. SMOOTH SCROLL
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") {
                    return;
                }

                const target = document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: prefersReducedMotion
                            ? "auto"
                            : "smooth",
                        block: "start"
                    });

                }

            });

        }
    );

});
