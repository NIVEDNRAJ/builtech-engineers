document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Header Scroll Logic
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 80);
    });

    // 2. Intersection Observer for Reveal Animations
    const revealCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.classList.contains('stats-bar')) {
                    startCounters();
                }
            }
        });
    };

    const observer = new IntersectionObserver(revealCallback, {
        threshold: 0.15
    });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .stats-bar').forEach(el => {
        observer.observe(el);
    });

    // 3. Counter Animation Logic
    const startCounters = () => {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 100;

            if (count === 0) {
                const updateCount = () => {
                    const current = +counter.innerText;
                    if (current < target) {
                        counter.innerText = Math.ceil(current + increment);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            }
        });
    };

    // 4. Smooth Parallax Hero
    window.addEventListener('scroll', () => {
        const scroll = window.pageYOffset;
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `scale(${1 + scroll * 0.0005}) translateY(${scroll * 0.2}px)`;
        }
    });
    // Form Submission Effect
const contactForm = document.getElementById('premium-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = "Sending...";
        btn.style.opacity = "0.7";
        btn.disabled = true;

        setTimeout(() => {
            alert('Your inquiry has been logged. A senior partner will contact you shortly.');
            btn.innerHTML = originalText;
            btn.style.opacity = "1";
            btn.disabled = false;
            contactForm.reset();
        }, 1500);
    });
}
// 5. Horizontal Project Slider Controls
    const slider = document.getElementById('project-slider');
    const slideLeftBtn = document.getElementById('slide-left');
    const slideRightBtn = document.getElementById('slide-right');

    if (slider && slideLeftBtn && slideRightBtn) {
        // Calculate the width of one card plus its gap
        const getScrollAmount = () => {
            const cardWidth = slider.querySelector('.project-slide').offsetWidth;
            const gap = parseInt(window.getComputedStyle(slider).gap) || 30;
            return cardWidth + gap;
        };

        slideLeftBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });

        slideRightBtn.addEventListener('click', () => {
            slider.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
    }
});