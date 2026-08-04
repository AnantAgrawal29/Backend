const overlay = document.querySelector(".overlay");
const menuBtn = document.querySelector(".menu-btn");
const overlayMenuBtn = document.querySelector(".overlay .menu-btn");

menuBtn.addEventListener("click", function () {
  overlay.classList.remove("hidden");
});

overlayMenuBtn.addEventListener("click", function (e) {
  overlay.classList.add("hidden");
  console.log(e.target);
});

overlay.addEventListener("click", function (e) {
  overlay.classList.add("hidden");
  console.log(e.target);
});
