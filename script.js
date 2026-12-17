
/* =========================================
   EMAILJS CONTACT FORM
========================================= */

emailjs.init({
    publicKey: "s7uJ9aHbvDIEGev2V"
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        emailjs.sendForm(
            "service_nyw0vli",
            "template_bfovad8",
            contactForm
        ).then(
            function () {
                alert("Message sent successfully!");
                contactForm.reset();
            },
            function (error) {
                alert("Failed to send message. Please try again.");
                console.error("EmailJS Error:", error);
            }
        );
    });
}


/* =========================================
   ELEGANT SCROLL REVEAL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const animatedElements = document.querySelectorAll(
        ".about-content, .section-title, .skills-intro, " +
        ".skill-card, .projects-intro, .project-card, " +
        ".contact-intro, .contact-card, .contact-form, " +
        ".certificate-card"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        animatedElements.forEach(element => {
            element.classList.add("active");
        });
        return;
    }

    animatedElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
});


/* =========================================
   PROFESSIONAL TECHNOLOGY NETWORK BACKGROUND
========================================= */

(() => {

    const canvas = document.getElementById("tech-background");

    if (!canvas) {
        console.error("Tech background canvas not found!");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let particles = [];
    let animationFrame;

    const connectionDistance = 145;
    const particleSpeed = 0.35;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function resizeCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const particleCount = Math.min(
            90,
            Math.max(35, Math.floor(window.innerWidth / 15))
        );

        particles = Array.from(
            { length: particleCount },
            () => ({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * particleSpeed,
                vy: (Math.random() - 0.5) * particleSpeed
            })
        );

        drawNetwork();
    }

    function drawNetwork() {

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        // Draw connections between nearby nodes
        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {

                    const opacity =
                        (1 - distance / connectionDistance) * 0.3;

                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);

                    ctx.strokeStyle =
                        `rgba(167, 139, 250, ${opacity})`;

                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        // Draw small square digital nodes
        particles.forEach(particle => {

            ctx.fillStyle = "rgba(196, 181, 253, 0.8)";

            ctx.fillRect(
                particle.x - 1.2,
                particle.y - 1.2,
                2.4,
                2.4
            );
        });
    }

    function animateNetwork() {

        particles.forEach(particle => {

            particle.x += particle.vx;
            particle.y += particle.vy;

            if (
                particle.x < 0 ||
                particle.x > window.innerWidth
            ) {
                particle.vx *= -1;
            }

            if (
                particle.y < 0 ||
                particle.y > window.innerHeight
            ) {
                particle.vy *= -1;
            }
        });

        drawNetwork();

        animationFrame = requestAnimationFrame(animateNetwork);
    }

    resizeCanvas();

    if (!reduceMotion) {
        animateNetwork();
    }

    window.addEventListener("resize", () => {
        cancelAnimationFrame(animationFrame);
        resizeCanvas();

        if (!reduceMotion) {
            animateNetwork();
        }
    });

})();
