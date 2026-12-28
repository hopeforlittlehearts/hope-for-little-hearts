```javascript
// =====================================
// HOPE FOR LITTLE HEARTS
// ABOUT PAGE JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", function () {

            navbar.classList.toggle("show");

            const isOpen = navbar.classList.contains("show");

            menuBtn.setAttribute("aria-expanded", isOpen);

            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

        });

        // CLOSE MENU AFTER CLICKING A LINK

        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("show");

                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.setAttribute("aria-label", "Open navigation menu");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

        // CLOSE MENU WHEN CLICKING OUTSIDE

        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {

                navbar.classList.remove("show");

                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.setAttribute("aria-label", "Open navigation menu");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        });

    }


    // AUTOMATIC FOOTER YEAR

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
```