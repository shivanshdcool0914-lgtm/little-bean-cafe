
/* ==================================================
   NOTIFICATION SYSTEM
================================================== */

// ==================================================
// CONSTANTS
// ==================================================

const notificationContainer = document.querySelector(
    "#notification-container"
);

// ==================================================
// SHOW NOTIFICATION
// ==================================================

export function showNotification(message, type = "info", title = "") {

    if (!notificationContainer) return;

    const icons = {
        success: "bi-check-circle-fill",
        error: "bi-x-circle-fill",
        warning: "bi-exclamation-triangle-fill",
        info: "bi-info-circle-fill"
    };

    const titles = {
        success: "Success",
        error: "Error",
        warning: "Warning",
        info: "Information"
    };

    const toast = document.createElement("div");

    toast.className = `toast notification-toast notification-${type}`;
    toast.setAttribute("role", "status");

    toast.innerHTML = `
        <div class="toast-header">
            <i class="bi ${icons[type] || icons.info} me-2"></i>
            <strong class="me-auto">
                ${title || titles[type] || titles.info}
            </strong>
            <button
                type="button"
                class="btn-close"
                aria-label="Close"
            ></button>
        </div>

        <div class="toast-body"></div>
    `;

    toast.querySelector(".toast-body").textContent = message;

    notificationContainer.appendChild(toast);

    // ==================================================
    // ANIMATION & REMOVAL
    // ==================================================

    requestAnimationFrame(() => {
        toast.classList.add("show", "notification-visible");
    });

    let hideTimer;

    function hideNotification() {

        if (toast.classList.contains("notification-exiting")) return;

        clearTimeout(hideTimer);

        toast.classList.remove("notification-visible");
        toast.classList.add("notification-exiting");

        toast.addEventListener("animationend", () => {
            toast.classList.remove("show");
            toast.remove();
        }, { once: true });

    }

    // ==================================================
    // CLOSE BUTTON
    // ==================================================

    toast.querySelector(".btn-close").addEventListener(
        "click",
        hideNotification
    );

    // ==================================================
    // AUTO HIDE
    // ==================================================

    hideTimer = setTimeout(hideNotification, 4000);

}