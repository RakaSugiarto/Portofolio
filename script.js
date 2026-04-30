document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth scroll for anchor links (handling mobile menu close)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active'); // Close menu if open

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Modal Pop-Up Functions
window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "flex";
        document.body.style.overflow = "hidden"; // Prevent scrolling when modal is open
    }
}

window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Close modal when clicking outside of it (the dark background)
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Dynamic Project Feature Function
window.featureProject = function(btnElement) {
    const card = btnElement.closest('.project-card');
    const dynamicShowcase = document.getElementById('dynamic-showcase');
    
    // Clear other active cards
    document.querySelectorAll('.project-card').forEach(c => c.classList.remove('active-card'));
    card.classList.add('active-card');

    // Extract Data from clicked card
    const imgSrc = card.querySelector('.card-img img').src;
    const title = card.querySelector('h3').textContent;
    const tagsHTML = card.querySelector('.project-tags').innerHTML;
    
    // Extract textual data
    const problemText = card.querySelector('.data-problem') ? card.querySelector('.data-problem').textContent : "";
    const solutionText = card.querySelector('.data-solution') ? card.querySelector('.data-solution').textContent : "";
    const resultText = card.querySelector('.data-result') ? card.querySelector('.data-result').textContent : "";

    // Inject into Dynamic Showcase
    document.getElementById('showcase-img').src = imgSrc;
    document.getElementById('showcase-title').textContent = title;
    document.getElementById('showcase-tags').innerHTML = tagsHTML;
    
    // Build metrics HTML
    document.getElementById('showcase-metrics').innerHTML = `
        <div class="metric"><strong>Problem:</strong> ${problemText}</div>
        <div class="metric"><strong>Solution:</strong> ${solutionText}</div>
        <div class="metric"><strong>Result:</strong> ${resultText}</div>
    `;

    // Reveal and scroll to showcase
    dynamicShowcase.style.display = 'flex';
    
    // Add small timeout to ensure display:flex is registered before scrolling
    setTimeout(() => {
        const offsetPosition = dynamicShowcase.offsetTop - 80; // slightly above
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }, 50);
}
