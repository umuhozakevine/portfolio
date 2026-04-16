/*==================== CUSTOM CURSOR WITH TRAILING EFFECT ====================*/
const cursor = document.querySelector('.cursor');
let mouseX = 0, mouseY = 0; // Current mouse position
let cursorX = 0, cursorY = 0; // Current cursor div position

// Track mouse movement
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Smooth trailing animation using requestAnimationFrame
const animateCursor = () => {
    // Basic linear interpolation (lerp) for smooth following
    // Adjust 0.1 to change the "heaviness" (lower = slower/smoother)
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    cursor.style.transform = 'translate(-50%, -50%)';

    requestAnimationFrame(animateCursor);
};
animateCursor();

// Grow cursor on hover for interactive elements
const interactiveElements = document.querySelectorAll('a, button, .projects__card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%, -50%) scale(2.5)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%, -50%) scale(1)');
});

/*==================== SCROLL ACTIVE LINK HIGHLIGHTER ====================*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58, // Adjust for header height
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            sectionsClass?.classList.add('active-link');
        } else {
            sectionsClass?.classList.remove('active-link');
        }
    });
};
window.addEventListener('scroll', scrollActive);

/*==================== HEADER SCROLL BACKGROUND ====================*/
const scrollHeader = () => {
    const header = document.getElementById('header');
    // When the scroll is greater than 50 viewport height, add the scroll-header class
    this.scrollY >= 50 ? header.classList.add('scroll-header') 
                       : header.classList.remove('scroll-header');
};
window.addEventListener('scroll', scrollHeader);

/*==================== SCROLL REVEAL ANIMATIONS ====================*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
    // reset: true // Animations repeat each time you scroll up/down
});

// Home and Section Titles
sr.reveal('.home__name, .section__title', { delay: 500 });
sr.reveal('.home__subtitle, .home__creative', { delay: 600, origin: 'left' });
sr.reveal('.home__img-wrapper', { delay: 800, origin: 'bottom' });

// Staggered Project Reveals
sr.reveal('.projects__card', { interval: 150, origin: 'bottom' });

// Contact Info Reveal
sr.reveal('.contact__box', { interval: 100, origin: 'left' });

/*==================== EMAIL COPY FUNCTION ====================*/
const copyBtn = document.getElementById('copy-btn');
if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        const emailText = "umuhozakevine146@gmail.com";
        navigator.clipboard.writeText(emailText).then(() => {
            copyBtn.innerText = "Email Copied!";
            setTimeout(() => copyBtn.innerText = "Copy email", 2000);
        });
    });
}