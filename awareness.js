
// SELECT MENU BUTTON
const menuBtn = document.getElementById("menu-btn");

// SELECT NAVIGATION
const navbar = document.getElementById("navbar");


// MOBILE NAVIGATION

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("show")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


// AUTOMATIC COPYRIGHT YEAR

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
