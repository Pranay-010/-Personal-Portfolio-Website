
// ===== CONTACT FORM =====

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
