// NEX BAND scroll
const nexSection = document.getElementById('nex-section');
const slides = document.querySelectorAll('.text-slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;
let currentIndex = 0;

function goToSlide(index) {
    if (index === currentIndex) return;
    slides[currentIndex].classList.remove('active');
    slides[currentIndex].classList.add('exit');
    setTimeout(() => slides[currentIndex].classList.remove('exit'), 500);
    dots[currentIndex].classList.remove('active');
    currentIndex = index;
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
}

function onNexScroll() {
    const rect = nexSection.getBoundingClientRect();
    const sectionHeight = nexSection.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.min(Math.max(scrolled / sectionHeight, 0), 1);
    const index = Math.min(Math.floor(progress * totalSlides), totalSlides - 1);
    goToSlide(index);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index);
        const sectionHeight = nexSection.offsetHeight - window.innerHeight;
        const targetScroll = nexSection.offsetTop + (index / totalSlides) * sectionHeight;
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    });
});

window.addEventListener('scroll', onNexScroll, { passive: true });
onNexScroll();

// AURA BAND — drag/swipe carousel
const auraTrack = document.getElementById('auraTrack');
const adots = document.querySelectorAll('.adot');
const totalAura = 5;
let currentAura = 0;
let startX = 0;
let isDragging = false;

function goToAura(index) {
    if (index < 0 || index >= totalAura) return;
    adots[currentAura].classList.remove('active');
    currentAura = index;
    adots[currentAura].classList.add('active');
    auraTrack.style.transform = `translateX(-${currentAura * 100}vw)`;
}

auraTrack.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    isDragging = true;
    auraTrack.style.transition = 'none';
    e.preventDefault();
});

window.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    auraTrack.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    const diff = startX - e.clientX;
    if (diff > 50) goToAura(currentAura + 1);
    else if (diff < -50) goToAura(currentAura - 1);
    else goToAura(currentAura);
});

auraTrack.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    auraTrack.style.transition = 'none';
}, { passive: true });

auraTrack.addEventListener('touchend', (e) => {
    auraTrack.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    const diff = startX - e.changedTouches[0].clientX;
    if (diff > 50) goToAura(currentAura + 1);
    else if (diff < -50) goToAura(currentAura - 1);
    else goToAura(currentAura);
});

adots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToAura(i));
});

goToAura(0);
