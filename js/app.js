/* =====================================
   FINDIT - MAIN APPLICATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("FindIt Application Started!");

    // 1. Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // 2. Automatic copyright year
    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


   // 3. Dynamic Profile Navbar

const guestNav = document.getElementById("guestNav");
const profileMenu = document.getElementById("profileMenu");
const profileName = document.getElementById("profileName");
const profileInitial = document.getElementById("profileInitial");

let currentUser = null;

if (typeof FindItAuth !== "undefined") {
    currentUser = FindItAuth.getCurrentUser();
}

if (currentUser) {

    // Hide Login and Get Started
    if (guestNav) {
        guestNav.style.display = "none";
    }

    // Show profile dropdown
    if (profileMenu) {
        profileMenu.style.display = "block";
    }

    // Display user name
    if (profileName) {
        profileName.textContent = currentUser.name;
    }

    // Display first letter of user's name
    if (profileInitial) {
        profileInitial.textContent =
            currentUser.name.trim().charAt(0).toUpperCase();
    }

} else {

    // Show guest options
    if (guestNav) {
        guestNav.style.display = "flex";
    }

    // Hide profile dropdown
    if (profileMenu) {
        profileMenu.style.display = "none";
    }

}
    // 4. Logout functionality
    const logoutButtons = document.querySelectorAll("[data-logout]");

    logoutButtons.forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            if (typeof FindItAuth !== "undefined") {
                FindItAuth.logout();
            } else if (typeof FindItStorage !== "undefined") {
                FindItStorage.logout();
            }

            window.location.href = "index.html";

        });

    });


    // 5. Back to top functionality
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // 6. Notification function
    window.showNotification = function (message, type = "success") {

        const notification = document.createElement("div");

        notification.className = `findit-notification ${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add("show");
        }, 10);

        setTimeout(() => {

            notification.classList.remove("show");

            setTimeout(() => {
                notification.remove();
            }, 300);

        }, 3000);

    };


    // 7. Active navigation link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

});

console.log("FindIt App.js Loaded Successfully!");