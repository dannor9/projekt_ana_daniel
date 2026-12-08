// MOBILMENY

const menuButton = document.getElementById("menuButton");
const navbar = document.getElementById("navbar");

menuButton.addEventListener("click", function() {

    navbar.classList.toggle("active");

});


// STÄNG MENYN NÄR MAN KLICKAR PÅ EN LÄNK

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

    });

});


// BOKNINGSFORMULÄR

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const owner = document.getElementById("owner").value;
    const dog = document.getElementById("dog").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("date").value;
    const service = document.getElementById("service").value;

    const subject = encodeURIComponent("Bokningsförfrågan – " + dog);

    const body = encodeURIComponent(
        `Namn: ${owner}
Hund: ${dog}
E-post: ${email}
Datum: ${date}
Tjänst: ${service}`
    );

    document.getElementById("bookingMessage").textContent =
        "Ditt e-postprogram öppnas med din bokningsförfrågan.";

    window.location.href =
        `mailto:info@happypaws.se?subject=${subject}&body=${body}`;

});


// KONTAKTFORMULÄR

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    const subject = encodeURIComponent(
        "Meddelande från " + name
    );

    const body = encodeURIComponent(
        `Namn: ${name}
E-post: ${email}

Meddelande:
${message}`
    );

    window.location.href =
        `mailto:info@happypaws.se?subject=${subject}&body=${body}`;

});