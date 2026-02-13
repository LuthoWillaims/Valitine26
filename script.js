// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Landing page enter button
    const enterBtn = document.getElementById('enterBtn');
    const landingSection = document.getElementById('landing');
    const letterToGodSection = document.getElementById('letter-to-god');
    
    enterBtn.addEventListener('click', function() {
        landingSection.classList.add('hidden');
        letterToGodSection.classList.remove('hidden');
        
        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Trigger fade-in animations
        setTimeout(() => {
            observeElements();
        }, 100);
    });
    
    // Intersection Observer for fade-in animations
    const observeElements = () => {
        const fadeElements = document.querySelectorAll('.letter-paragraph.fade-in');
        const timelineItems = document.querySelectorAll('.timeline-item[data-reveal]');
        
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        fadeElements.forEach(el => observer.observe(el));
        timelineItems.forEach(el => observer.observe(el));
    };
    
    // Adventure buttons functionality
    const adventureButtons = document.querySelectorAll('.adventure-btn');
    const adventureDetails = document.getElementById('adventure-details');
    const adventureContents = document.querySelectorAll('.adventure-content');
    
    adventureButtons.forEach(button => {
        button.addEventListener('click', function() {
            const adventureType = this.getAttribute('data-adventure');
            
            // Remove active class from all buttons
            adventureButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all adventure contents
            adventureContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // Show selected adventure content
            const selectedContent = document.querySelector(`[data-content="${adventureType}"]`);
            if (selectedContent) {
                adventureDetails.classList.add('show');
                setTimeout(() => {
                    selectedContent.classList.add('active');
                }, 100);
            }
        });
    });
    
    // Smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Initialize observers on page load for visible elements
    window.addEventListener('load', observeElements);
    
    // Add parallax effect to stars (subtle)
    let lastScrollY = window.scrollY;
    const stars = document.querySelector('.stars');
    
    if (stars) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                stars.style.transform = `translateY(${scrollY * 0.5}px)`;
            }
            lastScrollY = scrollY;
        }, { passive: true });
    }
    
    // Prevent scroll on landing page until button is clicked
    let scrollEnabled = false;
    
    enterBtn.addEventListener('click', function() {
        scrollEnabled = true;
    });
    
    // Add smooth reveal for bat icon
    const batIcon = document.querySelector('.bat-icon');
    if (batIcon) {
        const batObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    batIcon.style.opacity = '1';
                }
            });
        }, { threshold: 0.5 });
        
        batObserver.observe(batIcon);
    }
});
