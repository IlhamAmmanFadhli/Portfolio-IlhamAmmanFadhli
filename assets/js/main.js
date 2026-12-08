
/* =========================================
   ILHAM AMMAN FADHLI
   PORTFOLIO INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 01. MOBILE NAVIGATION
    // =====================================

    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (navToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove("open");

            navToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            navToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );
        }

        navToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            navToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            navToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation"
                    : "Open navigation"
            );

        });


        // Close menu after selecting a link

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });


        // Close menu with Escape key

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }


    // =====================================
    // 02. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-content, " +
        ".education-card, " +
        ".expertise-item, " +
        ".project-card, " +
        ".experience-item, " +
        ".contact-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );


        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }

});
