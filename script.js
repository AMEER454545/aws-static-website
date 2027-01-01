
/* =========================================
   CLOUDFORGE - JAVASCRIPT
========================================= */


/* ---------- SELECT ELEMENTS ---------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const themeToggle = document.getElementById("themeToggle");

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectSearch = document.getElementById("projectSearch");

const projectCount = document.getElementById("projectCount");
const noResults = document.getElementById("noResults");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const backToTop = document.getElementById("backToTop");


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after selecting a navigation link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

        menuToggle.textContent = "☰";

    });

});


// Close mobile menu if the screen becomes desktop-sized

window.addEventListener("resize", () => {

    if (window.innerWidth > 600) {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


/* =========================================
   2. DARK AND LIGHT MODE
========================================= */

function updateThemeButton() {

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

}


// Load previously saved theme

const savedTheme = localStorage.getItem("cloudforge-theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

}

updateThemeButton();


// Toggle theme

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    localStorage.setItem(
        "cloudforge-theme",
        isLight ? "light" : "dark"
    );

    updateThemeButton();

});


/* =========================================
   3. PROJECT FILTERING AND SEARCH
========================================= */

let currentFilter = "all";


function filterProjects() {

    const searchText = projectSearch.value.trim().toLowerCase();

    let visibleProjects = 0;


    projectCards.forEach(card => {

        const category = card.dataset.category;

        const content = card.textContent.toLowerCase();


        // Check selected category

        const matchesCategory =
            currentFilter === "all" ||
            category === currentFilter;


        // Check search text

        const matchesSearch = content.includes(searchText);


        // Show or hide card

        const shouldShow = matchesCategory && matchesSearch;

        card.hidden = !shouldShow;


        if (shouldShow) {

            visibleProjects++;

        }

    });


    // Update project count

    projectCount.textContent =
        `Showing ${visibleProjects} of ${projectCards.length} projects`;


    // Show message when no projects match

    noResults.hidden = visibleProjects !== 0;

}


// Filter button events

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");

        currentFilter = button.dataset.filter;

        filterProjects();

    });

});


// Search as the user types

projectSearch.addEventListener("input", filterProjects);


// Initial count

filterProjects();


/* =========================================
   4. CONTACT FORM
========================================= */

// IMPORTANT:
// Replace this address with your real email.

const recipientEmail = "your-email@example.com";


contactForm.addEventListener("submit", event => {

    event.preventDefault();


    // Get form values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Basic validation

    if (name.length < 2) {

        formStatus.textContent =
            "Please enter a name with at least 2 characters.";

        return;

    }


    if (!email || !email.includes("@")) {

        formStatus.textContent =
            "Please enter a valid email address.";

        return;

    }


    if (message.length < 10) {

        formStatus.textContent =
            "Your message must contain at least 10 characters.";

        return;

    }


    // Prepare email subject and body

    const subject = encodeURIComponent(
        "Portfolio enquiry from " + name
    );


    const body = encodeURIComponent(

        "Hello,\n\n" +

        "I am contacting you through your portfolio website.\n\n" +

        "Name: " + name + "\n" +

        "Email: " + email + "\n\n" +

        "Message:\n" + message

    );


    // Open the visitor's email application

    const mailtoLink =
        `mailto:${recipientEmail}?subject=${subject}&body=${body}`;


    formStatus.textContent =
        "Opening your email application...";


    window.location.href = mailtoLink;

});


/* =========================================
   5. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(

    ".about-card, " +
    ".skill-card, " +
    ".project-card, " +
    ".contact-card"

);


const observer = new IntersectionObserver(

    (entries, observerInstance) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observerInstance.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


// Observe each element

revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


/* =========================================
   6. BACK TO TOP BUTTON
========================================= */

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =========================================
   7. AUTOMATIC FOOTER YEAR
========================================= */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* =========================================
   8. WEBSITE READY
========================================= */

console.log("CloudForge website loaded successfully!");

console.log("All interactive features initialized.");
