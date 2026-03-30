// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});
// Initialize AOS Animation Library
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Rest of your existing JavaScript code remains the same...
// (Keep all your existing JavaScript code here)
// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navLinks.classList.remove('active');
        }
    });
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    let sections = document.querySelectorAll('section');
    let navLinks = document.querySelectorAll('.nav-links a');
    
    sections.forEach(section => {
        let top = section.offsetTop - 100;
        let bottom = top + section.offsetHeight;
        let scroll = window.scrollY;
        let id = section.getAttribute('id');
        
        if (scroll >= top && scroll < bottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Gallery Data
const galleryItems = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        category: 'web',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        description: 'Modern e-commerce solution'
    },
    {
        id: 2,
        title: 'Mobile Banking App',
        category: 'mobile',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        description: 'Secure banking application'
    },
    {
        id: 3,
        title: 'AI Chatbot',
        category: 'ai',
        image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        description: 'Intelligent customer service bot'
    },
    {
        id: 4,
        title: 'Portfolio Website',
        category: 'web',
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        description: 'Creative portfolio design'
    },
    {
        id: 5,
        title: 'Fitness Tracker App',
        category: 'mobile',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        description: 'Health and fitness tracking'
    },
    {
        id: 6,
        title: 'Predictive Analytics',
        category: 'ai',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        description: 'ML-powered analytics dashboard'
    }
];

// Display Gallery
const gallery = document.getElementById('gallery');
let currentFilter = 'all';
let currentIndex = 0;
let filteredItems = [...galleryItems];

function displayGallery() {
    const itemsToShow = currentFilter === 'all' ? galleryItems : galleryItems.filter(item => item.category === currentFilter);
    filteredItems = itemsToShow;
    
    gallery.innerHTML = itemsToShow.map((item, index) => `
        <div class="gallery-item" data-category="${item.category}" data-index="${index}">
            <img src="${item.image}" alt="${item.title}">
            <div class="overlay">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        </div>
    `).join('');

    // Add click event to gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            openLightbox(index);
        });
    });
}

// Filter Buttons
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        currentIndex = 0;
        displayGallery();
    });
});

// Lightbox Functionality
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const caption = document.getElementById('caption');

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.style.display = 'block';
}

function updateLightbox() {
    const item = filteredItems[currentIndex];
    lightboxImg.src = item.image;
    caption.innerHTML = `${item.title} - ${item.description}`;
}

function closeLightbox() {
    lightbox.style.display = 'none';
}

// Navigation in Lightbox
document.querySelector('.prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    updateLightbox();
});

document.querySelector('.next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % filteredItems.length;
    updateLightbox();
});

document.querySelector('.close').addEventListener('click', closeLightbox);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Gallery Navigation Buttons
document.getElementById('prevBtn').addEventListener('click', () => {
    if (filteredItems.length > 0) {
        currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        openLightbox(currentIndex);
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    if (filteredItems.length > 0) {
        currentIndex = (currentIndex + 1) % filteredItems.length;
        openLightbox(currentIndex);
    }
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'block') {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            document.querySelector('.prev').click();
        } else if (e.key === 'ArrowRight') {
            document.querySelector('.next').click();
        }
    }
});

// Initialize gallery
displayGallery();

// Add scroll animation
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.service-card, .gallery-item, .stat-item');
    elements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        if (position < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Form submission (prevent default for demo)
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
});                                                                 