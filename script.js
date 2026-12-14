
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// CLOSE MENU WHEN A LINK IS CLICKED
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// CONTACT FORM DEMONSTRATION

// INITIALIZE EMAILJS
emailjs.init({
    publicKey: "aLfJf2661VgOMnd0h"
});

// CONTACT FORM

document.addEventListener("DOMContentLoaded", function () {

    console.log("YouScreen JavaScript loaded!");

    // Initialize EmailJS
    emailjs.init({
        publicKey: "aLfJf2661VgOMnd0h"
    });

    // Find the contact form
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        console.error("Contact form not found!");
        return;
    }

    console.log("Contact form connected!");

    // Handle form submission
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        console.log("Send button clicked!");

        const submitBtn = document.getElementById("submitBtn");
        const formMessage = document.getElementById("formMessage");

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        emailjs.sendForm(
            "service_tip1xbp",
            "template_cxscqb2",
            contactForm
        )

        .then(function (response) {

            console.log("Email sent!", response);

            formMessage.textContent =
                "Thank you! Your message has been sent successfully.";

            contactForm.reset();

        })

        .catch(function (error) {

            console.error("EmailJS Error:", error);

            formMessage.textContent =
                "Message not sent: " +
                (error.text || error.message || "Please try again.");

        })

        .finally(function () {

            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message";

        });

    });

});
