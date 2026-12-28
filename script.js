// ===============================
// MOBILE NAVIGATION
// ===============================

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {

    nav.classList.toggle("open");

});


// Close mobile menu after clicking a link

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

    });

});


// ===============================
// CLEAN SINGLE-PAGE NAVIGATION
// ===============================

// Scroll to sections without adding a hash to the browser URL.
// This keeps the visitor on the Vercel domain and preserves the
// existing section IDs, layout, and navigation styling.

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href").slice(1);
        const target = document.getElementById(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


// Find all elements that should animate

document
    .querySelectorAll(".reveal")
    .forEach(element => {

        observer.observe(element);

    });
