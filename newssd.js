// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        // Animate hamburger menu
        const hamburgers = mobileMenuToggle.querySelectorAll('.hamburger');
        if (mobileMenu.classList.contains('hidden')) {
            hamburgers.forEach(bar => {
                bar.style.transform = '';
            });
        } else {
            hamburgers[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            hamburgers[1].style.opacity = '0';
            hamburgers[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        }
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            const hamburgers = mobileMenuToggle.querySelectorAll('.hamburger');
            hamburgers.forEach(bar => {
                bar.style.transform = '';
            });
            hamburgers[1].style.opacity = '1';
        });
    });
});

// Enhanced Accordion functionality with smooth animations
document.addEventListener('DOMContentLoaded', function() {
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');

    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            const isActive = this.classList.contains('active');

            // Close all accordion items smoothly
            accordionTriggers.forEach(t => {
                t.classList.remove('active');
                const content = document.getElementById(t.getAttribute('data-target'));
                
                if (content.classList.contains('active')) {
                    content.classList.remove('active');
                    // Reset max-height for smooth closing
                    setTimeout(() => {
                        content.style.maxHeight = '0px';
                    }, 10);
                }
            });

            // Open clicked item if it wasn't already active
            if (!isActive) {
                this.classList.add('active');
                
                // Measure the actual height needed for smooth opening
                targetContent.style.maxHeight = 'none';
                const height = targetContent.scrollHeight + 20; // Add some padding
                targetContent.style.maxHeight = '0px';
                
                // Trigger reflow and then animate
                requestAnimationFrame(() => {
                    targetContent.classList.add('active');
                    targetContent.style.maxHeight = height + 'px';
                    
                    // After animation completes, set to auto for responsive behavior
                    setTimeout(() => {
                        if (targetContent.classList.contains('active')) {
                            targetContent.style.maxHeight = 'none';
                        }
                    }, 400);
                });
            }
        });
    });
});

// Real-time clock functionality
function updateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    
    const formattedTime = now.toLocaleString('en-US', options);
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = formattedTime;
    }
}

// Start the clock
document.addEventListener('DOMContentLoaded', function() {
    updateTime(); // Update immediately
    setInterval(updateTime, 1000); // Update every second
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Add active state to navigation based on scroll position
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-desktop a, .nav-mobile a');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
});

// Add loading animation for external links
document.addEventListener('DOMContentLoaded', function() {
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Add a subtle loading indication
            this.style.opacity = '0.7';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 200);
        });
    });
});

// Table row hover enhancement
document.addEventListener('DOMContentLoaded', function() {
    const tableRows = document.querySelectorAll('tbody tr');
    
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.01)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Add keyboard navigation for accordion
document.addEventListener('DOMContentLoaded', function() {
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');
    
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
});

// Intersection Observer for fade-in animations
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Add search functionality (basic implementation)
document.addEventListener('DOMContentLoaded', function() {
    // Add search input to navigation (optional feature)
    function addSearchFunctionality() {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search content...';
        searchInput.style.padding = '0.5rem';
        searchInput.style.marginLeft = '1rem';
        searchInput.style.borderRadius = '0.375rem';
        searchInput.style.border = '1px solid var(--border)';
        searchInput.style.fontSize = '0.875rem';
        
        // This is a placeholder for search functionality
        // You can extend this to actually search through the content
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            // Basic search implementation could go here
        });
    }
    
    // Uncomment to enable search
    // addSearchFunctionality();
});

// Error handling for failed external links
document.addEventListener('DOMContentLoaded', function() {
    const externalLinks = document.querySelectorAll('a[href^="http"], a[href^="https"]');
    
    externalLinks.forEach(link => {
        link.addEventListener('error', function() {
            console.warn('Failed to load external resource:', this.href);
        });
    });
});

// Add copy-to-clipboard functionality for links
document.addEventListener('DOMContentLoaded', function() {
    const materialLinks = document.querySelectorAll('.material-links a');
    
    materialLinks.forEach(link => {
        link.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            navigator.clipboard.writeText(this.href).then(() => {
                // Show a brief confirmation
                const originalText = this.textContent;
                this.textContent = '[Copied!]';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 1000);
            });
        });
    });
});

// Performance monitoring (optional)
window.addEventListener('load', function() {
    // Log performance metrics
    const performanceData = performance.getEntriesByType('navigation')[0];
    console.log('Page load time:', performanceData.loadEventEnd - performanceData.loadEventStart, 'ms');
});

// Dark mode toggle (optional feature for future enhancement)
function initDarkModeToggle() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.textContent = '🌙';
    darkModeToggle.style.position = 'fixed';
    darkModeToggle.style.bottom = '20px';
    darkModeToggle.style.right = '20px';
    darkModeToggle.style.width = '50px';
    darkModeToggle.style.height = '50px';
    darkModeToggle.style.borderRadius = '50%';
    darkModeToggle.style.border = 'none';
    darkModeToggle.style.backgroundColor = 'var(--primary)';
    darkModeToggle.style.color = 'var(--primary-foreground)';
    darkModeToggle.style.cursor = 'pointer';
    darkModeToggle.style.fontSize = '20px';
    darkModeToggle.style.zIndex = '1000';
    darkModeToggle.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        this.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    });
    
    // Uncomment to enable dark mode toggle
    // document.body.appendChild(darkModeToggle);
}

// Initialize optional features
document.addEventListener('DOMContentLoaded', function() {
    // initDarkModeToggle();
});