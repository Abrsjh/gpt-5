// Portfolio Interactive Features

class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupCustomCursor();
        this.setupScrollAnimations();
        this.setupHeroShowcase();
        this.setupSkillCards();
        this.setupGalleryFilters();
        this.setupContactForm();
        this.setupSmoothScroll();
        this.setupIntersectionObserver();
        this.setupBentoGrid();
    }

    // Custom Cursor
    setupCustomCursor() {
        const cursor = document.querySelector('.custom-cursor');
        const cursorDot = document.querySelector('.custom-cursor-dot');
        
        if (window.innerWidth > 768 && cursor && cursorDot) {
            document.addEventListener('mousemove', (e) => {
                cursor.style.left = (e.clientX - 20) + 'px';
                cursor.style.top = (e.clientY - 20) + 'px';
                
                cursorDot.style.left = (e.clientX - 2) + 'px';
                cursorDot.style.top = (e.clientY - 2) + 'px';
            });

            // Cursor interactions
            const interactiveElements = document.querySelectorAll('a, button, .bento-item, .skill-card, .masonry-item');
            
            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.style.transform = 'scale(1.5)';
                    cursor.style.borderColor = '#8a2be2';
                    cursorDot.style.backgroundColor = '#8a2be2';
                });
                
                el.addEventListener('mouseleave', () => {
                    cursor.style.transform = 'scale(1)';
                    cursor.style.borderColor = '#00ffff';
                    cursorDot.style.backgroundColor = '#00ffff';
                });
            });
        }
    }

    // Hero Project Showcase Rotation
    setupHeroShowcase() {
        const showcaseItems = document.querySelectorAll('.showcase-item');
        if (showcaseItems.length === 0) return;
        
        let currentIndex = 0;

        const rotateProjects = () => {
            showcaseItems.forEach(item => item.classList.remove('active'));
            showcaseItems[currentIndex].classList.add('active');
            currentIndex = (currentIndex + 1) % showcaseItems.length;
        };

        // Initialize first item
        showcaseItems[0].classList.add('active');

        // Auto-rotate every 4 seconds
        setInterval(rotateProjects, 4000);

        // Manual control on click
        const heroRight = document.querySelector('.hero-right');
        if (heroRight) {
            heroRight.addEventListener('click', rotateProjects);
        }
    }

    // Skills Cards Expansion
    setupSkillCards() {
        const skillCards = document.querySelectorAll('.skill-card');
        
        skillCards.forEach(card => {
            card.addEventListener('click', () => {
                // Close all other cards
                skillCards.forEach(otherCard => {
                    if (otherCard !== card) {
                        otherCard.classList.remove('expanded');
                    }
                });
                
                // Toggle current card
                card.classList.toggle('expanded');
            });

            // Enhanced hover effects
            card.addEventListener('mouseenter', () => {
                if (!card.classList.contains('expanded')) {
                    card.style.transform = 'translateY(-8px) scale(1.02)';
                }
            });

            card.addEventListener('mouseleave', () => {
                if (!card.classList.contains('expanded')) {
                    card.style.transform = 'translateY(0) scale(1)';
                }
            });
        });
    }

    // Gallery Filtering
    setupGalleryFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.masonry-item');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.dataset.filter;
                
                // Filter items with animation
                galleryItems.forEach((item, index) => {
                    setTimeout(() => {
                        if (filter === 'all' || item.dataset.category === filter) {
                            item.style.display = 'block';
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(20px)';
                            
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0)';
                            }, 50);
                        } else {
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(-20px)';
                            
                            setTimeout(() => {
                                item.style.display = 'none';
                            }, 300);
                        }
                    }, index * 50);
                });
            });
        });
    }

    // Contact Form
    setupContactForm() {
        const form = document.querySelector('.contact-form');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = '#50c878';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    form.reset();
                }, 2000);
            }, 1500);
        });

        // Enhanced form interactions
        const formControls = document.querySelectorAll('.form-control');
        
        formControls.forEach(control => {
            control.addEventListener('focus', () => {
                control.parentElement.classList.add('focused');
            });
            
            control.addEventListener('blur', () => {
                if (!control.value) {
                    control.parentElement.classList.remove('focused');
                }
            });
        });
    }

    // Smooth Scroll for Navigation
    setupSmoothScroll() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight || 80;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Also handle button clicks in hero
        const heroButtons = document.querySelectorAll('.hero-actions a');
        heroButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = btn.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight || 80;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Bento Grid Enhanced Interactions
    setupBentoGrid() {
        const bentoItems = document.querySelectorAll('.bento-item');
        
        bentoItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                const color = item.dataset.color;
                if (color) {
                    item.style.borderColor = color;
                    item.style.boxShadow = `0 20px 40px ${color}30`;
                }
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                item.style.boxShadow = '';
            });
            
            // Click interaction
            item.addEventListener('click', () => {
                item.style.transform = 'scale(0.98) translateY(-8px)';
                setTimeout(() => {
                    item.style.transform = '';
                }, 150);
            });
        });
    }

    // Intersection Observer for Scroll Animations
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '-50px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Special animations for different sections
                    if (entry.target.classList.contains('bento-item')) {
                        this.animateBentoItem(entry.target);
                    } else if (entry.target.classList.contains('timeline-item')) {
                        this.animateTimelineItem(entry.target);
                    } else if (entry.target.classList.contains('skill-card')) {
                        this.animateSkillCard(entry.target);
                    } else if (entry.target.classList.contains('masonry-item')) {
                        this.animateMasonryItem(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll(`
            .section-header,
            .bento-item,
            .skill-card,
            .timeline-item,
            .masonry-item,
            .contact-content
        `);

        animatedElements.forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    }

    // Specialized Animations
    animateBentoItem(item) {
        const delay = Array.from(item.parentElement.children).indexOf(item) * 100;
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
        }, delay);
    }

    animateTimelineItem(item) {
        const isLeft = item.classList.contains('timeline-left');
        const startTransform = isLeft ? 'translateX(-50px)' : 'translateX(50px)';
        
        item.style.opacity = '0';
        item.style.transform = startTransform;
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
            item.style.transition = 'all 0.8s ease';
        }, 200);
    }

    animateSkillCard(card) {
        const delay = Array.from(card.parentElement.children).indexOf(card) * 150;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) rotateX(0)';
        }, delay);
    }

    animateMasonryItem(item) {
        const delay = Array.from(item.parentElement.children).indexOf(item) * 100;
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, delay);
    }

    // Scroll-based animations and effects
    setupScrollAnimations() {
        let ticking = false;
        
        const updateScrollAnimations = () => {
            const scrolled = window.pageYOffset;
            const windowHeight = window.innerHeight;
            
            // Header background opacity
            const header = document.querySelector('.header');
            if (header) {
                const opacity = Math.min(scrolled / 100, 1);
                header.style.background = `rgba(10, 10, 10, ${0.8 + opacity * 0.15})`;
            }
            
            // Enhanced scroll effects for various elements
            const scrollElements = document.querySelectorAll('.bento-item, .skill-card');
            scrollElements.forEach(element => {
                const rect = element.getBoundingClientRect();
                if (rect.top < windowHeight && rect.bottom > 0) {
                    const progress = 1 - Math.max(0, rect.top / windowHeight);
                    const intensity = Math.min(progress * 0.2, 0.2);
                    
                    if (element.classList.contains('bento-item')) {
                        element.style.boxShadow = `0 ${10 + 20 * progress}px ${20 + 40 * progress}px rgba(0, 255, 255, ${intensity})`;
                    }
                }
            });
            
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollAnimations);
                ticking = true;
            }
        });
    }
}

