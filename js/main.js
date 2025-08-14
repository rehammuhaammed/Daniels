
document.querySelectorAll('.linkes a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
var typed = new Typed("#auto-type", {
  strings: ["Larry Daniels", "Developer", "Designer"], 
  typeSpeed: 20,
  backSpeed: 20,
  loop: true,
});
