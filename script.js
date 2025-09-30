// Scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Handle contact form submission
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  formMsg.textContent = "Thank you! Your message has been sent.";
  form.reset();
});
