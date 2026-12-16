// ===== MOBILE NAVIGATION =====

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("open");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }

        });

    });

}


// ===== SCROLL REVEAL ANIMATION =====

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach((element, index) => {

    element.style.transitionDelay =
        `${(index % 4) * 100}ms`;

    revealObserver.observe(element);

});


// ===== SCROLL PROGRESS BAR =====

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    const progressBar =
        document.querySelector(".scroll-progress");

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

});


// ===== CONTACT FORM - AWS =====

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();

        const status =
            document.getElementById("form-status");

        const submitButton =
            contactForm.querySelector('button[type="submit"]');

        if (!name || !email || !message) {

            status.textContent = "Please fill in all fields.";
            return;

        }

        submitButton.disabled = true;
        status.textContent = "Sending your message...";

        try {

            const response = await fetch(
                "https://jlk86nif1c.execute-api.ap-south-1.amazonaws.com//contact",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        message: message
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {

                throw new Error(
                    data.message || "Submission failed"
                );

            }

            status.textContent =
                "Message sent successfully! Thank you.";

            contactForm.reset();

        } catch (error) {

            status.textContent =
                "Unable to send message. Please try again.";

            console.error("Contact Form Error:", error);

        } finally {

            submitButton.disabled = false;

        }

    });

}


// ===== VISITOR COUNTER - AWS =====

const visitorCount =
    document.getElementById("visitor-count");

if (visitorCount) {

    fetch("https://uhcv0d0eu1.execute-api.ap-south-1.amazonaws.com/count")

        .then(response => {

            if (!response.ok) {
                throw new Error("Visitor API failed");
            }

            return response.json();

        })

        .then(data => {

            visitorCount.textContent = data.count;

        })

        .catch(error => {

            visitorCount.textContent = "Unavailable";

            console.error("Visitor Counter Error:", error);

        });

}


// ===== UNIQUE VISITOR ID =====

const visitorIdElement =
    document.getElementById("visitor-id");

if (visitorIdElement) {

    let visitorId = localStorage.getItem("portfolioVisitorId");

    if (!visitorId) {

        visitorId = "VIS-" +
            Math.random().toString(36).substring(2, 10).toUpperCase();

        localStorage.setItem("portfolioVisitorId", visitorId);

    }

    visitorIdElement.textContent = visitorId;

}