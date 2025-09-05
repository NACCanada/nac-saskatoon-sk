// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header background opacity on scroll
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(30, 60, 114, 0.98)';
        } else {
            header.style.background = 'rgba(30, 60, 114, 0.95)';
        }
    });
    
    // Add animation on scroll for video items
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
    
    // Observe video items for animation
    const videoItems = document.querySelectorAll('.video-item');
    videoItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
    
    // Observe about section for animation
    const aboutText = document.querySelector('.about-text');
    const aboutImage = document.querySelector('.about-image');
    
    if (aboutText) {
        aboutText.style.opacity = '0';
        aboutText.style.transform = 'translateX(-30px)';
        aboutText.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(aboutText);
    }
    
    if (aboutImage) {
        aboutImage.style.opacity = '0';
        aboutImage.style.transform = 'translateX(30px)';
        aboutImage.style.transition = 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s';
        observer.observe(aboutImage);
    }
    
    // Mobile menu toggle (if needed for future enhancement)
    const createMobileMenu = () => {
        const nav = document.querySelector('nav');
        const navUl = nav.querySelector('ul');
        
        // Create mobile menu button
        const menuButton = document.createElement('button');
        menuButton.classList.add('mobile-menu-button');
        menuButton.innerHTML = '☰';
        menuButton.style.display = 'none';
        menuButton.style.background = 'none';
        menuButton.style.border = 'none';
        menuButton.style.color = '#fff';
        menuButton.style.fontSize = '1.5rem';
        menuButton.style.cursor = 'pointer';
        
        // Insert button before nav ul
        nav.insertBefore(menuButton, navUl);
        
        // Toggle mobile menu
        menuButton.addEventListener('click', () => {
            navUl.classList.toggle('mobile-open');
        });
        
        // Show/hide mobile menu button based on screen size
        const checkScreenSize = () => {
            if (window.innerWidth <= 768) {
                menuButton.style.display = 'block';
                navUl.style.display = navUl.classList.contains('mobile-open') ? 'flex' : 'none';
            } else {
                menuButton.style.display = 'none';
                navUl.style.display = 'flex';
                navUl.classList.remove('mobile-open');
            }
        };
        
        window.addEventListener('resize', checkScreenSize);
        checkScreenSize();
    };
    
    // Initialize mobile menu
    createMobileMenu();
});

// Add CSS for mobile menu via JavaScript
const mobileMenuStyles = `
    @media (max-width: 768px) {
        nav ul.mobile-open {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(30, 60, 114, 0.98);
            flex-direction: column;
            padding: 1rem 0;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        nav ul.mobile-open li {
            margin: 0.5rem 0;
        }
    }
`;

// Inject mobile menu styles
const style = document.createElement('style');
style.textContent = mobileMenuStyles;
document.head.appendChild(style);