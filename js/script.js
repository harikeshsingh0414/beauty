document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("mainNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        new bootstrap.Collapse(navbarCollapse, { toggle: true });
      }
    });
  });

  const serviceSelect = document.getElementById("serviceSelect");
  document.querySelectorAll(".book-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-service");
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
    });
  });

  const bookingForm = document.getElementById("bookingForm");
  const confirmation = document.getElementById("bookingConfirmation");
  if (bookingForm && confirmation) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const service = serviceSelect.value;
      const date = document.getElementById("bookingDate").value;
      confirmation.textContent = `Thank you, ${name}! Your ${service} appointment request for ${date} has been noted by Pushpaa Makeovers. Call 9582168858 for urgent queries.`;
      confirmation.classList.remove("d-none");
      bookingForm.reset();
    });
  }
});
