/**
 * Sargam 2019 App Showcase - Main JavaScript File
 */

// ===== DOM Content Loaded Event =====
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeScrollEffects();
    initializeInteractions();
});

// ===== Animation Functions =====

/**
 * Animate numbers with counting effect
 * @param {HTMLElement} element - The element to animate
 * @param {number} start - Starting number
 * @param {number} end - Ending number
 * @param {number} duration - Animation duration in milliseconds
 */
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.innerHTML = Math.floor(progress * (end - start) + start);
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    
    window.requestAnimationFrame(step);
}

/**
 * Initialize intersection observer for animations
 */
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe stats section
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

/**
 * Animate all counters in a given section
 * @param {HTMLElement} section - The section containing counters
 */
function animateCounters(section) {
    const counters = section.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        animateValue(counter, 0, target, 2000);
    });
}

// ===== Scroll Effects =====

/**
 * Initialize scroll-based effects
 */
function initializeScrollEffects() {
    window.addEventListener('scroll', handleScroll);
    initializeSmoothScrolling();
}

/**
 * Handle scroll events
 */
function handleScroll() {
    addParallaxEffect();
    // Add more scroll effects here if needed
}

/**
 * Add parallax effect to floating elements
 */
function addParallaxEffect() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const rotation = scrolled * 0.1;
        element.style.transform = `translateY(${scrolled * speed}px) rotate(${rotation}deg)`;
    });
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initializeSmoothScrolling() {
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
}

// ===== Interactive Elements =====

/**
 * Initialize interactive elements
 */
function initializeInteractions() {
    initializeButtons();
    initializeCards();
}

/**
 * Initialize button interactions
 */
function initializeButtons() {
    // Play Store button
    const playStoreButtons = document.querySelectorAll('.btn-custom');
    playStoreButtons.forEach(button => {
        button.addEventListener('click', function() {
            handlePlayStoreClick();
        });
    });

    // Source code button
    const sourceCodeButtons = document.querySelectorAll('.btn-outline-light');
    sourceCodeButtons.forEach(button => {
        button.addEventListener('click', function() {
            handleSourceCodeClick();
        });
    });
}

/**
 * Initialize card hover effects
 */
function initializeCards() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Screenshot placeholders
    const screenshots = document.querySelectorAll('.screenshot-placeholder');
    
    screenshots.forEach(screenshot => {
        screenshot.addEventListener('click', function() {
            handleScreenshotClick(this);
        });
    });
}

// ===== Event Handlers =====

/**
 * Handle Play Store button click
 */
function handlePlayStoreClick() {
    // Add your Play Store URL here
    console.log('Redirecting to Play Store...');
    // window.open('https://play.google.com/store/apps/details?id=your.app.package', '_blank');
    
    // Show notification for demo
    showNotification('Play Store link would open here!', 'info');
}

/**
 * Handle source code button click
 */
function handleSourceCodeClick() {
    // Add your GitHub repository URL here
    console.log('Redirecting to source code...');
    // window.open('https://github.com/yourusername/sargam-app', '_blank');
    
    // Show notification for demo
    showNotification('Source code link would open here!', 'info');
}

/**
 * Handle screenshot click
 * @param {HTMLElement} screenshot - The clicked screenshot element
 */
function handleScreenshotClick(screenshot) {
    const title = screenshot.querySelector('h5').textContent;
    console.log(`Screenshot clicked: ${title}`);
    
    // Add lightbox or modal functionality here
    showNotification(`${title} screenshot clicked!`, 'success');
}

// ===== Utility Functions =====

/**
 * Show notification to user
 * @param {string} message - The message to show
 * @param {string} type - The type of notification (success, info, warning, error)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '5px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '9999',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        backgroundColor: getNotificationColor(type)
    });
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

/**
 * Get notification color based on type
 * @param {string} type - The notification type
 * @returns {string} - The CSS color
 */
function getNotificationColor(type) {
    const colors = {
        success: '#28a745',
        info: '#17a2b8',
        warning: '#ffc107',
        error: '#dc3545'
    };
    
    return colors[type] || colors.info;
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - The function to debounce
 * @param {number} wait - The debounce delay in milliseconds
 * @returns {Function} - The debounced function
 */
function debounce(func, wait) {
    let timeout;
    
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Performance Optimizations =====

// Debounced scroll handler for better performance
window.addEventListener('scroll', debounce(handleScroll, 10));

// ===== Error Handling =====

/**
 * Global error handler
 */
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    // You can add error reporting here
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    // You can add error reporting here
});

// ===== Additional Features =====

/**
 * Lazy load images when they come into view
 */
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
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
    
    images.forEach(img => imageObserver.observe(img));
}

/**
 * Initialize theme toggle if needed
 */
function initializeThemeToggle() {
    const themeToggle = document.querySelector('#theme-toggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            
            // Save theme preference
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
    }
}

/**
 * Initialize contact form if present
 */
function initializeContactForm() {
    const contactForm = document.querySelector('#contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
    }
}

/**
 * Handle form submission
 * @param {HTMLFormElement} form - The form element
 */
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        console.log('Form data:', data);
        showNotification('Message sent successfully!', 'success');
        
        // Reset form
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}