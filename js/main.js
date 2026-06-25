// DOM Elements
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');
const successMessage = document.getElementById('success-message');
const yearElement = document.getElementById('year');
const projectButtons = document.querySelectorAll('.project-view-btn');
const projectModal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');

// Project data
const projects = [
    {
        id: 1,
        title: "Rebike – A Smart Old Bike Resale and Modified Platform",
        description:"Rebike is a modern and user-friendly web-based platform where old bikes are given a second life. The system allows the owner to sell bikes directly while also empowering vendors to list, modify, and resell old bikes in a transparent and professional way. Each bike comes with detailed information, high-quality images, and reports, ensuring trust between buyers and sellers. Vendors can showcase their modified or refurbished bikes, reaching more customers easily. With its clean design and smooth experience, Rebike is not just a resale website – it’s a sustainable ecosystem where bikes find new journeys, riders find affordable rides, and vendors grow their business.",
        technologies: ["Html, TailwindCSS, Javascript, Sveltekit, Firebase"],
        image: "assets/Screenshot 2025-08-25 174022.png",
        liveUrl: "https://rebike-five.vercel.app/",
        codeUrl: "#"
    },
    {
        id: 2,
        title: "Skin Mart — AI Powered Skincare E-Commerce Platform",
        description: "Developed a full-stack skincare and healthcare e-commerce platform with a responsive, modern UI/UX.\n\n• Built secure JWT authentication and REST APIs for products, cart, orders, and admin management.\n• Implemented product image upload and dynamic rendering functionality within the application.\n• Deployed the complete application on Vercel, Render, and Railway with separate frontend, backend, and database hosting.",
        technologies: ["React.js", "Node.js", "Express.js", "SQL", "Tailwind CSS", "FastAPI"],
        image: "assets/skin.png",
        liveUrl: "https://skin-mart-swart.vercel.app/",
        codeUrl: "#"
    },
    {
        id: 3,
        title: "LearnED",
        description: "I'm a passionate web developer focused on building impactful and user-friendly solutions. Recently, I developed a website designed to help users explore and learn from curated video courses across various domains. The platform provides a simple and effective way for learners to access high-quality content and start their learning journey.",
        technologies: ["HTML,TailwindCSS,JavaScript"],
        image: "assets/learnED.png",
        liveUrl: "https://maurya416.github.io/LearnED/",
        codeUrl: "#"
    }
];

// Initialize functions
function init() {
    // Set current year
    yearElement.textContent = new Date().getFullYear();
    
    // Initialize mobile menu
    setupMobileMenu();
    
    // Initialize smooth scrolling
    setupSmoothScrolling();
    
    // Initialize form validation
    setupFormValidation();
    
    // Initialize project modals
    setupProjectModals();
    
    // Initialize animations
    initAnimations();
    
    // Initialize particles
    initParticles();
}

// Mobile menu toggle
function setupMobileMenu() {
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
}

// Form validation
function setupFormValidation() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => {
            el.classList.add('hidden');
        });
        
        // Validate name
        const nameInput = document.getElementById('name');
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Name is required');
            isValid = false;
        }
        
        // Validate email
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, 'Please enter a valid email');
            isValid = false;
        }
        
        // Validate subject
        const subjectInput = document.getElementById('subject');
        if (subjectInput.value.trim() === '') {
            showError(subjectInput, 'Subject is required');
            isValid = false;
        }
        
        // Validate message
        const messageInput = document.getElementById('message');
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Message is required');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            setTimeout(() => {
                contactForm.reset();
                showSuccessMessage();
            }, 1000);
        }
    });
}

function showError(input, message) {
    const errorElement = input.nextElementSibling;
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
    input.classList.add('border-red-500');
}

function showSuccessMessage() {
    successMessage.classList.remove('hidden');
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 3000);
}

// Project modals
function setupProjectModals() {
    projectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const projectId = parseInt(button.getAttribute('data-project'));
            const project = projects.find(p => p.id === projectId);
            
            if (project) {
                document.getElementById('modal-title').textContent = project.title;
                document.getElementById('modal-image').src = project.image;
                document.getElementById('modal-image').alt = project.title;
                document.getElementById('modal-description').textContent = project.description;
                
                const techList = document.getElementById('modal-tech');
                techList.innerHTML = '';
                project.technologies.forEach(tech => {
                    const li = document.createElement('li');
                    li.textContent = tech;
                    techList.appendChild(li);
                });
                
                document.getElementById('modal-live').href = project.liveUrl;
                document.getElementById('modal-code').href = project.codeUrl;
                
                projectModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    modalClose.addEventListener('click', () => {
        projectModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
}

// Initialize animations
function initAnimations() {
    // Animate skill bars
    const skillBars = document.querySelectorAll('.skill-bar');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
    
    // Animate circle skills
    const circleProgresses = document.querySelectorAll('.circle-progress');
    circleProgresses.forEach(circle => {
        const value = circle.getAttribute('data-value');
        const circleFill = circle.querySelector('.circle-fill');
        circleFill.style.strokeDasharray = `${value}, 100`;
    });
    
    // GSAP animations
    if (typeof gsap !== 'undefined') {
        // Animate sections on scroll
        gsap.registerPlugin(ScrollTrigger);
        
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 50,
                duration: 1
            });
        });
        
        // Animate timeline items
        gsap.utils.toArray('.timeline-item').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                x: i % 2 === 0 ? -50 : 50,
                duration: 0.8,
                delay: i * 0.1
            });
        });
        
        // Animate project cards
        gsap.utils.toArray('.project-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                delay: i * 0.1
            });
        });
    }
}

// Initialize particles.js
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#818cf8"
                },
                shape: {
                    type: "circle",
                    stroke: {
                        width: 0,
                        color: "#000000"
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#818cf8",
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);


function setupFormValidation() {
    const contactForm = document.getElementById('contact-form');
    
    // Client-side validation (optional but recommended)
    contactForm.addEventListener('submit', function(e) {
        // Prevent default if JavaScript validation fails
        if (!validateForm()) {
            e.preventDefault();
        }
        // If validation passes, FormSubmit will handle the submission
    });
    
    function validateForm() {
        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => {
            el.classList.add('hidden');
        });
        
        // Validate name
        const nameInput = document.getElementById('name');
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Name is required');
            isValid = false;
        }
        
        // Validate email
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, 'Please enter a valid email');
            isValid = false;
        }
        
        // Validate subject
        const subjectInput = document.getElementById('subject');
        if (subjectInput.value.trim() === '') {
            showError(subjectInput, 'Subject is required');
            isValid = false;
        }
        
        // Validate message
        const messageInput = document.getElementById('message');
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Message is required');
            isValid = false;
        }
        
        return isValid;
    }
    
    function showError(input, message) {
        const errorElement = input.nextElementSibling;
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
        input.classList.add('border-red-500');
    }
}



// In your main.js file
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Optional: You can add client-side validation here
            // If validation passes, the form will submit to FormSubmit
            
            // Show success message
            successMessage.classList.remove('hidden');
            
            // Hide after 3 seconds
            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 3000);
            
            // The form will still submit normally to FormSubmit
            // FormSubmit will handle the actual email sending
        });
    }
});