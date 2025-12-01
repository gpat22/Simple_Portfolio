// script.js
document.getElementById("hireMeBtn").addEventListener("click", function() {
  alert("Thank you for your interest! Please reach out via the Contact section.");
});

document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Your message has been sent successfully!");
});
