function showMessage() {
  const name = "Abdisalam Moulid";
  alert(
    "Thank you for your interest! You can reach " +
      name +
      " at abdisalammoulid@gmail.com or via the contact form.",
  );
}
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById("userName").value;
  const email = document.getElementById("userEmail").value;
  const message = document.getElementById("userMessage").value;

  // Simulate form submission
  console.log("Form Submitted:", { name, email, message });

  alert(`Success! Thank you ${name}, your message has been sent.`);

  // Clear form
  this.reset();
});
function toggleMenu() {
  const menu = document.getElementById("nav-menu");
  menu.classList.toggle("active");

  // Optional: Change icon from Bars to 'X' when open
  const icon = document.querySelector(".menu-icon i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-times");
}

// Close menu when a link is clicked (better UX)
document.querySelectorAll("nav ul li a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("nav-menu").classList.remove("active");
    document.querySelector(".menu-icon i").classList.add("fa-bars");
    document.querySelector(".menu-icon i").classList.remove("fa-times");
  });
});
