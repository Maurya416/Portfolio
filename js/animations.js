// This can be used for additional complex animations
// Most animations are handled in the initAnimations() function in main.js

// Example of additional animation that could be placed here
function animateFloatingElements() {
    if (typeof gsap !== 'undefined') {
        // Example: Animate floating elements in hero section
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((el, i) => {
            gsap.to(el, {
                y: 20,
                duration: 2 + i,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        });
    }
}

// Example: 3D card effect
function init3DCardEffect() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s ease';
            card.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    });
}

// Export functions if using ES modules
// export { animateFloatingElements, init3DCardEffect };