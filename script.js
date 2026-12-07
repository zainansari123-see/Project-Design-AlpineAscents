
// ==========================================
// SUMMIT — Beyond Every Limit
// Website JavaScript
// ==========================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];

menuToggle.addEventListener('click', () => {

    const isOpen = nav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));

    document.body.classList.toggle('menu-open', isOpen);

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );

});


// Close mobile menu after clicking a navigation link

navLinks.forEach(link => {

    link.addEventListener('click', () => {

        nav.classList.remove('open');

        document.body.classList.remove('menu-open');

        menuToggle.setAttribute('aria-expanded', 'false');

    });

});


// 2. ACTIVE NAVIGATION LINK ON SCROLL

const sections = document.querySelectorAll('main section[id]');

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    'active',
                    link.getAttribute('href') === `#${entry.target.id}`
                );

            });

        }

    });

}, {
    rootMargin: '-35% 0px -55% 0px'
});

sections.forEach(section => {

    sectionObserver.observe(section);

});


// 3. SCROLL REVEAL ANIMATIONS

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(element => {

    revealObserver.observe(element);

});


// 4. LIVE DATE AND TIME TICKER

const dateEl = document.getElementById('ticker-date');

const timeEl = document.getElementById('ticker-time');

function updateClock() {

    const now = new Date();

    dateEl.textContent = now.toLocaleDateString(undefined, {

        weekday: 'short',

        day: '2-digit',

        month: 'short',

        year: 'numeric'

    });

    timeEl.textContent = now.toLocaleTimeString(undefined, {

        hour12: false

    });

}

updateClock();

setInterval(updateClock, 1000);


// 5. AUTOMATIC COPYRIGHT YEAR

document.getElementById('year').textContent =
    new Date().getFullYear();


// 6. VISITOR COUNTER (LOCAL DEMO)

const visitorEl = document.getElementById('visitor-count');

try {

    const countKey = 'summitDemoVisits';

    const count = Number(
        localStorage.getItem(countKey) || 1001
    ) + 1;

    localStorage.setItem(countKey, String(count));

    visitorEl.textContent = count.toLocaleString();

} catch {

    visitorEl.textContent = '1,002';

}


// Note:
// This is a local demonstration counter.
// A real global visitor counter requires a backend.


// 7. USER GEOLOCATION

const locationEl = document.getElementById('ticker-location');

const locationButton = document.getElementById('location-button');

locationButton.addEventListener('click', () => {

    if (!('geolocation' in navigator)) {

        locationEl.textContent =
            'Location: not supported by this browser';

        return;

    }

    locationButton.textContent = 'LOCATING...';

    navigator.geolocation.getCurrentPosition(

        position => {

            const lat =
                position.coords.latitude.toFixed(2);

            const lon =
                position.coords.longitude.toFixed(2);

            locationEl.textContent =
                `Location: ${lat}°, ${lon}°`;

            locationButton.textContent =
                'LOCATION SHARED ✓';

        },

        error => {

            const messages = {

                1: 'Location: permission denied',

                2: 'Location: unavailable',

                3: 'Location: request timed out'

            };

            locationEl.textContent =
                messages[error.code] || 'Location: unavailable';

            locationButton.textContent =
                'TRY AGAIN ↗';

        },

        {

            enableHighAccuracy: false,

            timeout: 10000,

            maximumAge: 60000

        }

    );

});


// 8. GALLERY LIGHTBOX

const lightbox = document.getElementById('lightbox');

const lightboxImage =
    document.getElementById('lightbox-image');


document.querySelectorAll('.gallery-item').forEach(item => {

    item.addEventListener('click', () => {

        lightboxImage.src = item.dataset.full;

        lightboxImage.alt =
            item.querySelector('img').alt;

        lightbox.classList.add('open');

        lightbox.setAttribute('aria-hidden', 'false');

        document.body.style.overflow = 'hidden';

    });

});


// Close gallery lightbox

function closeLightbox() {

    lightbox.classList.remove('open');

    lightbox.setAttribute('aria-hidden', 'true');

    lightboxImage.src = '';

    document.body.style.overflow = '';

}


// Close button

document.getElementById('lightbox-close')
    .addEventListener('click', closeLightbox);


// Close when clicking outside the image

lightbox.addEventListener('click', event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// Close with Escape key

document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {

        closeLightbox();

    }

});


// ==========================================
// END OF SUMMIT WEBSITE JAVASCRIPT
// ==========================================
