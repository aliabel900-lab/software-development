// ============================================
// PROFESSIONAL PORTFOLIO DATA SYSTEM
// ============================================

const PortfolioAPI = {

    // =========================
    // PROJECTS DATA
    // =========================
    projects: [
        {
            id: 1,
            title: "Barber Shop Management System",
            category: "Management System",
            image: "images/project.jpeg",
            description:
                "A complete barber shop management platform with appointments, customer tracking, payments, employee management, and sales reports.",

            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "PHP",
                "MySQL"
            ],

            liveDemo: "#",
            github: "#",
            featured: true
        },

        {
            id: 2,
            title: "Library Management System",
            category: "School System",
            image: "images/library.jpeg",
            description:
                "Digital library solution for managing books, students, borrowing history, fines, and inventory reporting.",

            technologies: [
                "PHP",
                "Bootstrap",
                "MySQL",
                "AJAX"
            ],

            liveDemo: "#",
            github: "#",
            featured: true
        },

        {
            id: 3,
            title: "Modern Business Website",
            category: "Web Design",
            image: "images/system.jpeg",
            description:
                "Responsive company website with modern UI/UX, animations, contact forms, and SEO optimization.",

            technologies: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Responsive Design"
            ],

            liveDemo: "#",
            github: "#",
            featured: true
        }
    ],

    // =========================
    // SKILLS DATA
    // =========================
    skills: [
        {
            category: "Frontend Development",
            items: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Responsive Design",
                "Tailwind CSS"
            ]
        },

        {
            category: "Backend Development",
            items: [
                "PHP",
                "Laravel",
                "Node.js",
                "REST APIs",
                "Authentication",
                "Database Design"
            ]
        },

        {
            category: "Database Systems",
            items: [
                "MySQL",
                "MariaDB",
                "PostgreSQL",
                "Firebase"
            ]
        },

        {
            category: "Tools & Platforms",
            items: [
                "Git & GitHub",
                "Docker",
                "Linux",
                "Hosting & Deployment"
            ]
        }
    ],

    // =========================
    // API METHODS
    // =========================
    getProjects() {
        return this.projects;
    },

    getSkills() {
        return this.skills;
    },

    getFeaturedProjects() {
        return this.projects.filter(project => project.featured);
    }
};

// ============================================
// DOM RENDERING SYSTEM
// ============================================

const UI = {

    // =========================
    // RENDER PROJECTS
    // =========================
    renderProjects() {

        const projectsContainer = document.querySelector(".projects-grid");

        if (!projectsContainer) return;

        const projects = PortfolioAPI.getProjects();

        projectsContainer.innerHTML = projects.map(project => `

            <div class="project-card fade-up">

                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}">
                </div>

                <div class="project-content">

                    <span class="project-category">
                        ${project.category}
                    </span>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="project-tech">

                        ${project.technologies.map(tech => `
                            <span>${tech}</span>
                        `).join("")}

                    </div>

                    <div class="project-buttons">

                        <a href="${project.liveDemo}" class="btn-primary">
                            Live Demo
                        </a>

                        <a href="${project.github}" class="btn-secondary">
                            GitHub
                        </a>

                    </div>

                </div>

            </div>

        `).join("");
    },

    // =========================
    // RENDER SKILLS
    // =========================
    renderSkills() {

        const skillsContainer = document.querySelector(".skills-grid");

        if (!skillsContainer) return;

        const skills = PortfolioAPI.getSkills();

        skillsContainer.innerHTML = skills.map(skill => `

            <div class="skill-card fade-up">

                <h3>${skill.category}</h3>

                <ul>

                    ${skill.items.map(item => `
                        <li>
                            <i class="fas fa-check-circle"></i>
                            ${item}
                        </li>
                    `).join("")}

                </ul>

            </div>

        `).join("");
    }
};

// ============================================
// MAIN APPLICATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // LOAD DYNAMIC CONTENT
    // =========================
    UI.renderProjects();
    UI.renderSkills();

    // =========================
    // SMOOTH SCROLL
    // =========================
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId.startsWith("#")) {

                e.preventDefault();

                const targetSection = document.querySelector(targetId);

                if (targetSection) {

                    window.scrollTo({
                        top: targetSection.offsetTop - 70,
                        behavior: "smooth"
                    });

                }
            }
        });
    });

    // =========================
    // ACTIVE NAVIGATION
    // =========================
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 200) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {

                link.classList.add("active");

            }
        });
    });

    // =========================
    // CONTACT FORM
    // =========================
    window.handleSubmit = function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            showNotification("Please fill in all fields", "error");
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showNotification("Please enter a valid email", "error");
            return;
        }

        showNotification("Message sent successfully!", "success");

        document.querySelector(".contact-form").reset();
    };

    // =========================
    // SCROLL ANIMATION
    // =========================
    const animatedElements =
        document.querySelectorAll(".fade-up");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
            }
        });

    }, {
        threshold: 0.15
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // =========================
    // BUTTON RIPPLE EFFECT
    // =========================
    const buttons = document.querySelectorAll(
        ".btn-primary, .btn-secondary, .submit-btn"
    );

    buttons.forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            ripple.classList.add("ripple");

            const rect = this.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.width = ripple.style.height =
                `${size}px`;

            ripple.style.left =
                `${e.clientX - rect.left - size / 2}px`;

            ripple.style.top =
                `${e.clientY - rect.top - size / 2}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);

        });

    });

});

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type) {

    const notification = document.createElement("div");

    notification.className = `notification ${type}`;

    notification.innerHTML = `
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add("show");
    }, 100);

    setTimeout(() => {

        notification.classList.remove("show");

        setTimeout(() => {
            notification.remove();
        }, 300);

    }, 3000);
}