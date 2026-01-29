(() => {
    const heroHeading = document.querySelector('.hero-heading');
    const video = document.querySelector('.video-container');
    const cards = document.querySelectorAll('.card-block');

    const startAnimations = () => {
        if (!window.gsap || !window.ScrollTrigger) return;
        const { gsap, ScrollTrigger } = window;
        gsap.registerPlugin(ScrollTrigger);

        // Intro timeline
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
        tl.from('.hero-heading .eyebrow', { y: 40, opacity: 0 })
          .from('.hero-heading h1', { y: 50, opacity: 0 }, '-=0.5')
          .from('.hero-heading p', { y: 40, opacity: 0 }, '-=0.45')
          .from('.hero-heading .btn', { y: 40, opacity: 0, stagger: 0.1 }, '-=0.45')
          .from(video, { scale: 0.95, opacity: 0, duration: 1.1 }, '-=0.6');

        // Parallax / slight scale on scroll
        gsap.to(video, {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
                trigger: video,
                start: 'top center',
                end: 'bottom top',
                scrub: true,
            }
        });

        // Zig-zag cards reveal
        gsap.utils.toArray(cards).forEach((card, i) => {
            const dir = card.dataset.direction === 'left' ? -60 : 60;
            gsap.from(card.querySelector('.card-placeholder'), {
                y: 80,
                x: dir,
                autoAlpha: 0,
                duration: 0.9,
                ease: 'power3.out',
                delay: i * 0.08,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 82%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    };

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        startAnimations();
    } else {
        document.addEventListener('DOMContentLoaded', startAnimations);
    }
})();
