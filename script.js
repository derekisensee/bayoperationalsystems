const currentYear = new Date().getFullYear();
const footer = document.querySelector(".site-footer p");

if (footer) {
  footer.textContent = `© ${currentYear} Bay Operational Systems - All Rights Reserved`;
}
