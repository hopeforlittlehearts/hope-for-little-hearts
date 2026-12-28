
// =====================================
// HOPE FOR LITTLE HEARTS
// DONATION PAGE JAVASCRIPT
// =====================================


// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }
    });
}


// CLOSE MOBILE MENU WHEN A LINK IS CLICKED

if (navbar) {
    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");

            const icon = menuBtn?.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }
        });
    });
}


// AUTOMATIC COPYRIGHT YEAR

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// =====================================
// DONATION AMOUNT SELECTION
// =====================================

let selectedAmount = 0;

const amountCards = document.querySelectorAll(".amount-card");
const customAmountInput = document.getElementById("customAmount");
const selectedMessage = document.getElementById("selectedMessage");


// SELECT SUGGESTED AMOUNT

amountCards.forEach(card => {

    card.addEventListener("click", () => {

        selectedAmount = Number(card.dataset.amount);

        // Remove previous selection
        amountCards.forEach(item => {
            item.classList.remove("selected");
        });

        // Highlight selected amount
        card.classList.add("selected");

        // Clear custom amount
        if (customAmountInput) {
            customAmountInput.value = "";
        }

        // Update message
        if (selectedMessage) {
            selectedMessage.textContent =
                `You selected $${selectedAmount.toLocaleString("en-US")}.`;
        }

    });

});


// =====================================
// CUSTOM DONATION AMOUNT
// =====================================

if (customAmountInput) {

    customAmountInput.addEventListener("input", () => {

        const amount = Number(customAmountInput.value);

        // Remove selected card styling
        amountCards.forEach(card => {
            card.classList.remove("selected");
        });

        if (
            Number.isSafeInteger(amount) &&
            amount > 0
        ) {

            selectedAmount = amount;

            if (selectedMessage) {
                selectedMessage.textContent =
                    `Your chosen amount is $${amount.toLocaleString("en-US")}.`;
            }

        } else {

            selectedAmount = 0;

            if (selectedMessage) {
                selectedMessage.textContent =
                    "Please enter a valid amount in US Dollars.";
            }

        }

    });

}


// =====================================
// OFFICIAL CONTACT DETAILS
// =====================================

// Replace these placeholders with verified
// official organisation contact details.

const whatsappNumber = "15876964347";

const officialEmail = "stjohndonations5@gmail.com";


// =====================================
// DONATION MESSAGE
// =====================================

function getDonationMessage() {

    if (!selectedAmount || selectedAmount <= 0) {

        alert("Please select or enter a donation amount first.");

        return null;
    }

    const formattedAmount =
        selectedAmount.toLocaleString("en-US");

    return `Hello, I would like to enquire about a donation of $${formattedAmount} to Hope For Little Hearts.

Please provide information about the official donation process and verified payment details.

Thank you.`;

}


// =====================================
// OPEN WHATSAPP
// =====================================

function openWhatsApp() {

    const message = getDonationMessage();

    if (!message) {
        return;
    }

    if (whatsappNumber.includes("X")) {

        alert("The official WhatsApp number has not been added yet.");

        return;
    }

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}


// =====================================
// OPEN EMAIL
// =====================================

function openEmail() {

    const message = getDonationMessage();

    if (!message) {
        return;
    }

    if (officialEmail.includes("example.com")) {

        alert("The official email address has not been added yet.");

        return;
    }

    const subject =
        encodeURIComponent("Donation Enquiry - Hope For Little Hearts");

    const body =
        encodeURIComponent(message);

    const emailURL =
        `mailto:${officialEmail}?subject=${subject}&body=${body}`;

    window.location.href = emailURL;

}


// =====================================
// CUSTOM DONATION BUTTONS
// =====================================

const customWhatsappBtn =
    document.getElementById("customWhatsappBtn");

const customEmailBtn =
    document.getElementById("customEmailBtn");


if (customWhatsappBtn) {

    customWhatsappBtn.addEventListener("click", openWhatsApp);

}


if (customEmailBtn) {

    customEmailBtn.addEventListener("click", openEmail);

}


// =====================================
// STANDARD CONTACT BUTTONS
// =====================================

const whatsappBtn =
    document.getElementById("whatsappBtn");

const emailBtn =
    document.getElementById("emailBtn");


if (whatsappBtn) {

    whatsappBtn.addEventListener("click", openWhatsApp);

}


if (emailBtn) {

    emailBtn.addEventListener("click", openEmail);

}
