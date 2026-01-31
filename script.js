// ============================================
// PROFESSIONAL PORTFOLIO JAVASCRIPT
// ============================================

// ============================================
// WATER RIPPLE BACKGROUND EFFECT (Subtle & Elegant)
// ============================================
class WaterRipple {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        
        canvas.width = this.width;
        canvas.height = this.height;
        
        // Wave parameters
        this.waves = [];
        this.time = 0;
        
        // Canvas styling
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.opacity = '0.65';
        
        this.setupEventListeners();
        this.drawBackground();
        this.animate();
    }
    
    drawBackground() {
        const ctx = this.ctx;
        const gradient = ctx.createLinearGradient(0, 0, this.width, this.height);
        gradient.addColorStop(0, '#f7f6f2');
        gradient.addColorStop(1, '#f2f0eb');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, this.width, this.height);
    }
    
    setupEventListeners() {
        document.addEventListener('mousemove', (e) => {
            this.createRipple(e.clientX, e.clientY, 0.7);
        });
        
        document.addEventListener('click', (e) => {
            this.createRipple(e.clientX, e.clientY, 1.6);
        });
        
        document.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            this.createRipple(touch.clientX, touch.clientY, 0.45);
        }, { passive: true });
        
        window.addEventListener('resize', () => {
            this.width = window.innerWidth;
            this.height = window.innerHeight;
            this.canvas.width = this.width;
            this.canvas.height = this.height;
            this.drawBackground();
        });
    }
    
    createRipple(x, y, amplitude) {
        this.waves.push({
            x: x,
            y: y,
            radius: 0,
            maxRadius: Math.max(this.width, this.height) * 1.2,
            amplitude: amplitude,
            frequency: 0.02,
            decay: 0.92
        });
    }
    
    animate = () => {
        this.drawBackground();
        this.time++;
        
        // Update and draw waves
        for (let i = this.waves.length - 1; i >= 0; i--) {
            const wave = this.waves[i];
            wave.radius += 3;
            wave.amplitude *= wave.decay;
            
            if (wave.radius > wave.maxRadius || wave.amplitude < 0.01) {
                this.waves.splice(i, 1);
                continue;
            }
            
            this.drawWave(wave);
        }
        
        requestAnimationFrame(this.animate);
    }
    
    drawWave(wave) {
        const ctx = this.ctx;
        const { x, y, radius, amplitude } = wave;
        
        // Realistic water droplet with shadow and depth
        // Inner core - soft aqua highlight
        const g1 = ctx.createRadialGradient(x - 2, y - 2, 0, x, y, radius + 15);
        g1.addColorStop(0, `rgba(240, 250, 255, ${amplitude * 0.85})`); // light glint
        g1.addColorStop(0.28, `rgba(180, 224, 240, ${amplitude * 0.65})`); // pale aqua
        g1.addColorStop(0.65, `rgba(95, 180, 210, ${amplitude * 0.42})`); // mid aqua
        g1.addColorStop(1, 'rgba(95, 180, 210, 0)');
        ctx.fillStyle = g1;
        ctx.beginPath();
        ctx.arc(x, y, radius + 15, 0, Math.PI * 2);
        ctx.fill();

        // Outer ring - water ripple effect
        const g2 = ctx.createRadialGradient(x, y, Math.max(0, radius), x, y, radius + 20);
        g2.addColorStop(0, `rgba(95, 180, 210, ${amplitude * 0.5})`); // ripple edge
        g2.addColorStop(0.6, `rgba(140, 205, 230, ${amplitude * 0.26})`); // fade
        g2.addColorStop(1, 'rgba(140, 205, 230, 0)');
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(x, y, radius + 20, 0, Math.PI * 2);
        ctx.fill();

        // Shadow beneath droplet
        const gShadow = ctx.createRadialGradient(x + 3, y + 3, 0, x + 3, y + 3, radius + 10);
        gShadow.addColorStop(0, `rgba(0, 0, 0, ${amplitude * 0.15})`);
        gShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gShadow;
        ctx.beginPath();
        ctx.arc(x + 3, y + 3, radius + 10, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Initialize water ripple on load
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('waterCanvas');
    if (canvas) {
        new WaterRipple(canvas);
    }
});

// ============================================
// TYPING EFFECT FOR HERO SUBTITLE
// ============================================
const typingTexts = [
    'Full Stack Developer',
    'Problem Solver',
    'Tech Enthusiast',
    'Web Developer',
    'Innovation Seeker'
];

let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;
let deletingSpeed = 50;
let pauseTime = 1500;

function typeEffect() {
    const typingElement = document.querySelector('.typing-text');
    
    if (!typingElement) {
        setTimeout(typeEffect, 100);
        return;
    }
    
    const currentText = typingTexts[typingIndex];

    if (isDeleting) {
        charIndex--;
        let displayText = currentText.substring(0, charIndex);
        typingElement.textContent = displayText;

        if (charIndex === 0) {
            isDeleting = false;
            typingIndex = (typingIndex + 1) % typingTexts.length;
            setTimeout(typeEffect, 500);
            return;
        }
        setTimeout(typeEffect, deletingSpeed);
    } else {
        charIndex++;
        let displayText = currentText.substring(0, charIndex);
        typingElement.textContent = displayText;

        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, pauseTime);
            return;
        }
        setTimeout(typeEffect, typingSpeed);
    }
}

// Start typing effect after page load
window.addEventListener('load', () => {
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        typingElement.textContent = '';
        charIndex = 0;
        isDeleting = false;
        setTimeout(typeEffect, 300);
    }
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
    });
});

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }
});

// ============================================
// SCROLL-TRIGGERED ENTRANCE ANIMATIONS
// ============================================
const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll(
        '.about, .skills, .projects, .contact, .footer, ' +
        '.skill-category, .project-card, .contact-item, ' +
        '.section-title, .hero-content, .hero-image'
    );
    
    elementsToAnimate.forEach((el, index) => {
        el.style.setProperty('--animation-order', index);
        animateOnScroll.observe(el);
    });
});

// ============================================
// FORM SUBMISSION
// ============================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email');
            return;
        }
        
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}