// ==========================================
// JBP Digital Hub - Main Script
// ==========================================

// ==========================================
// PARTICLE BACKGROUND GENERATOR
// ==========================================
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const count = window.innerWidth < 768 ? 20 : 45;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 3 + 1;
        particle.style.cssText = `
            left: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            animation-duration: ${Math.random() * 4 + 3}s;
            animation-delay: ${Math.random() * 2}s;
            opacity: ${Math.random() * 0.5 + 0.15};
        `;

        container.appendChild(particle);
    }
}

createParticles();

// ==========================================
// MOBILE NAVIGATION TOGGLE
// ==========================================
const hamburger = document.getElementById('hamburger');
const navList   = document.getElementById('navList');
const navLinks  = document.querySelectorAll('.nav-list li a');

hamburger.addEventListener('click', () => {
    navList.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navList.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
        hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});

// ==========================================
// HEADER SCROLL EFFECT (Light Mode)
// ==========================================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(248, 247, 244, 0.98)';
        header.style.boxShadow = '0 4px 20px rgba(30, 38, 49, 0.08)';
    } else {
        header.style.backgroundColor = 'rgba(248, 247, 244, 0.92)';
        header.style.boxShadow = 'none';
    }
});

// ==========================================
// FAST SCROLL REVEAL ANIMATION
// ==========================================
const revealElements = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .service-card, .portfolio-card'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Fast staggered delay for grid items
            const siblings = Array.from(entry.target.parentElement?.children || []);
            const index    = siblings.indexOf(entry.target);
            const baseDelay = parseFloat(entry.target.style.getPropertyValue('--delay') || '0');
            const stagger   = index * 0.03;

            setTimeout(() => {
                entry.target.classList.add('visible');
                entry.target.style.opacity  = '1';
                entry.target.style.transform = 'none';
            }, (baseDelay + stagger) * 1000);

            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

revealElements.forEach(el => {
    if (!el.classList.contains('reveal-up') &&
        !el.classList.contains('reveal-left') &&
        !el.classList.contains('reveal-right')) {
        el.style.opacity  = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)';
    }
    revealObserver.observe(el);
});

