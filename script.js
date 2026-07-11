// ---- Data (edit this to personalize) ----
const skills = [
    "HTML/CSS", "JavaScript", "Node.js", "Express.js",
    "MySQL", "Java", "Python", "Git/GitHub"
  ];
  
  const projects = [
    {
      title: "Geospatial Information Service System for Intelligent Irrigation",
      desc: "A smart irrigation platform using Leaflet maps, OpenWeather API, and Twilio alerts to help farmers monitor and manage irrigation efficiently.",
      tags: ["Node.js", "Express.js", "MySQL", "Leaflet", "Chart.js"]
    },
    {
      title: "People Management Dashboard",
      desc: "A dashboard application for managing employee/people records with data visualization and CRUD operations.",
      tags: ["JavaScript", "MySQL", "Dashboard"]
    },
    {
      title: "ReTrade - Classifieds Web App",
      desc: "An OLX-style platform to buy and sell used products with category filters, search, and seller contact flow.",
      tags: ["HTML", "CSS", "JavaScript"]
    }
  ];
  
  const education = [
    {
      title: "B.Tech - Information Technology",
      meta: "University College of Engineering, BIT Campus, Anna University | 2026 | CGPA 7.9",
      desc: "Graduated with a focus on web development, databases, and software engineering fundamentals."
    }
  ];
  
  // ---- Render Skills ----
  const skillsGrid = document.getElementById("skillsGrid");
  skills.forEach(skill => {
    const div = document.createElement("div");
    div.className = "skill-card";
    div.textContent = skill;
    skillsGrid.appendChild(div);
  });
  
  // ---- Render Projects ----
  const projectsGrid = document.getElementById("projectsGrid");
  projects.forEach(proj => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <h3>${proj.title}</h3>
      <p>${proj.desc}</p>
      <div class="project-tags">
        ${proj.tags.map(tag => `<span>${tag}</span>`).join("")}
      </div>
    `;
    projectsGrid.appendChild(card);
  });
  
  // ---- Render Education ----
  const educationTimeline = document.getElementById("educationTimeline");
  education.forEach(edu => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    item.innerHTML = `
      <h3>${edu.title}</h3>
      <div class="meta">${edu.meta}</div>
      <p>${edu.desc}</p>
    `;
    educationTimeline.appendChild(item);
  });
  
  // ---- Mobile menu toggle ----
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
  
  // ---- Contact form (front-end only, no backend) ----
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "Thanks for reaching out! I'll get back to you soon.";
    contactForm.reset();
  });