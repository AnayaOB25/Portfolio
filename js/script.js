
/* ANAYA O'BANNON PORTFOLIO
   Main JavaScript */


/* Mobile Navigation*/

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        }

    });

}


/* Automatic Footer Year */

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* Sooth Navigation */

const allNavigationLinks = document.querySelectorAll(
    '.nav-link, .footer-links a, .nav-cta, .logo, .footer-logo, .text-link, .hero-buttons a'
);

allNavigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const destination = link.getAttribute("href");

        if (destination && destination.startsWith("#")) {

            const targetSection = document.querySelector(destination);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", destination);

            }

        }

    });

});


/* Contact Form */

const portfolioEmail = "aobannon25@gmail.com";

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {

            formStatus.textContent = "Please complete all fields.";
            return;

        }

        // Prepare the email
        const subject = encodeURIComponent(
            "Portfolio Contact - " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailtoLink =
            "mailto:" + portfolioEmail +
            "?subject=" + subject +
            "&body=" + body;

        formStatus.textContent =
            "Opening your email application...";

        window.location.href = mailtoLink;

    });

}


/* Project Link Interaction */

const projectCards = document.querySelectorAll(".project-card");
