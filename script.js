(function () {
    emailjs.init({
        publicKey: "s7uJ9aHbvDIEGev2V",
    });
})();

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    emailjs.sendForm(
        "service_nyw0vli",
        "template_bfovad8",
        contactForm
    ).then(
        function () {
            alert("Message sent successfully!");
            contactForm.reset();
        },
        function (error) {
            alert("Failed to send message. Please try again.");
            console.log("EmailJS Error:", error);
        }
    );
});
