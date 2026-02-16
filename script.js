/* ==========================================
   TESLA ANTIGRAVITY® — ANIMATIONS & INTERACTIVITY
   No external dependencies besides GSAP + ScrollTrigger
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // =============================================
    // LOADER
    // =============================================
    const loader = document.getElementById('loader');

    gsap.to(loader, {
        opacity: 0,
        duration: 0.8,
        delay: 2.5,
        ease: 'power2.inOut',
        onComplete: () => {
            loader.style.display = 'none';
            runHeroEntrance();
        },
    });

    // =============================================
    // CUSTOM CURSOR
    // =============================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (cursorDot && cursorRing && window.matchMedia('(pointer:fine)').matches) {
        let mx = -100, my = -100, rx = -100, ry = -100;

        document.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            cursorDot.style.transform = `translate(${mx}px, ${my}px)`;
        });

        (function ringLoop() {
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            cursorRing.style.transform = `translate(${rx}px, ${ry}px)`;
            requestAnimationFrame(ringLoop);
        })();

        // Magnetic hover
        document.querySelectorAll('a, button, input, .spec-card, .about-card, .advantage-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('cursor-hover');
                cursorRing.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('cursor-hover');
                cursorRing.classList.remove('cursor-hover');
            });
        });
    }

    // =============================================
    // HERO ENTRANCE
    // =============================================
    function runHeroEntrance() {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.to('.hero-line-inner', {
            y: 0,
            opacity: 1,
            duration: 1.4,
            stagger: 0.2,
        })
            .fromTo('.hero-sub',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                '-=0.6'
            )
            .fromTo('.hero-cta',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                '-=0.5'
            )
            .fromTo('.hero-float-contact',
                { x: 30, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.8 },
                '-=0.6'
            )
            .fromTo('.hero-scroll-indicator',
                { opacity: 0 },
                { opacity: 1, duration: 1 },
                '-=0.3'
            );
    }

    // =============================================
    // NAVBAR SCROLL
    // =============================================
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });

    // Active nav link
    document.querySelectorAll('section[id]').forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: 'top 40%',
            end: 'bottom 40%',
            onEnter: () => setActiveNav(section.id),
            onEnterBack: () => setActiveNav(section.id),
        });
    });

    function setActiveNav(id) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
    }

    // =============================================
    // SMOOTH ANCHOR SCROLL
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            if (lenis) {
                lenis.scrollTo(targetId, {
                    offset: 0,
                    duration: 1.5,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                });
            } else {
                // Fallback if Lenis fails or isn't loaded
                const target = document.querySelector(targetId);
                if (target) {
                    gsap.to(window, {
                        scrollTo: { y: target, offsetY: 0 },
                        duration: 1.5,
                        ease: 'power2.inOut',
                    });
                }
            }
        });
    });

    // =============================================
    // ALL SCROLL ANIMATIONS
    // =============================================

    // ── Generic reveal-up ──
    gsap.utils.toArray('.reveal-up').forEach(el => {
        const delay = parseFloat(el.dataset.delay) || 0;
        gsap.fromTo(el,
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                delay,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                },
            }
        );
    });

    // ── Section titles — clip-path sweep ──
    gsap.utils.toArray('.reveal-text').forEach(el => {
        gsap.fromTo(el,
            { y: 80, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
            {
                y: 0,
                opacity: 1,
                clipPath: 'inset(0 0 0% 0)',
                duration: 1.3,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    toggleActions: 'play none none none',
                },
            }
        );
    });

    // ── Section tags — scale bounce ──
    gsap.utils.toArray('.section-tag').forEach(el => {
        gsap.fromTo(el,
            { scale: 0.8, opacity: 0 },
            {
                scale: 1,
                opacity: 1,
                duration: 0.8,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                },
            }
        );
    });

    // ── About cards — stagger with scale ──
    const aboutCards = gsap.utils.toArray('.about-card');
    if (aboutCards.length) {
        gsap.fromTo(aboutCards,
            { y: 80, opacity: 0, scale: 0.92 },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.9,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.about-features-grid',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            }
        );
    }

    // ── Spec cards — pop in ──
    const specCards = gsap.utils.toArray('.spec-card');
    if (specCards.length) {
        gsap.fromTo(specCards,
            { y: 50, opacity: 0, scale: 0.88 },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: 'back.out(1.5)',
                scrollTrigger: {
                    trigger: '.vehicle-specs-grid',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            }
        );
    }

    // ── Advantage cards — slide from alternating sides ──
    gsap.utils.toArray('.advantage-card').forEach((card, i) => {
        const fromX = i % 2 === 0 ? -80 : 80;
        gsap.fromTo(card,
            { x: fromX, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 88%',
                    toggleActions: 'play none none none',
                },
            }
        );
    });

    // ── Vehicle hero image — parallax zoom ──
    const vehicleImg = document.querySelector('.vehicle-hero-img');
    if (vehicleImg) {
        gsap.fromTo(vehicleImg,
            { scale: 1.15 },
            {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.vehicle-image-container',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.5,
                },
            }
        );
    }

    // ── Hero orbs parallax ──
    gsap.to('.hero-orb-1', {
        y: -200,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 2 },
    });
    gsap.to('.hero-orb-2', {
        y: -100, x: 50,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 2 },
    });

    // ── About parallax bg ──
    const aboutBg = document.querySelector('.about-parallax-bg');
    if (aboutBg) {
        gsap.to(aboutBg, {
            y: '-20%',
            scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 2 },
        });
    }

    // ── Vehicle secondary card ──
    const vehicleSec = document.querySelector('.vehicle-secondary');
    if (vehicleSec) {
        gsap.fromTo(vehicleSec,
            { y: 60, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
                scrollTrigger: { trigger: vehicleSec, start: 'top 85%', toggleActions: 'play none none none' },
            }
        );
    }

    // ── Coverage stats ──
    const coverageStats = gsap.utils.toArray('.coverage-stat');
    if (coverageStats.length) {
        gsap.fromTo(coverageStats,
            { y: 40, opacity: 0, scale: 0.95 },
            {
                y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: '.coverage-stats', start: 'top 85%', toggleActions: 'play none none none' },
            }
        );
    }

    // ── Big counter entrance ──
    const bigCounter = document.querySelector('.big-counter');
    if (bigCounter) {
        gsap.fromTo(bigCounter,
            { scale: 0.5, opacity: 0 },
            {
                scale: 1, opacity: 1, duration: 1.2, ease: 'power4.out',
                scrollTrigger: { trigger: bigCounter, start: 'top 85%', toggleActions: 'play none none none' },
            }
        );
    }

    // ── Footer CTA text ──
    gsap.utils.toArray('.footer-cta-headline, .footer-cta-desc').forEach(el => {
        gsap.fromTo(el,
            { y: 40, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
            }
        );
    });

    // ── Booking form ──
    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        gsap.fromTo(bookingForm,
            { y: 60, opacity: 0, scale: 0.97 },
            {
                y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
                scrollTrigger: { trigger: bookingForm, start: 'top 85%', toggleActions: 'play none none none' },
            }
        );
    }

    // =============================================
    // COUNTER ANIMATIONS
    // =============================================
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);

        ScrollTrigger.create({
            trigger: el,
            start: 'top 85%',
            once: true,
            onEnter: () => {
                let obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 2.5,
                    ease: 'power2.out',
                    onUpdate: () => {
                        const v = Math.round(obj.val);
                        el.textContent = v >= 1000 ? v.toLocaleString() + '+' : v;
                    },
                });
            },
        });
    });

    // =============================================
    // HERO PARTICLES
    // =============================================
    const particleCanvas = document.getElementById('heroParticles');
    if (particleCanvas) {
        const ctx = particleCanvas.getContext('2d');
        let particles = [];

        function resizeCanvas() {
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.x = Math.random() * particleCanvas.width;
                this.y = Math.random() * particleCanvas.height;
                this.size = Math.random() * 1.8 + 0.3;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.isBlue = Math.random() > 0.4;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
            }
            draw() {
                ctx.fillStyle = this.isBlue
                    ? `rgba(0, 212, 255, ${this.opacity})`
                    : `rgba(0, 255, 200, ${this.opacity * 0.7})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < 70; i++) particles.push(new Particle());

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 140) {
                        ctx.strokeStyle = `rgba(0, 212, 255, ${0.05 * (1 - dist / 140)})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        (function animateParticles() {
            ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            drawConnections();
            requestAnimationFrame(animateParticles);
        })();
    }

    // =============================================
    // GLOBE CANVAS
    // =============================================
    const globeCanvas = document.getElementById('globeCanvas');
    if (globeCanvas) {
        const gCtx = globeCanvas.getContext('2d');
        const size = 400;
        globeCanvas.width = size * 2;
        globeCanvas.height = size * 2;
        globeCanvas.style.width = size + 'px';
        globeCanvas.style.height = size + 'px';
        gCtx.scale(2, 2);

        let angle = 0;

        (function drawGlobe() {
            gCtx.clearRect(0, 0, size, size);
            const cx = size / 2, cy = size / 2, r = size / 2 - 20;

            // Glow
            const glow = gCtx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.4);
            glow.addColorStop(0, 'rgba(0, 212, 255, 0.06)');
            glow.addColorStop(1, 'transparent');
            gCtx.fillStyle = glow;
            gCtx.fillRect(0, 0, size, size);

            // Outline
            gCtx.strokeStyle = 'rgba(0, 212, 255, 0.15)';
            gCtx.lineWidth = 1;
            gCtx.beginPath();
            gCtx.arc(cx, cy, r, 0, Math.PI * 2);
            gCtx.stroke();

            // Latitude
            for (let i = -3; i <= 3; i++) {
                const yOff = (i / 4) * r;
                const lr = Math.sqrt(r * r - yOff * yOff);
                gCtx.strokeStyle = 'rgba(0, 212, 255, 0.07)';
                gCtx.beginPath();
                gCtx.ellipse(cx, cy + yOff, lr, lr * 0.12, 0, 0, Math.PI * 2);
                gCtx.stroke();
            }

            // Longitude
            for (let i = 0; i < 6; i++) {
                const a = angle + (i * Math.PI) / 3;
                gCtx.strokeStyle = 'rgba(0, 212, 255, 0.06)';
                gCtx.beginPath();
                gCtx.ellipse(cx, cy, Math.abs(Math.cos(a)) * r, r, 0, 0, Math.PI * 2);
                gCtx.stroke();
            }

            // City dots
            for (let i = 0; i < 18; i++) {
                const a = angle * 0.4 + (i * Math.PI * 2) / 18;
                const lat = Math.sin(i * 1.5) * r * 0.65;
                const dotX = cx + Math.cos(a) * Math.sqrt(Math.max(0, r * r - lat * lat)) * 0.75;
                const dotY = cy + lat * 0.55;
                const vis = Math.cos(a) > -0.2 ? Math.max(0.1, Math.cos(a)) : 0.05;

                gCtx.fillStyle = `rgba(0, 229, 255, ${vis * 0.8})`;
                gCtx.beginPath();
                gCtx.arc(dotX, dotY, 2.5, 0, Math.PI * 2);
                gCtx.fill();

                if (vis > 0.3) {
                    gCtx.fillStyle = `rgba(0, 212, 255, ${vis * 0.15})`;
                    gCtx.beginPath();
                    gCtx.arc(dotX, dotY, 8, 0, Math.PI * 2);
                    gCtx.fill();
                }
            }

            angle += 0.004;
            requestAnimationFrame(drawGlobe);
        })();
    }

    // =============================================
    // LIVE CLOCK (PST)
    // =============================================
    function updateClock() {
        const el = document.getElementById('liveClock');
        if (!el) return;
        const now = new Date();
        const pst = new Date(now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
        el.textContent = [pst.getHours(), pst.getMinutes(), pst.getSeconds()]
            .map(n => String(n).padStart(2, '0')).join(':');
    }
    updateClock();
    setInterval(updateClock, 1000);

    // =============================================
    // FORM SUBMISSION
    // =============================================
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-primary');
            const orig = btn.textContent;
            btn.textContent = 'Request Received ✓';
            btn.style.background = '#10b981';
            setTimeout(() => {
                btn.textContent = orig;
                btn.style.background = '';
                form.reset();
            }, 3000);
        });
    }

    // =============================================
    // CARD HOVER GLOW TRACKING
    // =============================================
    document.querySelectorAll('.about-card, .spec-card, .advantage-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--glow-x', (e.clientX - rect.left) + 'px');
            card.style.setProperty('--glow-y', (e.clientY - rect.top) + 'px');
        });
    });

    // =============================================
    // SMOOTH SCROLL (LENIS)
    // =============================================
    const lenis = window.Lenis ? new Lenis({
        duration: 2.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    }) : null;

    if (lenis) {
        // Integrate with GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        // Disable native smooth scroll to avoid conflicts
        document.documentElement.style.scrollBehavior = 'auto';
    }

    // =============================================
    // ZOOM PORTALS — Scroll-Driven Fly-Through
    // =============================================
    document.querySelectorAll('.zoom-portal').forEach(portal => {
        const frontImg = portal.querySelector('.zoom-portal-image:not(.zoom-portal-image-next)');
        const backImg = portal.querySelector('.zoom-portal-image-next');
        const text = portal.querySelector('.zoom-portal-text');
        const vignette = portal.querySelector('.zoom-portal-vignette');

        const inner = portal.querySelector('.zoom-portal-inner');
        if (!frontImg || !inner) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: inner,
                start: 'top top',
                end: '+=350%',      // 350vh of scroll distance
                scrub: 2,           // moderate smooth interpolation
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
            },
        });

        // ── FRONT IMAGE ──
        // 0–0.25: Hold steady
        tl.to(frontImg, {
            scale: 1.1,         // subtle drift
            duration: 0.25,
            ease: 'sine.inOut',
        }, 0);

        // 0.25–0.60: Zoom in smoothly
        tl.to(frontImg, {
            scale: 8,
            duration: 0.35,
            ease: 'sine.in',
        }, 0.25);

        // 0.35–0.60: Fade out
        tl.to(frontImg, {
            opacity: 0,
            duration: 0.25,
            ease: 'sine.out',
        }, 0.35);

        // ── BACK IMAGE ──
        if (backImg) {
            // 0.40–0.70: Fade in (overlapping with front)
            tl.fromTo(backImg,
                { opacity: 0, scale: 0.9 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.3,
                    ease: 'sine.out',
                },
                0.40
            );

            // 0.70–1.0: Continue zoom through
            tl.to(backImg, {
                scale: 5,
                opacity: 0,
                duration: 0.3,
                ease: 'sine.in',
            }, 0.70);
        }

        // ── VIGNETTE ──
        if (vignette) {
            tl.to(vignette, {
                opacity: 0.6,
                duration: 0.3,
                ease: 'sine.inOut',
            }, 0.3);
            tl.to(vignette, {
                opacity: 0,
                duration: 0.3,
                ease: 'sine.in',
            }, 0.7);
        }

        // ── TEXT ──
        if (text) {
            tl.fromTo(text,
                { scale: 1, opacity: 1 },
                {
                    scale: 2.5,
                    opacity: 0,
                    duration: 0.3,
                    ease: 'sine.in',
                },
                0.2
            );
        }
    });

}); // end DOMContentLoaded
