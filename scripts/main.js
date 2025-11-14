// ===== SOCIAL SHARING FUNCTIONS =====

// Share on Facebook
function shareOnFacebook(url, title) {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`;
    openSharingWindow(facebookUrl);
}

// Share on Twitter
function shareOnTwitter(url, title) {
    const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}&hashtags=Aitesam,IslamicGuidance,Faith`;
    openSharingWindow(twitterUrl);
}

// Share on LinkedIn
function shareOnLinkedIn(url) {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    openSharingWindow(linkedInUrl);
}

// Share on WhatsApp
function shareOnWhatsApp(url, title) {
    const whatsappText = `${title} ${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;
    openSharingWindow(whatsappUrl);
}

// Share via Email
function shareOnEmail(title, description, url) {
    const subject = `Check out this article: ${title}`;
    const body = `I thought you might find this article interesting:\n\n${title}\n\n${description}\n\nRead more: ${url}\n\n---\nShared from Aitesam Blog`;
    const emailUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = emailUrl;
}

// Copy link to clipboard
async function copyLink(url) {
    try {
        // Try using the modern clipboard API
        if (navigator.clipboard) {
            await navigator.clipboard.writeText(url);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = url;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            
            // Try to execute the copy command
            const successful = document.execCommand('copy');
            if (!successful) {
                throw new Error('execCommand failed');
            }
            
            document.body.removeChild(textArea);
        }
        
        // Show success feedback
        showCopySuccess();
        
    } catch (err) {
        console.error('Failed to copy link: ', err);
        
        // Fallback: Show the URL in a prompt for manual copying
        prompt('Please copy this link manually:', url);
    }
}

// Show copy success animation
function showCopySuccess() {
    const copyBtn = document.querySelector('.share-btn.copy');
    if (copyBtn) {
        // Add visual feedback
        copyBtn.classList.add('copied');
        
        // Temporarily change the icon to a checkmark
        const icon = copyBtn.querySelector('i');
        const originalIcon = icon.className;
        icon.className = 'fas fa-check';
        copyBtn.querySelector('span').textContent = 'Copied!';
        
        // Reset after 2 seconds
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            icon.className = originalIcon;
            copyBtn.querySelector('span').textContent = 'Copy Link';
        }, 2000);
    }
}

// Generic function to open sharing windows
function openSharingWindow(url) {
    // Calculate window position (center of screen)
    const width = 600;
    const height = 400;
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2;
    
    // Open the sharing window
    window.open(
        url,
        'sharing-window',
        `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
}

// ===== NAVIGATION FUNCTIONALITY =====

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
    
    // Close mobile menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
});

// ===== MEGA MENU FUNCTIONALITY =====

// Handle mega menu interactions
document.addEventListener('DOMContentLoaded', function() {
    const megaMenuItems = document.querySelectorAll('.nav-item-mega');
    
    megaMenuItems.forEach(item => {
        const megaMenu = item.querySelector('.mega-menu');
        
        if (megaMenu) {
            // Show mega menu on hover (desktop)
            item.addEventListener('mouseenter', function() {
                if (window.innerWidth > 768) {
                    megaMenu.style.display = 'block';
                }
            });
            
            item.addEventListener('mouseleave', function() {
                if (window.innerWidth > 768) {
                    megaMenu.style.display = 'none';
                }
            });
        }
    });
});

// ===== SMOOTH SCROLLING =====

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===== ARTICLE INTERACTIONS =====

// Highlight active reading progress
document.addEventListener('DOMContentLoaded', function() {
    const articleContent = document.querySelector('.article-body');
    
    if (articleContent) {
        // Track reading progress
        window.addEventListener('scroll', function() {
            const articleTop = articleContent.offsetTop;
            const articleHeight = articleContent.offsetHeight;
            const windowHeight = window.innerHeight;
            const scrollTop = window.pageYOffset;
            
            const progress = Math.min(
                Math.max((scrollTop - articleTop + windowHeight) / articleHeight, 0),
                1
            );
            
            // You could use this progress for a reading progress bar
            console.log('Reading progress:', Math.round(progress * 100) + '%');
        });
    }
});

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance optimization
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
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

// Throttle function for scroll events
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

// ===== ACCESSIBILITY ENHANCEMENTS =====

