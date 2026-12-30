const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.style.color = "#dc2626";
    formStatus.textContent = "Please fill in all fields.";
    return;
  }

  formStatus.style.color = "#16a34a";
  formStatus.textContent = "Message ready! Thanks for reaching out.";
  contactForm.reset();
});
