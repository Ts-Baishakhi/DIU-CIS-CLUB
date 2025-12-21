// app.js - Complete Responsive JavaScript File

// DOM Elements
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const scrollTopBtn = document.querySelector('.scroll-top');

// -------------------- MOBILE MENU TOGGLE --------------------
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// -------------------- HERO SLIDER --------------------
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');

    if (!slides.length) return;

    let currentSlide = 0;

    // Create dots
    if (dotsContainer) {
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        updateDots();
    }

    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        updateDots();
    }

    function updateDots() {
        if (!dotsContainer) return;
        const dots = dotsContainer.querySelectorAll('span');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    setInterval(() => goToSlide(currentSlide + 1), 5000);
}

// -------------------- SCROLL TO TOP BUTTON --------------------
function initScrollTop() {
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
        scrollTopBtn.classList.toggle('visible', window.pageYOffset > 300);
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// -------------------- FORM VALIDATION --------------------
function initFormValidation() {
    const membershipForm = document.getElementById('membershipForm');
    const contactForm = document.getElementById('contactForm');

    function showError(input, message) {
        const errorElement = input.nextElementSibling || input.parentElement.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            input.style.borderColor = '#dc2626';
        }
    }

    function clearError(input) {
        const errorElement = input.nextElementSibling || input.parentElement.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.style.display = 'none';
            input.style.borderColor = '#e2e8f0';
        }
    }

    // Membership Form
    if (membershipForm) {
        membershipForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;

            const fullName = document.getElementById('fullName');
            if (!fullName.value.trim()) { showError(fullName, 'Full name is required'); isValid = false; }
            else clearError(fullName);

            const studentId = document.getElementById('studentId');
            const idPattern = /^[0-9]{7}$/;
            if (!idPattern.test(studentId.value)) { showError(studentId, 'Student ID must be 7 digits'); isValid = false; }
            else clearError(studentId);

            const email = document.getElementById('email');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value)) { showError(email, 'Please enter a valid email'); isValid = false; }
            else clearError(email);

            const agreeTerms = document.getElementById('agreeTerms');
            if (!agreeTerms.checked) { showError(agreeTerms, 'You must agree to the terms'); isValid = false; }
            else clearError(agreeTerms);

            if (isValid) {
                const successMsg = document.getElementById('formSuccess');
                successMsg.textContent = 'Thank you! Your application has been submitted successfully.';
                successMsg.style.display = 'block';
                membershipForm.reset();
                setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
            }
        });
    }

    // Contact Form
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add your validation here
            alert('Message sent successfully!');
            contactForm.reset();
        });
    }
}

// -------------------- EVENT FILTER --------------------
function initEventFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');
    const searchInput = document.getElementById('eventSearch');
    const searchBtn = document.getElementById('searchBtn');

    if (!filterButtons.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            eventCards.forEach(card => {
                card.style.display = (filterValue === 'all' || card.getAttribute('data-category') === filterValue) ? 'block' : 'none';
            });
        });
    });

    if (searchInput && searchBtn) {
        function performSearch() {
            const searchTerm = searchInput.value.toLowerCase();
            eventCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                card.style.display = (title.includes(searchTerm) || description.includes(searchTerm)) ? 'block' : 'none';
            });
        }

        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keyup', e => { if (e.key === 'Enter') performSearch(); });
    }
}

// -------------------- IMAGE GALLERY / LIGHTBOX --------------------
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.querySelector('.lightbox .close');

    if (!galleryItems.length) return;

    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

// -------------------- IMAGE VIEWER (SIMPLE) --------------------
function openImg(img) {
    document.getElementById("imgViewer").style.display = "flex";
    document.getElementById("viewerImg").src = img.src;
}
function closeImg() {
    document.getElementById("imgViewer").style.display = "none";
}

// -------------------- INITIALIZE --------------------
document.addEventListener('DOMContentLoaded', () => {
    initSlider();
    initScrollTop();
    initFormValidation();
    initEventFilter();
    initGallery();

    // Add current year to footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (menuToggle) menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
});

// -------------------- RESPONSIVE HELPER --------------------
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks) {
        navLinks.classList.remove('active');
        if (menuToggle) menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
});
