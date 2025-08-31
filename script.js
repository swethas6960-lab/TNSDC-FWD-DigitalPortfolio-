/* =========================

   script.js — Architect Portfolio

   ========================= */

// Smooth scroll for nav links

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", e => {

    if (link.hash) {

      e.preventDefault();

      document.querySelector(link.hash).scrollIntoView({

        behavior: "smooth",

        block: "start"

      });

    }

  });

});

// Header shrink effect on scroll

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    header.classList.add("shrink");

  } else {

    header.classList.remove("shrink");

  }

});

// Mobile menu toggle

const menuBtn = document.createElement("button");

menuBtn.className = "mobile-menu-btn";

menuBtn.innerHTML = "☰";

document.querySelector(".header-inner")?.appendChild(menuBtn);

menuBtn.addEventListener("click", () => {

  const nav = document.querySelector("nav ul");

  nav.style.display = nav.style.display === "flex" ? "none" : "flex";

});

// Contact form validation

const form = document.querySelector(".contact form");

if (form) {

  form.addEventListener("submit", e => {

    e.preventDefault();

    const name = form.querySelector('input[type="text"]');

    const email = form.querySelector('input[type="email"]');

    const message = form.querySelector("textarea");

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {

      alert("Please fill in all fields.");

      return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {

      alert("Please enter a valid email address.");

      return;

    }

    alert("✅ Thank you! Your message has been sent.");

    form.reset();

  });

}

// Reveal elements on scroll (fade-in)

const revealElements = document.querySelectorAll(".fade-in, section");

const revealOnScroll = () => {

  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {

    const rect = el.getBoundingClientRect();

    if (rect.top < triggerBottom) {

      el.classList.add("visible");

    }

  });

};

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);