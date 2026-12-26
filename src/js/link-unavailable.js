
/* ==================================================
   LINK UNAVAILABLE MODAL
================================================== */

// SELECT ELEMENTS

const unavailableLinks = document.querySelectorAll(
    "[data-unavailable-link]"
);

const unavailableModalElement = document.querySelector(
    "#linkUnavailableModal"
);

// INITIALIZATION

if (unavailableModalElement && window.bootstrap) {

    const unavailableModal =
        bootstrap.Modal.getOrCreateInstance(
            unavailableModalElement
        );

    // SOCIAL MEDIA LINKS

    unavailableLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            unavailableModal.show();

        });

    });

}
