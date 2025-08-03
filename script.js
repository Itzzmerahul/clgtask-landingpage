// Parallax effect for hero image
const heroImage = document.querySelector('.hero-image');
window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    // The '0.3' factor controls the speed of the parallax effect
    heroImage.style.transform = `translateY(${scrollPosition * 0.3}px)`;
});

// Intersection Observer for fade-in scroll animations
const revealElements = document.querySelectorAll('.reveal');

const observerOptions = {
    root: null, // uses the viewport
    rootMargin: '0px',
    threshold: 0.1 // trigger when 10% of the element is visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: stop observing once it's visible
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(el => {
    observer.observe(el);
});