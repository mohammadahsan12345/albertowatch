
// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for contacting Alberto Watches!");

    this.reset();
});

// Close mobile navbar after clicking a link
document.querySelectorAll(".navbar-nav .nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
        const navbar = document.querySelector(".navbar-collapse");

        if (navbar.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbar).hide();
        }
    });
});
