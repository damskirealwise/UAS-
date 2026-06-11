/* ============================================
   SEAWISE CRUISE - Main JavaScript
   ============================================ */

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Booking Form Submission
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            date: document.getElementById('date').value,
            passengers: document.getElementById('passengers').value,
            package: document.getElementById('package').value,
            route: document.getElementById('route').value,
            notes: document.getElementById('notes').value,
            timestamp: new Date().toLocaleString('id-ID')
        };

        // Save to localStorage
        const bookings = JSON.parse(localStorage.getItem('seawise_bookings')) || [];
        bookings.push(formData);
        localStorage.setItem('seawise_bookings', JSON.stringify(bookings));

        // Show success message
        alert('✅ Pemesanan berhasil disimpan! Kami akan segera menghubungi Anda.');

        // Reset form
        bookingForm.reset();

        // Redirect to booking list
        setTimeout(() => {
            window.location.href = 'admin/bookings.html';
        }, 1500);
    });
}

// Smooth Scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Number animation for statistics (if needed)
function animateNumbers(element, target, duration = 1000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards and pricing cards
document.querySelectorAll('.service-card, .pricing-card, .contact-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = '#ff6b6b';
            } else {
                this.style.borderColor = '#e0e0e0';
            }
        });
    });
}

// Initialize form validation
if (bookingForm) {
    validateForm('bookingForm');
}

// Format phone number input
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.startsWith('62')) {
                // Format: +62 XXX-XXXX-XXXX
                value = '+' + value.slice(0, 2) + ' ' + value.slice(2, 5) + '-' + value.slice(5, 9) + '-' + value.slice(9, 12);
            } else if (value.startsWith('0')) {
                // Format: 0XXX-XXXX-XXXX
                value = '0' + value.slice(1, 4) + '-' + value.slice(4, 8) + '-' + value.slice(8, 11);
            }
        }
        e.target.value = value;
    });
}

// Auto-calculate pricing based on package and passengers
const packageSelect = document.getElementById('package');
const passengersInput = document.getElementById('passengers');

if (packageSelect && passengersInput) {
    const prices = {
        'Ekonomi': 500000,
        'Standard': 1200000,
        'Premium': 2500000
    };

    const updatePrice = () => {
        const selectedPackage = packageSelect.value;
        const passengers = parseInt(passengersInput.value) || 0;
        
        if (selectedPackage && passengers > 0) {
            const totalPrice = prices[selectedPackage] * passengers;
            // Display price (optional)
            console.log(`Total Price: Rp ${totalPrice.toLocaleString('id-ID')}`);
        }
    };

    packageSelect.addEventListener('change', updatePrice);
    passengersInput.addEventListener('input', updatePrice);
}

// Function to display current date as minimum date for booking
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const minDate = `${year}-${month}-${day}`;
    dateInput.setAttribute('min', minDate);
}

console.log('SEAWISE CRUISE - Website initialized successfully!');
