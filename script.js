const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

const menuLinks = mobileMenu.querySelectorAll("a");

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});


const subscribeForm = document.getElementById("subscribe-form");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

subscribeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (email === "") {
    message.textContent = "Please enter your email address.";
    message.className = "mt-3 text-sm text-red-500";
    return;
  }

  message.textContent = "Thanks! You are successfully subscribed.";
  message.className = "mt-3 text-sm text-green-600";

  emailInput.value = "";
});


const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 5) {
    navbar.classList.add(
      "fixed",
      "top-0",
      "left-0",
      "right-0",
      "z-50",
      "bg-white",
      "shadow-md",
      "px-5",
      "py-4"
    );
  } else {
    navbar.classList.remove(
      "fixed",
      "top-0",
      "left-0",
      "right-0",
      "z-50",
      "bg-white",
      "shadow-md",
      "px-5",
      "py-4"
    );
  }
});