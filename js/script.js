// Update these URLs when your Django projects are deployed.
const projects = [
  {
    title: "University Digital Library Management",
    category: "DJANGO WEB APPLICATION",
    description: "A digital library platform for students and teachers to explore books, manage accounts and handle borrowing activities.",
    technologies: ["Python", "Django", "HTML", "CSS", "SQLite"],
    image: "library-home.png",
    demo: "https://digital-library-management-system-f5kh.onrender.com", // Paste your deployed project URL here
    github: "https://github.com/76-sakshi/Digital-Library-Management-System" // Paste your GitHub repository URL here
  },
  {
    title: "Blood Test Management System",
    category: "DJANGO WEB APPLICATION",
    description: "A web application designed to manage patient details, blood test appointments and medical report workflows.",
    technologies: ["Python", "Django", "HTML", "CSS", "MySQL"],
    image: "bloodtest-home.png",
    demo: "https://bloodtest-management-system.onrender.com/",
    github: "https://github.com/76-sakshi/bloodtest-management-system"
  },

];

const projectsGrid = document.querySelector("#projectsGrid");

projectsGrid.innerHTML = projects.map(project => `
  <article class="project-card">
    <div class="project-thumb">
  <img src="${project.image}" alt="${project.title} homepage screenshot  "loading="lazy">
</div>
    <div class="project-body">
      <span class="project-category">${project.category}</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tech-list">
        ${project.technologies.map(item => `<span>${item}</span>`).join("")}
      </div>
      <div class="project-actions">
        ${project.demo
          ? `<a class="demo-link" href="${project.demo}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>`
          : `<span class="project-actions coming-soon">Demo coming soon</span>`}
        ${project.github
          ? `<a class="source-link" href="${project.github}" target="_blank" rel="noopener noreferrer">Source code ↗</a>`
          : `<span class="project-actions coming-soon">Code soon</span>`}
      </div>
    </div>
  </article>
`).join("");

// Mobile navigation
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".nav-link, .nav-cta").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Animated role text
const roleElement = document.querySelector("#typedRole");
const roles = ["Python & Django Developer", "Frontend Developer", "Web Application Builder"];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const currentRole = roles[roleIndex];
  if (deleting) {
    characterIndex--;
    roleElement.textContent = currentRole.slice(0, characterIndex);
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  } else {
    const nextRole = roles[roleIndex];
    characterIndex++;
    roleElement.textContent = nextRole.slice(0, characterIndex);
    if (characterIndex >= nextRole.length) {
      deleting = true;
      setTimeout(typeRole, 1400);
      return;
    }
  }
  setTimeout(typeRole, deleting ? 45 : 75);
}
setTimeout(typeRole, 1400);

// Reveal elements on scroll
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal, .skill-card, .project-card, .timeline-item").forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// Highlight active navigation item
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));
