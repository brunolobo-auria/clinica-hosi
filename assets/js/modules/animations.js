// animations.js
import { $$ } from '../utils/dom.js';

export function initAnimations() {
    if (typeof gsap === 'undefined') {
        console.warn('GSAP is not loaded.');
        return;
    }

    gsap.set(".hero-word, .hero-reveal-el, .hero-image", { visibility: "visible" });

    const tl = gsap.timeline();

    tl.fromTo(".hero-word",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: "power2.out" }
    );

    tl.fromTo(".hero-reveal-el",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
        "-=0.4"
    );

    tl.fromTo(".hero-image",
        { y: 40, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
        "-=0.6"
    );

    // Mouse Parallax
    const heroSection = document.querySelector('section');
    const parallaxItems = $$('.hero-image');

    if (window.innerWidth > 768 && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            parallaxItems.forEach((item, index) => {
                const depth = index % 2 === 0 ? 10 : 20;
                gsap.to(item, {
                    x: x * depth,
                    y: y * depth,
                    duration: 1,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            });
        });

        heroSection.addEventListener('mouseleave', () => {
            gsap.to(parallaxItems, {
                x: 0,
                y: 0,
                duration: 1,
                ease: "power2.out"
            });
        });
    }

    // Scroll Reveal Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    $$('.scroll-reveal').forEach(el => observer.observe(el));
}
