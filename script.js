// Vida Wellness Website - Minimal JS for interactions

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Close details when another opens (for FAQ accordions)
    const details = document.querySelectorAll('details');
    details.forEach(detail => {
        detail.addEventListener('toggle', () => {
            if (detail.open) {
                details.forEach(other => {
                    if (other !== detail) {
                        other.open = false;
                    }
                });
            }
        });
    });

    // Track CTA clicks
    const ctaButtons = document.querySelectorAll('.btn-primary, .cta-button');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.href && !btn.href.includes('[DATA_NEEDED]')) {
                console.log('CTA clicked:', btn.textContent);
            }
        });
    });
});

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
    const nav = document.querySelector('.nav-links');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// Copy-to-clipboard for contact info
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied: ' + text);
    });
}
