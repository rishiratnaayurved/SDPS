const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const isClassesPage = window.location.pathname.includes("/classes/");
const assetPrefix = isClassesPage ? "../" : "";
if (!document.querySelector('link[href$="css/classes.css"]')) {
  const classesCss = document.createElement("link");
  classesCss.rel = "stylesheet";
  classesCss.href = `${assetPrefix}css/classes.css`;
  document.head.appendChild(classesCss);
}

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

const inClassesFolder = window.location.pathname.includes("/classes/");
const sitePrefix = inClassesFolder ? "../" : "";
const academicsLink = document.querySelector(".main-nav a[href$='academics.html']");

if (academicsLink && !academicsLink.closest(".nav-dropdown")) {
  const dropdown = document.createElement("div");
  dropdown.className = "nav-dropdown";
  dropdown.innerHTML = `
    <a href="${sitePrefix}academics.html" class="active">Academics <span class="dropdown-arrow">⌄</span></a>
    <div class="dropdown-menu">
      <a href="${sitePrefix}all-classes.html"><strong>All Classes</strong><small>Nursery to Class 10</small></a>
      <a href="${sitePrefix}classes/nursery.html">Nursery</a>
      <a href="${sitePrefix}classes/lkg.html">LKG</a>
      <a href="${sitePrefix}classes/ukg.html">UKG</a>
      <a href="${sitePrefix}classes/class-1.html">Class 1</a>
      <a href="${sitePrefix}classes/class-2.html">Class 2</a>
      <a href="${sitePrefix}classes/class-3.html">Class 3</a>
      <a href="${sitePrefix}classes/class-4.html">Class 4</a>
      <a href="${sitePrefix}classes/class-5.html">Class 5</a>
      <a href="${sitePrefix}classes/class-6.html">Class 6</a>
      <a href="${sitePrefix}classes/class-7.html">Class 7</a>
      <a href="${sitePrefix}classes/class-8.html">Class 8</a>
      <a href="${sitePrefix}classes/class-9.html">Class 9</a>
      <a href="${sitePrefix}classes/class-10.html">Class 10</a>
    </div>`;
  academicsLink.replaceWith(dropdown);
}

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
