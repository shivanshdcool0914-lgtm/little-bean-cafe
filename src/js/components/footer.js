// ==================================================
// FOOTER
// ==================================================

// ==================================================
// COPYRIGHT YEAR
// ==================================================

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// ==================================================
// BACK TO TOP
// ==================================================

const backToTopButton = document.querySelector("#back-to-top");

if (backToTopButton) {
    backToTopButton.addEventListener("click", (event) => {
        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}