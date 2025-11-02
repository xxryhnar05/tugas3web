// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Active navigation link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simulate form submission
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('Terima kasih! Pesan Anda telah berhasil dikirim. Saya akan membalasnya segera.');
        this.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Animate skill bars on scroll
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
};

// Hide scroll indicator when user starts scrolling
const profileDetails = document.querySelector('.profile-details');
const scrollIndicator = document.querySelector('.scroll-indicator');

if (profileDetails && scrollIndicator) {
    profileDetails.addEventListener('scroll', () => {
        if (profileDetails.scrollTop > 10) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.transition = 'opacity 0.3s ease';
        } else {
            scrollIndicator.style.opacity = '0.7';
        }
    });
}

// Pastikan semua elemen visible saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    console.log('Profile details container:', document.querySelector('.profile-details-container'));
    console.log('Detail items found:', document.querySelectorAll('.detail-item').length);
    
    // Pastikan semua section visible
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '1';
    });
    
    // Pastikan profile details visible
    const profileDetailsContainer = document.querySelector('.profile-details-container');
    const profileDetails = document.querySelector('.profile-details');
    if (profileDetailsContainer) {
        profileDetailsContainer.style.opacity = '1';
        profileDetailsContainer.style.visibility = 'visible';
        profileDetailsContainer.style.display = 'block';
    }
    if (profileDetails) {
        profileDetails.style.opacity = '1';
        profileDetails.style.visibility = 'visible';
        profileDetails.style.display = 'block';
    }
});

// Intersection Observer for animations (disederhanakan)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 1s ease-out forwards`;
            
            // Animate skill bars when about section is in view
            if (entry.target.id === 'about') {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe sections for animation (opsional)
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});