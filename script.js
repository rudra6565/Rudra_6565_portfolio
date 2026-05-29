/* =====================================
   TYPING EFFECT
===================================== */

const typingElement = document.getElementById("typing");

const words = [
    "Digital Marketing Specialist",
    "Data Analytics Enthusiast",
    "Salesforce CRM Professional",
    "Cyber Security Enthusiast",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();

/* =====================================
   CURSOR GLOW
===================================== */

const cursorGlow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    cursorGlow.style.left =
        e.clientX - 120 + "px";

    cursorGlow.style.top =
        e.clientY - 120 + "px";

});

/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(
    ".section, .skill-card, .project-card, .certificate-card, .about-card, .experience-card"
);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const elementTop =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/* =====================================
   NAVBAR SCROLL EFFECT
===================================== */

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(3,7,18,.9)";

        navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.25)";

    } else {

        navbar.style.background =
            "rgba(3,7,18,.65)";

        navbar.style.boxShadow =
            "none";

    }

});

/* =====================================
   MOBILE MENU
===================================== */

const hamburger =
document.querySelector(".hamburger");

const navLinks =
document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});

/* =====================================
   CLOSE MENU ON CLICK
===================================== */

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});

/* =====================================
   BACK TO TOP BUTTON
===================================== */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* =====================================
   SMOOTH BUTTON ANIMATION
===================================== */

const buttons =
document.querySelectorAll(
    ".btn-primary, .btn-secondary"
);

buttons.forEach(button => {

    button.addEventListener(
        "mouseenter",
        () => {

            button.style.transform =
                "translateY(-5px) scale(1.03)";

        }
    );

    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform =
                "translateY(0) scale(1)";

        }
    );

});

/* =====================================
   PROJECT CARD HOVER
===================================== */

const projectCards =
document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transform =
                "translateY(-12px)";

        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0px)";

        }
    );

});

/* =====================================
   LOADER REMOVE
===================================== */

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".loader");

    setTimeout(() => {

        loader.style.display =
            "none";

    }, 1800);

});

/* =====================================
   ACTIVE NAV LINK
===================================== */

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        if (pageYOffset >= sectionTop - 200) {

            current =
                section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active-link");

        }

    });

});