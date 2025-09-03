// Smooth scroll to section

function scrollToSection(id) {

  document.getElementById(id).scrollIntoView({ behavior: "smooth" });

}

// Contact form validation

const form = document.getElementById("contactForm");

const response = document.getElementById("formResponse");

form.addEventListener("submit", function (e) {

  e.preventDefault();

  response.textContent = "✅ Thanks for reaching out! I'll get back to you soon.";

  response.style.color = "green";

  form.reset();

});