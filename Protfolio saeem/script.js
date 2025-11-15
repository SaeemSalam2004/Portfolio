// Add a class to the header on scroll to make it stand out
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Example: Simple form submission handler
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop the default form submission

        // In a real application, you would send this data to a backend
        // For now, let's just simulate a success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Clear the form fields after submission
        contactForm.reset();
    });
}