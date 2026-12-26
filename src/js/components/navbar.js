
/* ==================================================
   NAVBAR
================================================== */

// ==================================================
// RESET URL AFTER RELOAD
// ==================================================

if (
    performance.getEntriesByType("navigation")[0]?.type === "reload"
) {
    const basePath = document.querySelector("base")?.getAttribute("href") || "/";
    const homepagePath = `${basePath}pages/index.html`;

    history.replaceState(
        null,
        "",
        homepagePath
    );
}

// ==================================================
// CONSTANTS
// ==================================================

const navbarLinks = document.querySelectorAll(
    "#main-navbar .nav-link"
);

const sections = document.querySelectorAll(
    "main section[id]"
);

const basePath = document.querySelector("base")?.getAttribute("href") || "/";

const sectionRoutes = {
    home: "home",
    about: "about",
    menu: "menu",
    story: "story",
    contact: "contact"
};

// ==================================================
// UPDATE ACTIVE LINK
// ==================================================

function updateActiveLink() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });

    navbarLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

}

// ==================================================
// UPDATE URL
// ==================================================

function updateSectionURL(sectionId, replace = false) {

    const sectionName = sectionRoutes[sectionId];

    if (!sectionName) return;

    const route = `${basePath}pages/index.html/${sectionName}`;

    if (replace) {

        history.replaceState(
            { section: sectionId },
            "",
            route
        );

    } else {

        history.pushState(
            { section: sectionId },
            "",
            route
        );

    }

}

// ==================================================
// UPDATE URL ON SCROLL
// ==================================================

let currentRoute = "";

function updateURLOnScroll() {

    let activeSection = "";

    sections.forEach((section) => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 150) {
            activeSection = section.id;
        }

    });

    if (!activeSection || activeSection === currentRoute) return;

    currentRoute = activeSection;

    updateSectionURL(activeSection, true);

}

// ==================================================
// SECTION NAVIGATION
// ==================================================

document.addEventListener("click", (event) => {

    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    const targetId = link.getAttribute("href").slice(1);

    if (!sectionRoutes[targetId]) return;

    const targetElement = document.getElementById(targetId);

    if (!targetElement) return;

    event.preventDefault();

    currentRoute = targetId;

    targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    updateSectionURL(targetId);

});

// ==================================================
// BROWSER BACK & FORWARD
// ==================================================

window.addEventListener("popstate", (event) => {

    const sectionId = event.state?.section;

    if (!sectionId) return;

    const targetElement = document.getElementById(sectionId);

    if (!targetElement) return;

    currentRoute = sectionId;

    targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// ==================================================
// EVENT LISTENERS
// ==================================================

window.addEventListener("scroll", () => {
    updateActiveLink();
    updateURLOnScroll();
});

window.addEventListener("load", () => {
    updateActiveLink();
    updateURLOnScroll();
});

// ==================================================
// MOBILE NAVBAR
// ==================================================

const navbarCollapse = document.querySelector("#navbarContent");

navbarLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (
            navbarCollapse &&
            navbarCollapse.classList.contains("show")
        ) {

            const collapseInstance =
                bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

            collapseInstance.hide();

        }

    });

});

// ----------------------------------------------------------------
