// ==============================
// SMOOTH TEXT ANIMATION
// ==============================

const typingText = document.querySelector(".typing-text");

const words = [
    "Software Engineering Student",
    "Aspiring Software Engineer",
    "Web Development Enthusiast",
    "Technology Enthusiast"
];

let wordIndex = 0;

if (typingText) {

    typingText.textContent = words[0];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (!reducedMotion.matches) {

        setInterval(() => {

            typingText.classList.add("fade-out");

            setTimeout(() => {

                wordIndex = (wordIndex + 1) % words.length;

                typingText.textContent = words[wordIndex];

                typingText.classList.remove("fade-out");
                typingText.classList.add("fade-in");

                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        typingText.classList.remove("fade-in");
                    });
                });

            }, 350);

        }, 3000);

    }
}


// ==============================
// MOBILE NAVIGATION MENU
// ==============================

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

function closeMenu() {

    navbar.classList.remove("open");

    menuIcon.innerHTML = '<i class="bx bx-menu"></i>';

    menuIcon.setAttribute("aria-expanded", "false");

}

menuIcon.addEventListener("click", function () {

    const isOpen = navbar.classList.toggle("open");

    menuIcon.innerHTML = isOpen
        ? '<i class="bx bx-x"></i>'
        : '<i class="bx bx-menu"></i>';

    menuIcon.setAttribute("aria-expanded", String(isOpen));

});


// Close menu after clicking a link

document.querySelectorAll(".navbar a").forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    document.documentElement.classList.add("js-enabled");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    revealElements.forEach(function (element) {

        observer.observe(element);

    });

}


// ==============================
// ACTIVE NAVIGATION LINK
// ==============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");
const backToTop = document.querySelector("#back-to-top");

function handleScroll() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10
    ) {

        currentSection = "contact";

    }

    navLinks.forEach(function (link) {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

    // Back to Top Button

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 400
    );

}

window.addEventListener("scroll", handleScroll, {
    passive: true
});

handleScroll();


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();

    const email = document.querySelector("#email").value.trim();

    const subject = document.querySelector("#subject").value.trim();

    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please fill in all fields.";

        return;

    }

    const emailBody =
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message;

    const mailtoLink =
        "mailto:251-35-445@diu.edu.bd" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(emailBody);

    formStatus.textContent =
        "Your message is ready. Please send it from your email application.";

    window.location.href = mailtoLink;

});


// ==============================
// AUTOMATIC FOOTER YEAR
// ==============================

document.querySelector("#year").textContent =
    new Date().getFullYear();
