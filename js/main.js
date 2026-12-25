const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach((section) => observer.observe(section));

const enquiryForm = document.querySelector("#enquiryForm");
enquiryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = enquiryForm.querySelector(".form-status");
  const studentName = new FormData(enquiryForm).get("studentName");
  status.textContent = `Thank you, ${studentName}. Demo form submitted; connect the backend before production use.`;
  enquiryForm.reset();
});

const contactForm = document.querySelector("#contactForm");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.querySelector(".form-status").textContent =
    "Demo message captured locally. Connect the backend before production use.";
  contactForm.reset();
});

const parentLoginForm = document.querySelector("#parentLoginForm");
parentLoginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  parentLoginForm.querySelector(".form-status").textContent =
    "Secure authentication is not enabled yet. Supabase configuration is required.";
});
