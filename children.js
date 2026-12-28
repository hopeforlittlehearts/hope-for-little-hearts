document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", function () {

            navbar.classList.toggle("show");

            const icon = menuBtn.querySelector("i");

            if (navbar.classList.contains("show")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

                menuBtn.setAttribute("aria-label", "Close navigation menu");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

                menuBtn.setAttribute("aria-label", "Open navigation menu");

            }

        });


        // CLOSE MENU AFTER CLICKING A LINK

        const navLinks = navbar.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("show");

                const icon = menuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

                menuBtn.setAttribute("aria-label", "Open navigation menu");

            });

        });


        // CLOSE MENU WHEN CLICKING OUTSIDE

        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {

                navbar.classList.remove("show");

                const icon = menuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

                menuBtn.setAttribute("aria-label", "Open navigation menu");

            }

        });

    }


    // AUTOMATIC COPYRIGHT YEAR

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});