
// Hero Slider
const slides = document.querySelectorAll('.slide');
let current = 0;

setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
}, 4000);

// Mobile Menu Toggle
const hamburgerMenu = document.querySelector('.hamburger-menu');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenuBtn = document.querySelector('.close-menu');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

// Open menu
hamburgerMenu.addEventListener('click', () => {
    hamburgerMenu.classList.add('active');
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close menu
closeMenuBtn.addEventListener('click', () => {
    hamburgerMenu.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close menu when clicking on links
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburgerMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Close menu when clicking outside
mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
        hamburgerMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});



window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".premium-loader").style.opacity = "0";

        setTimeout(() => {
            document.querySelector(".premium-loader").style.display = "none";
        }, 600);

    }, 2000);
});
