document.addEventListener('DOMContentLoaded', () => {
    // Reveal Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Form Alert
    const msgForm = document.getElementById('msgForm');
    if(msgForm) {
        msgForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Consultation request sent to Dr. Raj. We will contact you soon.');
            msgForm.reset();
        });
    }
});