// Download PDF Function (local files in project root)
function downloadPDF(filename) {
    const link = document.createElement('a');
    // Fichier servi depuis le même dossier que les pages (XAMPP /htdocs/portfolioSaif)
    link.href = encodeURI(filename);
    const normalized = filename.replace(/\\/g, '/');
    link.download = normalized.split('/').pop() || normalized;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Cursor Trail Effect
const cursorTrail = document.querySelector('.cursor-trail');
if (cursorTrail) {
    document.addEventListener('mousemove', (e) => {
        cursorTrail.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
    });
}

// Smooth Scroll for internal anchors (if any remain)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Reveal on Scroll
const reveals = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Initial check

// Navbar background on scroll
const nav = document.querySelector('nav');
if (nav) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(10, 14, 39, 0.95)';
        } else {
            nav.style.background = 'rgba(10, 14, 39, 0.8)';
        }
    });
}

// Download tableau de compétences
function downloadCompetences() {
    const link = document.createElement('a');
    link.href = encodeURI('tableau de synthese.pdf');
    link.download = 'tableau de synthese.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