// Enhanced Masonry Grid Interactions
document.addEventListener('DOMContentLoaded', () => {
    const masonryItems = document.querySelectorAll('.masonry-item');
    
    masonryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Create modal-like effect
            item.style.transform = 'scale(1.05)';
            item.style.zIndex = '1000';
            item.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.5)';
            
            setTimeout(() => {
                item.style.transform = '';
                item.style.zIndex = '';
                item.style.boxShadow = '';
            }, 800);
        });
    });
});

// Performance Optimization
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main app
    const app = new PortfolioApp();
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.body.style.transition = 'all 0.8s ease';
        document.body.style.opacity = '1';
        document.body.style.transform = 'translateY(0)';
    }, 100);

    // Ensure all images are loaded and visible
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.style.display = 'block';
        } else {
            img.addEventListener('load', () => {
                img.style.display = 'block';
            });
        }
    });

    // Initialize showcase rotation
    setTimeout(() => {
        const showcaseItems = document.querySelectorAll('.showcase-item');
        if (showcaseItems.length > 0) {
            showcaseItems[0].classList.add('active');
        }
    }, 500);
});

// Keyboard Navigation Enhancement
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Additional utility functions
const utils = {
    // Smooth reveal animation
    revealElement(element, delay = 0) {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
    },
    
    // Generate random float between min and max
    randomFloat(min, max) {
        return Math.random() * (max - min) + min;
    },
    
    // Clamp value between min and max
    clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }
};

// Additional scroll-triggered effects
window.addEventListener('scroll', debounce(() => {
    const scrolled = window.pageYOffset;
    
    // Parallax effect for hero section
    const heroRight = document.querySelector('.hero-right');
    if (heroRight) {
        heroRight.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    // Update navigation active states based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrolled >= sectionTop && scrolled < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}, 16));

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioApp, utils };
}