// ==========================================
// FAST COUNTER ANIMATION FOR STATS
// ==========================================
function animateCounter(el, target, suffix = '') {
    let start = 0;
    const duration = 500; // Ultra fast counting
    const step = target / (duration / 16);

    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            start = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(start) + suffix;
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNums = entry.target.querySelectorAll('.stat-num');
            statNums.forEach(num => {
                const text  = num.textContent.trim();
                const match = text.match(/(\d+)(.+)?/);
                if (match) {
                    animateCounter(num, parseInt(match[1]), match[2] || '');
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ==========================================
// ACTIVE NAV HIGHLIGHT ON SCROLL
// ==========================================
const sections = document.querySelectorAll('section[id]');

const navHighlight = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.nav-list a').forEach(a => a.classList.remove('active-nav'));
            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`.nav-list a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active-nav');
        }
    });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => navHighlight.observe(s));

// ==========================================
// CONTACT FORM SUBMISSION
// ==========================================
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled  = true;

    const formData   = new FormData(this);
    const formObject = {};
    formData.forEach((value, key) => { formObject[key] = value; });

    fetch('https://formsubmit.co/ajax/manmohanpasi336@gmail.com', {
        method:  'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept':       'application/json'
        },
        body: JSON.stringify(formObject)
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #27ae60, #1e8449)';
            btn.style.color = '#fff';
            this.reset();
        } else {
            throw new Error('Send failed');
        }
    })
    .catch(() => {
        btn.innerHTML = '<i class="fas fa-times-circle"></i> Failed to Send';
        btn.style.background = 'linear-gradient(135deg, #c0392b, #922b21)';
        btn.style.color = '#fff';
    })
    .finally(() => {
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.color = '';
            btn.disabled = false;
        }, 4000);
    });
});

// ==========================================
// LOAD PROJECTS FROM API
// ==========================================
const API_URL = 'api.php';

async function loadProjectsOnSite() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (!portfolioGrid) return;

    portfolioGrid.innerHTML = `
        <div style="width:100%; text-align:center; padding: 40px 0;">
            <i class="fas fa-spinner fa-spin" style="font-size:2rem; color:var(--gold); margin-bottom:12px;"></i>
            <p style="color:var(--text-muted);">Loading projects...</p>
        </div>`;

    try {
        const response      = await fetch(API_URL);
        const data          = await response.json();
        const customProjects = data.projects || [];

        portfolioGrid.innerHTML = '';

        if (!Array.isArray(data.projects)) {
            portfolioGrid.innerHTML = '<p style="color:var(--text-muted);text-align:center;width:100%;">No project data returned.</p>';
            return;
        }

        if (customProjects.length === 0) {
            portfolioGrid.innerHTML = '<p style="color:var(--text-muted);text-align:center;width:100%;">No projects yet. Check back soon!</p>';
            return;
        }

        customProjects.forEach((p, i) => {
            const card = document.createElement('div');
            card.className = 'portfolio-card reveal-up';
            card.style.setProperty('--delay', `${i * 0.12}s`);
            card.innerHTML = `
                <div class="portfolio-content">
                    <h3>${p.name}</h3>
                    <p class="industry"><i class="fas fa-industry gold" style="margin-right:6px"></i><strong>Industry:</strong> ${p.industry}</p>
                    <p class="client"><i class="fas fa-user gold" style="margin-right:6px"></i><strong>Client:</strong> ${p.client}</p>
                    <p class="desc">${p.desc}</p>
                    <a href="${p.link}" target="_blank" class="btn-outline">View Project <i class="fas fa-external-link-alt"></i></a>
                </div>`;
            portfolioGrid.appendChild(card);

            // observe for reveal
            card.style.opacity   = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            revealObserver.observe(card);
        });

    } catch (err) {
        console.error('Error loading projects:', err);
        portfolioGrid.innerHTML = '<p style="color:#f44336;text-align:center;width:100%;">Could not load projects. Please refresh.</p>';
    }
}

loadProjectsOnSite();

// ==========================================
// FLOATING ICONS PARALLAX ON MOUSE MOVE
// ==========================================
document.addEventListener('mousemove', (e) => {
    const floats = document.querySelectorAll('.float-item');
    const xRatio = (e.clientX / window.innerWidth  - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;

    floats.forEach((el, i) => {
        const speed = (i % 3 + 1) * 6;
        el.style.transform = `translate(${xRatio * speed}px, ${yRatio * speed}px)`;
    });
});

// ==========================================
// ADD ACTIVE NAV STYLE
// ==========================================
const style = document.createElement('style');
style.textContent = `
  .nav-list a.active-nav:not(.btn-primary-sm) {
    color: var(--gold) !important;
  }
  .nav-list a.active-nav:not(.btn-primary-sm)::after {
    width: 100% !important;
  }
`;
document.head.appendChild(style);

// ==========================================
// PRELOADER & OFFLINE NETWORK HANDLER
// ==========================================
const sitePreloader = document.getElementById('sitePreloader');
const preloaderStatus = document.getElementById('preloaderStatus');
const offlineBox = document.getElementById('offlineBox');

function hidePreloader() {
    if (sitePreloader && navigator.onLine) {
        sitePreloader.classList.add('fade-out');
        setTimeout(() => {
            sitePreloader.style.display = 'none';
        }, 300);
    }
}

function showOfflineOverlay() {
    if (sitePreloader) {
        sitePreloader.style.display = 'flex';
        sitePreloader.classList.remove('fade-out');
        if (preloaderStatus) preloaderStatus.style.display = 'none';
        if (offlineBox) offlineBox.style.display = 'block';
    }
}

function showOnlineOverlay() {
    if (offlineBox) {
        offlineBox.innerHTML = `
            <div class="offline-badge online-badge"><i class="fas fa-check-circle"></i> Back Online!</div>
            <p>Connection restored. Resuming...</p>
        `;
    }
    setTimeout(() => {
        hidePreloader();
        if (offlineBox) {
            offlineBox.style.display = 'none';
            offlineBox.innerHTML = `
                <div class="offline-badge"><i class="fas fa-wifi-slash"></i> No Internet Connection</div>
                <p>Please check your network. Reconnecting automatically when online...</p>
                <button class="btn-primary-sm mt-2" onclick="checkNetworkAndRetry()"><i class="fas fa-sync-alt"></i> Retry Connection</button>
            `;
        }
        if (preloaderStatus) preloaderStatus.style.display = 'flex';
    }, 1000);
}

window.addEventListener('load', () => {
    if (navigator.onLine) {
        setTimeout(hidePreloader, 400);
    } else {
        showOfflineOverlay();
    }
});

window.addEventListener('offline', showOfflineOverlay);
window.addEventListener('online', showOnlineOverlay);

function checkNetworkAndRetry() {
    const btn = offlineBox ? offlineBox.querySelector('button') : null;
    if (btn) btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Checking connection...';
    
    fetch('logo.svg', { method: 'HEAD', cache: 'no-store' })
        .then(() => {
            showOnlineOverlay();
        })
        .catch(() => {
            setTimeout(() => {
                if (btn) btn.innerHTML = '<i class="fas fa-sync-alt"></i> Retry Connection';
                showOfflineOverlay();
            }, 600);
        });
}
