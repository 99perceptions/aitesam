// ===== MAIN JAVASCRIPT FILE =====

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNavigation();
    initSmoothScrolling();
    initScrollAnimations();
    initEventHandlers();
    initActiveNavigation();
});

// ===== MOBILE NAVIGATION =====
function initMobileNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = navMenu.classList.contains('active') 
                    ? 'rotate(45deg) translate(5px, 5px)' 
                    : 'none';
            });
            
            if (navMenu.classList.contains('active')) {
                spans[1].style.opacity = '0';
                spans[2].style.transform = navMenu.classList.contains('active') 
                    ? 'rotate(-45deg) translate(7px, -6px)' 
                    : 'none';
            } else {
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    // Add animation classes when elements come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.value-card, .audience-card, .event-card, .feature-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// ===== EVENT HANDLERS =====
function initEventHandlers() {
    // Handle registration button clicks
    document.querySelectorAll('.event-card .btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            handleEventRegistration(this);
        });
    });
    
    // Handle CTA button clicks
    document.querySelectorAll('.cta-section .btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            handleCTAClick(this);
        });
    });
    
    // Handle form submissions (if forms are added)
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
    });
}

// ===== EVENT REGISTRATION HANDLER =====
function handleEventRegistration(button) {
    // Get event details
    const eventCard = button.closest('.event-card');
    const eventTitle = eventCard.querySelector('h3').textContent;
    const eventDate = eventCard.querySelector('.event-meta span:first-child').textContent;
    
    // Show confirmation modal or redirect to registration
    showRegistrationModal(eventTitle, eventDate);
}

// ===== REGISTRATION MODAL =====
function showRegistrationModal(eventTitle, eventDate) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('registration-modal');
    if (!modal) {
        modal = createRegistrationModal();
    }
    
    // Update modal content
    modal.querySelector('.modal-title').textContent = eventTitle;
    modal.querySelector('.modal-date').textContent = eventDate;
    
    // Show modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Focus trap for accessibility
    modal.focus();
}

