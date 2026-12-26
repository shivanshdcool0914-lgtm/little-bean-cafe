
/* ==================================================
   MENU DETAILS MODAL
================================================== */

/* ==================================================
   SELECT ELEMENTS
================================================== */

const modalElement = document.querySelector("#menuDetailsModal");

const modalIcon = document.querySelector("#menuModalIcon");
const modalCategory = document.querySelector("#menuModalCategory");
const modalTitle = document.querySelector("#menuModalItemName");
const modalDescription = document.querySelector("#menuModalDescription");
const modalPrice = document.querySelector("#menuModalPrice");
const menuCards = document.querySelectorAll(".menu-card");
const modalRating = document.querySelector("#menuModalRating");
const modalTime = document.querySelector("#menuModalTime");
const modalAvailability = document.querySelector("#menuModalAvailability");
const modalIngredients = document.querySelector("#menuModalIngredients");

/* ==================================================
   INITIALIZE MODAL
================================================== */

if (modalElement && window.bootstrap) {

    const menuModal =
        bootstrap.Modal.getOrCreateInstance(modalElement);

    /* ==================================================
       OPEN MODAL
    ================================================== */

    menuCards.forEach((card) => {

        card.addEventListener("click", () => {

            const icon = card.querySelector(".menu-card-icon i");
            const category = card.querySelector(".menu-category");
            const title = card.querySelector(".menu-card-content h4");
            const description = card.querySelector(".menu-card-content p");
            const price = card.querySelector(".menu-price");

            if (!icon || !category || !title || !description || !price) {
                return;
            }

            modalIcon.replaceChildren();

            const newIcon = document.createElement("i");
            newIcon.className = icon.className;

            modalIcon.appendChild(newIcon);

            modalCategory.textContent = category.textContent;
            modalTitle.textContent = title.textContent;
            modalDescription.textContent = description.textContent;
            modalPrice.textContent = price.textContent;

            menuModal.show();

        });

    });

    // ==================================================
    // KEYBOARD SHORTCUTS
    // ==================================================

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Backspace" &&
            modalElement.classList.contains("show")
        ) {
            event.preventDefault();

            menuModal.hide();
        }

    });

}
