// DOM Elements
const btnOpen = document.getElementById('btnOpen');
const mainContent = document.getElementById('mainContent');
const coverSection = document.getElementById('cover');
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
const rsvpForm = document.getElementById('rsvpForm');
const wishesForm = document.getElementById('wishesForm');
const wishesList = document.getElementById('wishesList');

// Music Player
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
    } else {
        bgMusic.play();
        musicToggle.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// Open Invitation
btnOpen.addEventListener('click', () => {
    coverSection.style.display = 'none';
    mainContent.classList.add('active');
    
    // Auto play music when invitation is opened
    if (!isPlaying) {
        bgMusic.play().catch(err => {
            console.log('Auto-play prevented:', err);
        });
        musicToggle.classList.add('playing');
        isPlaying = true;
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Countdown Timer
function updateCountdown() {
    const weddingDate = new Date('2025-08-03T11:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
});

// RSVP Form Submission
rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(rsvpForm);
    const name = formData.get('name');
    const guests = formData.get('guests');
    const attendance = formData.get('attendance');
    
    // Show success message
    const attendanceText = attendance === 'hadir' ? 'akan hadir' : 'tidak dapat hadir';
    alert(`Terima kasih ${name}! Konfirmasi Anda (${guests} orang - ${attendanceText}) telah kami terima.`);
    
    // Reset form
    rsvpForm.reset();
    
    // In a real application, you would send this data to a server
    console.log('RSVP Data:', { name, guests, attendance });
});

// Wishes Form Submission
wishesForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(wishesForm);
    const name = formData.get('name');
    const message = formData.get('message');
    
    // Create new wish element
    const wishItem = document.createElement('div');
    wishItem.className = 'wish-item';
    wishItem.style.opacity = '0';
    wishItem.style.transform = 'translateY(20px)';
    
    wishItem.innerHTML = `
        <div class="wish-header">
            <strong>${escapeHtml(name)}</strong>
            <span class="wish-time">Baru saja</span>
        </div>
        <p class="wish-message">${escapeHtml(message)}</p>
    `;
    
    // Add to top of wishes list
    wishesList.insertBefore(wishItem, wishesList.firstChild);
    
    // Animate in
    setTimeout(() => {
        wishItem.style.transition = 'all 0.5s ease';
        wishItem.style.opacity = '1';
        wishItem.style.transform = 'translateY(0)';
    }, 10);
    
    // Show success message
    alert(`Terima kasih ${name}! Ucapan Anda telah terkirim.`);
    
    // Reset form
    wishesForm.reset();
    
    // In a real application, you would send this data to a server
    console.log('Wish Data:', { name, message });
});

// Helper function to escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Copy Account Number
function copyAccount(elementId) {
    const accountElement = document.getElementById(elementId);
    const accountNumber = accountElement.textContent;
    
    // Create temporary input
    const tempInput = document.createElement('input');
    tempInput.value = accountNumber;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    
    // Show feedback
    const originalText = accountElement.textContent;
    accountElement.textContent = '✓ Tersalin!';
    accountElement.style.color = '#10b981';
    
    setTimeout(() => {
        accountElement.textContent = originalText;
        accountElement.style.color = '';
    }, 2000);
    
    // Also show alert
    alert(`Nomor rekening ${accountNumber} berhasil disalin!`);
}

// Copy Address
function copyAddress() {
    const address = 'Ds. Damarjati Watuanten RT 04 RW 02, Kalinyamatan, Jepara';
    
    // Create temporary input
    const tempInput = document.createElement('input');
    tempInput.value = address;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    
    // Show alert
    alert('Alamat berhasil disalin!');
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Lazy Loading Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Parallax Effect on Scroll (subtle)
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.cover-content');
    
    parallaxElements.forEach(el => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// Prevent right-click on images (optional - for photo protection)
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Handle form validation
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('invalid', (e) => {
            e.preventDefault();
            input.classList.add('error');
        });
        
        input.addEventListener('input', () => {
            input.classList.remove('error');
        });
    });
});

// Add error styling
const style = document.createElement('style');
style.textContent = `
    .error {
        border-color: #ef4444 !important;
        animation: shake 0.3s ease;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Console message
console.log('%c💒 Wedding Invitation', 'font-size: 20px; font-weight: bold; color: #d4a574;');
console.log('%cMade with ❤️', 'font-size: 14px; color: #666;');

// Performance optimization: Debounce resize events
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Handle resize-specific updates here if needed
        console.log('Window resized');
    }, 250);
});

// Add touch support for mobile
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Preload critical images
const criticalImages = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
];

criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

// Service Worker Registration (for PWA - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// Add to Home Screen prompt (PWA)
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // You can show a custom install button here
});

// Analytics tracking (placeholder)
function trackEvent(category, action, label) {
    console.log('Event tracked:', { category, action, label });
    // Integrate with Google Analytics or other analytics service
    // gtag('event', action, { 'event_category': category, 'event_label': label });
}

// Track button clicks
document.querySelectorAll('button, .btn-event, .btn-copy').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const btnText = e.target.textContent.trim();
        trackEvent('Button', 'Click', btnText);
    });
});

// Easter egg - Konami code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);
