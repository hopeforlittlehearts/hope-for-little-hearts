
// ============================================
// HOPE FOR LITTLE HEARTS
// CONTACT PAGE JAVASCRIPT
// ============================================


// ============================================
// OFFICIAL CONTACT DETAILS
// ============================================

// Use the SAME email address as donate.js.
// Replace these placeholders with verified details.

const officialEmail = "stjohndonations5@gmail.com";

const whatsappNumber = "15876964347";


// ============================================
// MOBILE NAVIGATION
// ============================================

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
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        }

    });

    // Close menu after clicking a navigation link

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    });

}


// ============================================
// COPYRIGHT YEAR
// ============================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ============================================
// EMAIL US BUTTON
// ============================================

const emailContactLink =
    document.getElementById("emailContactLink");

if (emailContactLink) {

    emailContactLink.addEventListener("click", function (event) {

        event.preventDefault();

        if (officialEmail === "your-email@example.com") {

            alert("Please add your verified official Gmail address first.");

            return;

        }

        const subject = encodeURIComponent(
            "Enquiry - Hope For Little Hearts"
        );

        const body = encodeURIComponent(
            "Hello Hope For Little Hearts,\n\nI would like to make an enquiry.\n\nThank you."
        );

        window.location.href =
            `mailto:${officialEmail}?subject=${subject}&body=${body}`;

    });

}


// ============================================
// WHATSAPP BUTTON
// ============================================

const whatsappContactLink =
    document.getElementById("whatsappContactLink");

if (whatsappContactLink) {

    whatsappContactLink.addEventListener("click", function (event) {

        event.preventDefault();

        if (whatsappNumber.includes("X")) {

            alert("Please add the verified WhatsApp number first.");

            return;

        }

        const message = encodeURIComponent(
            "Hello Hope For Little Hearts,\n\nI visited your website and would like to make an enquiry.\n\nThank you."
        );

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${message}`;

        window.open(whatsappURL, "_blank");

    });

}


// ============================================
// FAQ ACCORDION
// ============================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.addEventListener("click", function () {

        item.classList.toggle("open");

        const icon = question.querySelector("i");

        if (icon) {

            if (item.classList.contains("open")) {

                icon.classList.remove("fa-plus");
                icon.classList.add("fa-minus");

            } else {

                icon.classList.remove("fa-minus");
                icon.classList.add("fa-plus");

            }

        }

    });

});


// ============================================
// CONTACT FORM
// ============================================

const contactForm = document.getElementById("contactForm");

const formNote = document.getElementById("formNote");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName =
            document.getElementById("fullName").value.trim();

        const visitorEmail =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value.trim();

        const message =
            document.getElementById("message").value.trim();


        // Check empty fields

        if (!fullName || !visitorEmail || !subject || !message) {

            formNote.textContent = "Please complete all fields.";

            return;

        }


        // Check email address

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(visitorEmail)) {

            formNote.textContent =
                "Please enter a valid email address.";

            return;

        }


        // Check official email

        if (officialEmail === "your-email@example.com") {

            formNote.textContent =
                "Please add the verified official email address first.";

            return;

        }


        // Prepare email

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(

            "Hello Hope For Little Hearts,\n\n" +

            "Name: " + fullName + "\n" +

            "Visitor Email: " + visitorEmail + "\n\n" +

            "Message:\n" + message + "\n\n" +

            "Sent through the Hope For Little Hearts website."

        );


        const emailURL =
            `mailto:${officialEmail}?subject=${emailSubject}&body=${emailBody}`;


        // Open visitor's email application

        window.location.href = emailURL;


        formNote.textContent =
            "Your email application should open with your message ready to send.";

    });

}
