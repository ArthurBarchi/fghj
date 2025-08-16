// Accordion functionality
function toggleAccordion(index) {
    const content = document.getElementById(`accordion-${index}`);
    const arrow = document.querySelector(`#accordion-${index}`).previousElementSibling.querySelector('.accordion-arrow');
    
    if (content.classList.contains('active')) {
        content.classList.remove('active');
        arrow.textContent = '+';
    } else {
        // Close all other accordions
        document.querySelectorAll('.accordion-content').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.accordion-arrow').forEach(item => {
            item.textContent = '+';
        });
        
        // Open clicked accordion
        content.classList.add('active');
        arrow.textContent = '−';
    }
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed header if any
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Button loading animation
function initializeButtonAnimations() {
    document.querySelectorAll('.btn').forEach(button => {
        // Skip buttons with href starting with #
        if (!button.getAttribute('href') || !button.getAttribute('href').startsWith('#')) {
            button.addEventListener('click', function(e) {
                // Don't prevent default for external links
                if (this.getAttribute('href') && (this.getAttribute('href').startsWith('http') || this.getAttribute('href').startsWith('mailto') || this.getAttribute('href').startsWith('tel'))) {
                    return;
                }
                
                const originalText = this.textContent;
                this.textContent = 'Carregando...';
                this.style.opacity = '0.7';
                this.style.pointerEvents = 'none';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.opacity = '1';
                    this.style.pointerEvents = 'auto';
                }, 2000);
            });
        }
    });
}

// Parallax effect for hero section
function initializeParallaxEffect() {
    const hero = document.querySelector('.hero-section');
    
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.1;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Intersection Observer for entrance animations
function initializeEntranceAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Observe cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Click tracking for analytics
function initializeClickTracking() {
    // WhatsApp click tracking
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('WhatsApp link clicked:', this.href);
            // Add your analytics code here
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'Contact',
                    event_label: 'WhatsApp'
                });
            }
        });
    });

    // Email click tracking
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Email link clicked:', this.href);
            // Add your analytics code here
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'Contact',
                    event_label: 'Email'
                });
            }
        });
    });

    // CTA button click tracking
    document.querySelectorAll('.btn-red, .btn-premium, .btn-green').forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            console.log('CTA button clicked:', buttonText);
            // Add your analytics code here
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'CTA',
                    event_label: buttonText
                });
            }
        });
    });

    // Plan selection tracking
    document.querySelectorAll('.pricing-card .btn').forEach(button => {
        button.addEventListener('click', function() {
            const planCard = this.closest('.pricing-card');
            const planName = planCard.classList.contains('premium-plan') ? 'Premium' : 'Básico';
            console.log('Plan selected:', planName);
            // Add your analytics code here
            if (typeof gtag !== 'undefined') {
                gtag('event', 'select_item', {
                    item_category: 'Plan',
                    item_name: planName
                });
            }
        });
    });
}

// Form validation (if forms are added later)
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ef4444';
                    field.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                } else {
                    field.style.borderColor = '';
                    field.style.backgroundColor = '';
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('Por favor, preencha todos os campos obrigatórios.');
            }
        });
    });
}

// Mobile menu toggle (if mobile menu is added later)
function initializeMobileMenu() {
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            this.classList.toggle('active');
        });

        // Close menu when clicking on links
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                mobileMenuButton.classList.remove('active');
            });
        });
    }
}

// Scroll to top functionality
function initializeScrollToTop() {
    // Create scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: hsl(0 74% 42%);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 20px;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        transform: translateY(100px);
        transition: all 0.3s ease;
        z-index: 1000;
    `;

    document.body.appendChild(scrollButton);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollButton.style.opacity = '1';
            scrollButton.style.transform = 'translateY(0)';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.transform = 'translateY(100px)';
        }
    });

    // Scroll to top when clicked
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Video placeholder click handler
function initializeVideoPlayer() {
    const playButtons = document.querySelectorAll('.play-button');
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Replace this with actual video embed or modal
            alert('Aqui seria aberto o vídeo explicativo do curso.');
            
            // Example of how to embed a video:
            // const videoContainer = this.closest('.video-container');
            // videoContainer.innerHTML = '<iframe src="VIDEO_URL" frameborder="0" allowfullscreen></iframe>';
        });
    });
}

// Initialize countdown timer (if needed)
function initializeCountdownTimer() {
    const countdownElements = document.querySelectorAll('.countdown');
    
    countdownElements.forEach(element => {
        const targetDate = new Date(element.dataset.target).getTime();
        
        const timer = setInterval(function() {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            if (distance < 0) {
                clearInterval(timer);
                element.innerHTML = 'OFERTA EXPIRADA';
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            element.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }, 1000);
    });
}

// Cookie consent (if needed for LGPD compliance)
function initializeCookieConsent() {
    const cookieConsent = localStorage.getItem('cookieConsent');
    
    if (!cookieConsent) {
        const consentBanner = document.createElement('div');
        consentBanner.className = 'cookie-consent';
        consentBanner.innerHTML = `
            <div style="
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                background: rgba(0, 0, 0, 0.9);
                color: white;
                padding: 1rem;
                text-align: center;
                z-index: 10000;
            ">
                <p style="margin-bottom: 1rem;">
                    Este site usa cookies para melhorar sua experiência. 
                    <a href="#" style="color: #fbbf24;">Política de Privacidade</a>
                </p>
                <button onclick="acceptCookies()" style="
                    background: #10b981;
                    color: white;
                    border: none;
                    padding: 0.5rem 1rem;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    margin-right: 1rem;
                ">Aceitar</button>
                <button onclick="rejectCookies()" style="
                    background: #6b7280;
                    color: white;
                    border: none;
                    padding: 0.5rem 1rem;
                    border-radius: 0.5rem;
                    cursor: pointer;
                ">Rejeitar</button>
            </div>
        `;
        
        document.body.appendChild(consentBanner);
    }
}

// Cookie consent handlers
function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    document.querySelector('.cookie-consent').remove();
    
    // Initialize analytics or other tracking
    console.log('Cookies accepted - Initialize tracking');
}

function rejectCookies() {
    localStorage.setItem('cookieConsent', 'rejected');
    document.querySelector('.cookie-consent').remove();
    
    console.log('Cookies rejected');
}

// Performance optimization
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    if ('loading' in HTMLImageElement.prototype) {
        images.forEach(img => {
            img.loading = 'lazy';
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Error handling
function initializeErrorHandling() {
    window.addEventListener('error', function(e) {
        console.error('JavaScript Error:', e.error);
        // You could send this to an error tracking service
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        console.error('Unhandled Promise Rejection:', e.reason);
        // You could send this to an error tracking service
    });
}

// Main initialization function
function initializeApp() {
    console.log('Proteção Deles - Site Initialized');
    
    // Initialize all features
    initializeSmoothScrolling();
    initializeButtonAnimations();
    initializeParallaxEffect();
    initializeEntranceAnimations();
    initializeClickTracking();
    initializeFormValidation();
    initializeMobileMenu();
    initializeScrollToTop();
    initializeVideoPlayer();
    initializeCountdownTimer();
    initializeCookieConsent();
    optimizeImages();
    initializeErrorHandling();
    
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    console.log('All features initialized successfully');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Initialize when page is fully loaded (including images)
window.addEventListener('load', function() {
    console.log('Page fully loaded');
    
    // Remove any loading screens
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.remove();
        }, 500);
    }
});

// Handle page visibility changes (for analytics)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
    }
});

// Export functions for global access (if needed)
window.ProtecaoDeles = {
    toggleAccordion,
    acceptCookies,
    rejectCookies
};