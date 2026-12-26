import { showNotification } from "./notifications.js";

/* ==================================================
   CONTACT FORM
================================================== */

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const originalText = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        // SENDING NOTIFICATION
        showNotification(
            "Please wait while we send your message.",
            "info",
            "Sending Message"
        );

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {

                contactForm.reset();

                submitButton.textContent = "Message Sent!";

                // SUCCESS NOTIFICATION
                showNotification(
                    "Your message has been sent successfully!",
                    "success",
                    "Message Sent"
                );

                setTimeout(() => {

                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;

                }, 3000);

            } else {

                throw new Error("Submission failed.");

            }

        } catch (error) {

            submitButton.textContent = "Try Again";
            submitButton.disabled = false;

            // ERROR NOTIFICATION
            showNotification(
                "Something went wrong. Please try again.",
                "error",
                "Submission Failed"
            );

        }

    });

}

// ----------------------------------------------------