// ===== CREATE REGISTRATION MODAL =====
function createRegistrationModal() {
    const modal = document.createElement('div');
    modal.id = 'registration-modal';
    modal.className = 'modal';
    modal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 2000;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div class="modal-content" style="
            background-color: white;
            padding: 32px;
            border-radius: 16px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            animation: slideUp 0.3s ease;
        ">
            <button class="modal-close" style="
                position: absolute;
                top: 16px;
                right: 16px;
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #6B7280;
            ">&times;</button>
            
            <h2 class="modal-title" style="
                color: #1A535C;
                margin-bottom: 16px;
                font-family: 'Lora', serif;
            "></h2>
            
            <p class="modal-date" style="
                color: #6B7280;
                margin-bottom: 24px;
                font-weight: 500;
            "></p>
            
            <form class="registration-form">
                <div style="margin-bottom: 16px;">
                    <label style="
                        display: block;
                        margin-bottom: 8px;
                        font-weight: 500;
                        color: #1C1C1A;
                    ">Full Name *</label>
                    <input type="text" required style="
                        width: 100%;
                        padding: 12px;
                        border: 1px solid #E5E7EB;
                        border-radius: 8px;
                        font-size: 16px;
                        font-family: 'Inter', sans-serif;
                    ">
                </div>
                
                <div style="margin-bottom: 16px;">
                    <label style="
                        display: block;
                        margin-bottom: 8px;
                        font-weight: 500;
                        color: #1C1C1A;
                    ">Email Address *</label>
                    <input type="email" required style="
                        width: 100%;
                        padding: 12px;
                        border: 1px solid #E5E7EB;
                        border-radius: 8px;
                        font-size: 16px;
                        font-family: 'Inter', sans-serif;
                    ">
                </div>
                
                <div style="margin-bottom: 16px;">
                    <label style="
                        display: block;
                        margin-bottom: 8px;
                        font-weight: 500;
                        color: #1C1C1A;
                    ">Phone Number</label>
                    <input type="tel" style="
                        width: 100%;
                        padding: 12px;
                        border: 1px solid #E5E7EB;
                        border-radius: 8px;
                        font-size: 16px;
                        font-family: 'Inter', sans-serif;
                    ">
                </div>
                
                <div style="margin-bottom: 24px;">
                    <label style="
                        display: block;
                        margin-bottom: 8px;
                        font-weight: 500;
                        color: #1C1C1A;
                    ">How did you hear about us?</label>
                    <select style="
                        width: 100%;
                        padding: 12px;
                        border: 1px solid #E5E7EB;
                        border-radius: 8px;
                        font-size: 16px;
                        font-family: 'Inter', sans-serif;
                    ">
                        <option value="">Please select</option>
                        <option value="social-media">Social Media</option>
                        <option value="friend">Friend/Family Referral</option>
                        <option value="search">Search Engine</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                
                <button type="submit" style="
                    width: 100%;
                    background-color: #1A535C;
                    color: white;
                    padding: 12px 24px;
                    border: none;
                    border-radius: 8px;
                    font-size: 16px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.3s ease;
                " onmouseover="this.style.backgroundColor='#123A40'" onmouseout="this.style.backgroundColor='#1A535C'">
                    Register for Event
                </button>
            </form>
        </div>
    `;
    
    // Add event listeners
    modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
    });
    
    modal.querySelector('.registration-form').addEventListener('submit', (e) => {
        e.preventDefault();
        handleRegistrationSubmission(modal);
    });
    
    document.body.appendChild(modal);
    return modal;
}

// ===== CLOSE MODAL =====
function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ===== HANDLE REGISTRATION SUBMISSION =====
function handleRegistrationSubmission(modal) {
    const form = modal.querySelector('.registration-form');
    const formData = new FormData(form);
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Registering...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Success message
        showSuccessMessage(modal);
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}

// ===== SHOW SUCCESS MESSAGE =====
function showSuccessMessage(modal) {
    const modalContent = modal.querySelector('.modal-content');
    modalContent.innerHTML = `
        <div style="text-align: center; padding: 32px;">
            <div style="
                width: 80px;
                height: 80px;
                background-color: #10B981;
                border-radius: 50%;
                margin: 0 auto 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            ">
                <i class="fas fa-check" style="color: white; font-size: 32px;"></i>
            </div>
            
            <h2 style="
                color: #1A535C;
                margin-bottom: 16px;
                font-family: 'Lora', serif;
            ">Registration Successful!</h2>
            
            <p style="
                color: #6B7280;
                margin-bottom: 24px;
                line-height: 1.6;
            ">Thank you for registering! You'll receive a confirmation email shortly with event details and access information.</p>
            
            <button onclick="this.closest('#registration-modal').style.display='none'; document.body.style.overflow='auto';" style="
                background-color: #1A535C;
                color: white;
                padding: 12px 24px;
                border: none;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 500;
                cursor: pointer;
            ">Close</button>
        </div>
    `;
}

// ===== CTA CLICK HANDLER =====
function handleCTAClick(button) {
    const buttonText = button.textContent.trim();
    
    if (buttonText.includes('Workshop') || buttonText.includes('Events')) {
        // Scroll to events section or redirect to events page
        const eventsSection = document.querySelector('.events-preview');
        if (eventsSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            window.scrollTo({
                top: eventsSection.offsetTop - headerHeight - 20,
                behavior: 'smooth'
            });
        }
    } else if (buttonText.includes('Consultation') || buttonText.includes('Contact')) {
        // Redirect to contact page
        window.location.href = 'contact.html';
    }
}

// ===== ACTIVE NAVIGATION =====
function initActiveNavigation() {
    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===== FORM SUBMISSION HANDLER =====
function handleFormSubmission(form) {
    const formData = new FormData(form);
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Submitting...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset form and show success message
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        showFormSuccess();
    }, 1500);
}

// ===== FORM SUCCESS MESSAGE =====
function showFormSuccess() {
    // You can implement a toast notification or modal here
    alert('Thank you! Your message has been sent successfully. We will get back to you soon.');
}

// ===== UTILITY FUNCTIONS =====

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Debounce function for search and input handling
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// ===== ACCESSIBILITY ENHANCEMENTS =====

// Keyboard navigation for modals
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('registration-modal');
    if (modal && modal.style.display === 'flex' && e.key === 'Escape') {
        closeModal(modal);
    }
});

// Focus management for accessibility
document.addEventListener('focusin', function(e) {
    const modal = document.getElementById('registration-modal');
    if (modal && modal.style.display === 'flex' && !modal.contains(e.target)) {
        e.stopPropagation();
        modal.querySelector('.modal-content').focus();
    }
});

// ===== CONSOLE LOG FOR DEVELOPMENT =====
console.log('Aitesam website loaded successfully! 🕌');

// ===== CSS ANIMATIONS (for keyframes not in CSS) =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideUp {
        from { 
            opacity: 0; 
            transform: translateY(30px); 
        }
        to { 
            opacity: 1; 
            transform: translateY(0); 
        }
    }
`;
document.head.appendChild(style);