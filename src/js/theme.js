
/* ==================================================
   THEME SWITCHER
================================================== */

// ==================================================
// SELECT ELEMENTS
// ==================================================

const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");

// ==================================================
// APPLY THEME
// ==================================================

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    if (theme === "dark") {
        themeIcon.className = "bi bi-sun-fill";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {
        themeIcon.className = "bi bi-moon-stars-fill";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }

}

// ==================================================
// LOAD SAVED THEME
// ==================================================

const savedTheme = localStorage.getItem("cafe-theme");

applyTheme(savedTheme || "light");

// ==================================================
// THEME TOGGLE
// ==================================================

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem("cafe-theme", newTheme);

});