// Keyboard navigation for sharing buttons
document.addEventListener('DOMContentLoaded', function() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('keydown', function(e) {
            // Activate on Enter or Space key
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
        
        // Add ARIA labels for better accessibility
        if (!button.getAttribute('aria-label')) {
            const platform = button.querySelector('span')?.textContent || 'Share';
            button.setAttribute('aria-label', `Share on ${platform}`);
        }
    });
});

// ===== ERROR HANDLING =====

// Global error handler for unhandled promise rejections
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    // You could send this to an error tracking service
});

// Global error handler for JavaScript errors
window.addEventListener('error', function(event) {
    console.error('JavaScript error:', event.error);
    // You could send this to an error tracking service
});

// ===== COOKIES CONSENT MANAGEMENT =====

// Cookie consent functions
function initializeCookiesConsent() {
    // Check if user has already made a choice
    if (!hasCookieConsent()) {
        showCookiesConsentBanner();
    }
    
    // Load cookie preferences
    loadCookiePreferences();
}

function hasCookieConsent() {
    return localStorage.getItem('aitesam_cookies_consent') !== null;
}

function showCookiesConsentBanner() {
    const banner = document.getElementById('cookies-consent-banner');
    if (banner) {
        banner.classList.add('show');
    }
}

function hideCookiesConsentBanner() {
    const banner = document.getElementById('cookies-consent-banner');
    if (banner) {
        banner.classList.remove('show');
    }
}

function acceptAllCookies() {
    const preferences = {
        essential: true,
        functional: true,
        analytics: true,
        marketing: true,
        timestamp: new Date().toISOString(),
        version: '1.0'
    };
    
    saveCookiePreferences(preferences);
    hideCookiesConsentBanner();
    activateAllCookies();
    
    console.log('All cookies accepted');
}

function rejectNonEssentialCookies() {
    const preferences = {
        essential: true,
        functional: false,
        analytics: false,
        marketing: false,
        timestamp: new Date().toISOString(),
        version: '1.0'
    };
    
    saveCookiePreferences(preferences);
    hideCookiesConsentBanner();
    deactivateNonEssentialCookies();
    
    console.log('Non-essential cookies rejected');
}

function saveCookiePreferences(preferences) {
    localStorage.setItem('aitesam_cookies_consent', JSON.stringify(preferences));
}

function loadCookiePreferences() {
    const saved = localStorage.getItem('aitesam_cookies_consent');
    if (saved) {
        try {
            const preferences = JSON.parse(saved);
            applyCookiePreferences(preferences);
        } catch (e) {
            console.error('Error parsing cookie preferences:', e);
        }
    }
}

function applyCookiePreferences(preferences) {
    // Apply essential cookies (always on)
    if (preferences.essential) {
        console.log('Essential cookies activated');
    }
    
    // Apply functional cookies
    if (preferences.functional) {
        console.log('Functional cookies activated');
    }
    
    // Apply analytics cookies
    if (preferences.analytics) {
        activateAnalyticsCookies();
    } else {
        deactivateAnalyticsCookies();
    }
    
    // Apply marketing cookies
    if (preferences.marketing) {
        activateMarketingCookies();
    } else {
        deactivateMarketingCookies();
    }
}

function activateAnalyticsCookies() {
    // Initialize Google Analytics if not already loaded
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'analytics_storage': 'granted'
        });
    }
    console.log('Analytics cookies activated');
}

function deactivateAnalyticsCookies() {
    // Disable Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'analytics_storage': 'denied'
        });
    }
    console.log('Analytics cookies deactivated');
}

function activateMarketingCookies() {
    // Enable marketing cookies
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'ad_storage': 'granted',
            'ad_user_data': 'granted',
            'ad_personalization': 'granted'
        });
    }
    console.log('Marketing cookies activated');
}

function deactivateMarketingCookies() {
    // Disable marketing cookies
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied'
        });
    }
    console.log('Marketing cookies deactivated');
}

function activateAllCookies() {
    activateAnalyticsCookies();
    activateMarketingCookies();
}

function deactivateNonEssentialCookies() {
    deactivateAnalyticsCookies();
    deactivateMarketingCookies();
}

// Cookie settings modal functions
function openCookieSettings() {
    const modal = document.getElementById('cookies-settings-modal');
    if (modal) {
        modal.classList.add('active');
        loadCurrentPreferences();
    }
}

