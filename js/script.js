/* js/script.js */
document.addEventListener('DOMContentLoaded', () => {
    const langToggleBtn = document.getElementById('lang-toggle');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const body = document.body;
    
    // Default language is 'hi'
    let currentLang = 'hi';

    // WhatsApp elements
    const waNumber = '919039821252';
    const heroWaBtn = document.getElementById('hero-wa-btn');
    const floatWaBtn = document.getElementById('floating-wa');
    const doc1WaBtn = document.querySelector('.doc1-wa');
    const doc2WaBtn = document.querySelector('.doc2-wa');

    function updateWhatsAppLinks() {
        // Pre-filled messages based on language
        const msg = currentLang === 'hi' 
            ? 'नमस्ते डॉक्टर, मुझे परामर्श के लिए सहायता चाहिए।' 
            : 'Hello Doctor, I would like to consult with you.';
        
        const encodedMsg = encodeURIComponent(msg);
        const url = `https://wa.me/${waNumber}?text=${encodedMsg}`;
        
        if(heroWaBtn) heroWaBtn.href = url;
        if(floatWaBtn) floatWaBtn.href = url;
        if(doc1WaBtn) doc1WaBtn.href = url;
        if(doc2WaBtn) doc2WaBtn.href = url;
    }

    function applyTranslations(lang) {
        // Update all data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
        
        // Toggle Font families based on language
        if (lang === 'hi') {
            body.classList.remove('lang-en');
            body.classList.add('lang-hi');
        } else {
            body.classList.remove('lang-hi');
            body.classList.add('lang-en');
        }

        // Update Toggle Button State
        const hiLabel = document.querySelector('.lang-hi-label');
        const enLabel = document.querySelector('.lang-en-label');
        
        if (lang === 'hi') {
            hiLabel.classList.add('active');
            enLabel.classList.remove('active');
            langToggleBtn.classList.remove('english-active');
        } else {
            enLabel.classList.add('active');
            hiLabel.classList.remove('active');
            langToggleBtn.classList.add('english-active');
        }

        // Re-generate WhatsApp links with appropriate language message
        updateWhatsAppLinks();
    }

    // Initialize Translations on load
    applyTranslations(currentLang);

    // Language Toggle Listener
    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'hi' ? 'en' : 'hi';
        applyTranslations(currentLang);
    });

    // Mobile Menu Toggles
    mobileMenuBtn.addEventListener('click', () => {
        const isActive = mobileNav.classList.contains('active');
        if (isActive) {
            mobileNav.classList.remove('active');
        } else {
            mobileNav.classList.add('active');
        }
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });

    // Handle scroll for sticky header shadow
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 20) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });
});
