// Toggle Mobile Menu
function toggleMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.hamburger').classList.remove('active');
        document.querySelector('.nav-menu').classList.remove('active');
    });
});

// Form Validation and Mailto Generator
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    let isValid = true;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset errors
    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');

    if (!nameInput.value.trim()) {
        document.getElementById('name-error').style.display = 'block';
        isValid = false;
    }

    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        document.getElementById('email-error').style.display = 'block';
        isValid = false;
    }

    if (!messageInput.value.trim()) {
        document.getElementById('message-error').style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        // Construct the mailto link with the new email from CV
        const recipient = "baghddassaryan@gmail.com";
        const subject = `Portfolio Contact from ${nameInput.value.trim()}`;
        const body = `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`;
        
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        // Optional: Clear form
        this.reset();
    }
});