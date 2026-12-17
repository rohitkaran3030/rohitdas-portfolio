
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("active");
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navMenu a").forEach(function (link) {

  link.addEventListener("click", function () {
    navMenu.classList.remove("active");
  });

});


// AUTOMATIC CURRENT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// ANIMATE SKILL BARS

const skillBars = document.querySelectorAll(".track i");

const observer = new IntersectionObserver(function (entries) {

  entries.forEach(function (entry) {

    if (entry.isIntersecting) {

      const bar = entry.target;

      bar.style.width = bar.dataset.level;

      observer.unobserve(bar);

    }

  });

}, {
  threshold: 0.25
});

skillBars.forEach(function (bar) {
  observer.observe(bar);
});