function closeCookieSettings() {
    const modal = document.getElementById('cookies-settings-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function loadCurrentPreferences() {
    const preferences = JSON.parse(localStorage.getItem('aitesam_cookies_consent') || '{}');
    
    // Update toggle switches
    const toggles = {
        'essential-toggle': preferences.essential !== false, // Default to true
        'functional-toggle': preferences.functional || false,
        'analytics-toggle': preferences.analytics || false,
        'marketing-toggle': preferences.marketing || false
    };
    
    Object.keys(toggles).forEach(id => {
        const toggle = document.getElementById(id);
        if (toggle) {
            toggle.checked = toggles[id];
        }
    });
}

function saveCookieSettings() {
    const preferences = {
        essential: document.getElementById('essential-toggle').checked,
        functional: document.getElementById('functional-toggle').checked,
        analytics: document.getElementById('analytics-toggle').checked,
        marketing: document.getElementById('marketing-toggle').checked,
        timestamp: new Date().toISOString(),
        version: '1.0'
    };
    
    saveCookiePreferences(preferences);
    applyCookiePreferences(preferences);
    hideCookiesConsentBanner();
    closeCookieSettings();
    
    console.log('Cookie preferences saved:', preferences);
}

// Global functions for HTML onclick handlers
window.acceptAllCookies = acceptAllCookies;
window.rejectNonEssentialCookies = rejectNonEssentialCookies;
window.openCookieSettings = openCookieSettings;
window.closeCookieSettings = closeCookieSettings;
window.saveCookieSettings = saveCookieSettings;

// ===== INITIALIZATION =====

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Aitesam website initialized successfully');
    
    // Initialize cookie consent first
    initializeCookiesConsent();
    
    // Add any initialization code here
    initializeWebsite();
});

// Main initialization function
function initializeWebsite() {
    // Initialize tooltips, modals, or other interactive elements
    initializeTooltips();
    initializeModals();
    
    // Add any other initialization here
    initializeEventListeners();
}

function initializeEventListeners() {
    // Close cookie settings modal when clicking outside
    const modal = document.getElementById('cookies-settings-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeCookieSettings();
            }
        });
    }
    
    // Handle escape key for modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCookieSettings();
        }
    });
}

// Initialize tooltips (placeholder)
function initializeTooltips() {
    // Add tooltip functionality if needed
}

// Initialize modals (placeholder)
function initializeModals() {
    // Add modal functionality if needed
}

// ===== SOCIAL MEDIA FUNCTIONS =====

// Open social media content in new tab
function openInNewTab(url) {
    if (url && url !== '#') {
        window.open(url, '_blank', 'noopener,noreferrer');
    }
}

// Open Facebook reel in new tab (legacy function)
function openReel(reelUrl) {
    window.open(reelUrl, '_blank', 'noopener,noreferrer');
}

// ===== NEWSLETTER FUNCTIONS =====

// Handle modern newsletter form submission
function initializeNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-modern-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const submitButton = this.querySelector('button[type="submit"]');
            const email = emailInput.value.trim();
            
            // Basic email validation
            if (!email || !isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Subscribing...';
            submitButton.disabled = true;
            
            // Simulate newsletter subscription (replace with actual API call)
            setTimeout(() => {
                // Reset button
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;
                emailInput.value = '';
                
                // Show success message
                showNotification('Thank you for subscribing to our newsletter!', 'success');
            }, 1500);
        });
    }
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return 'fa-check-circle';
        case 'error':
            return 'fa-exclamation-circle';
        case 'warning':
            return 'fa-exclamation-triangle';
        default:
            return 'fa-info-circle';
    }
}

// Add notification styles if not already present
function addNotificationStyles() {
    if (document.querySelector('#notification-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            max-width: 400px;
            padding: var(--space-md);
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            animation: slideInRight 0.3s ease;
        }
        
        .notification-success {
            background: var(--success);
            color: white;
        }
        
        .notification-error {
            background: var(--error);
            color: white;
        }
        
        .notification-warning {
            background: var(--warning);
            color: white;
        }
        
        .notification-info {
            background: var(--primary-500);
            color: white;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
        }
        
        .notification-close {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            padding: var(--space-xs);
            border-radius: var(--radius-sm);
            margin-left: auto;
        }
        
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNewsletterForm();
    addNotificationStyles();
});