
// CONTACT FORM 

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const formStatus = document.getElementById("formStatus");

    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please fill in all fields.";
        return;

    }

    formStatus.textContent =
        "Your form is valid! Email delivery will be configured soon.";

    contactForm.reset();

});
// ===== MOBILE NAVIGATION =====

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});