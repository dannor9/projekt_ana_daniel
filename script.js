// Stänger dropdown vid klick!
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.getElementById('navbarNavDropdown');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navbarCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});

// Kontaktformulär validering
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Hindrar formulär att gå tillbaka till Link1.


    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    let isValid = true;

    // Validera namn
    if (!nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        nameError.textContent = "Ange namn!";
        isValid = false;
    } else {
        nameInput.classList.remove('is-invalid');
    }

    // Validera E-post
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValue) {
        emailInput.classList.add('is-invalid');
        emailError.textContent = "E-post får inte vara tomt.";
        isValid = false;
    } else if (!emailRegex.test(emailValue)) {
        emailInput.classList.add('is-invalid');
        emailError.textContent = "Felaktig inmatning för e-post.";
        isValid = false;
    } else {
        emailInput.classList.remove('is-invalid');
    }

    // Validera meddelande
    if (!messageInput.value.trim()) {
        messageInput.classList.add('is-invalid');
        messageError.textContent = "Kan inte lämnas tomt.";
        isValid = false;
    } else {
        messageInput.classList.remove('is-invalid');
    }

    // Om allt är giltigt
    if (isValid) {
        alert('Tack! Ditt meddelande har skickats.');
        this.reset(); // Rensar formuläret
    }
});