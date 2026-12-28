
// =====================================
// HOPE FOR LITTLE HEARTS
// HOMEPAGE JAVASCRIPT
// =====================================


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const icon = menuBtn.querySelector("i");

        if (icon) {

            if (navbar.classList.contains("show")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

                menuBtn.setAttribute("aria-label", "Close navigation menu");

            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

                menuBtn.setAttribute("aria-label", "Open navigation menu");
            }

        }

    });


    // CLOSE MENU WHEN A LINK IS CLICKED

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

            menuBtn.setAttribute("aria-label", "Open navigation menu");

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE IT

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navbar.contains(event.target);
        const clickedMenuButton = menuBtn.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {

            navbar.classList.remove("show");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

            menuBtn.setAttribute("aria-label", "Open navigation menu");

        }

    });

}


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}
