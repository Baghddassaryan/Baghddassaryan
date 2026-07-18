// ============================================================
// Gurgen Baghdasaryan — Portfolio interactions
// ============================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Mobile menu ----------
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    const open = navMenu.classList.toggle('active');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// ---------- Navbar state, scroll progress, back-to-top ----------
const navbar = document.getElementById('navbar');
const progressBar = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
    const scrollY = window.scrollY;

    navbar.classList.toggle('scrolled', scrollY > 30);
    backToTop.classList.toggle('show', scrollY > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (docHeight > 0 ? (scrollY / docHeight) * 100 : 0) + '%';

    // Highlight the nav link of the section in view
    let currentId = '';
    sections.forEach(section => {
        if (scrollY >= section.offsetTop - 120) {
            currentId = section.id;
        }
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

// ---------- Typing effect (hero roles) ----------
const roles = [
    'Full Stack .NET Developer',
    'C# / ASP.NET Core Engineer',
    'React Developer',
    'Problem Solver'
];
const typedTarget = document.getElementById('typed-text');

if (prefersReducedMotion) {
    typedTarget.textContent = roles[0];
} else {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeLoop() {
        const current = roles[roleIndex];

        if (!deleting) {
            charIndex++;
            typedTarget.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(typeLoop, 2000);
                return;
            }
            setTimeout(typeLoop, 70);
        } else {
            charIndex--;
            typedTarget.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
            setTimeout(typeLoop, 35);
        }
    }

    setTimeout(typeLoop, 600);
}

// ---------- Animated C# code window ----------
const codeLines = [
    '<span class="kw">using</span> <span class="ty">System</span>;',
    '',
    '<span class="kw">namespace</span> <span class="ty">Portfolio</span>',
    '{',
    '    <span class="kw">public class</span> <span class="ty">Developer</span>',
    '    {',
    '        <span class="kw">public string</span> Name <span class="kw">=&gt;</span> <span class="st">"Gurgen Baghdasaryan"</span>;',
    '        <span class="kw">public string</span>[] Stack <span class="kw">=&gt;</span> <span class="kw">new</span>[]',
    '            { <span class="st">"C#"</span>, <span class="st">"ASP.NET Core"</span>, <span class="st">"React"</span>, <span class="st">"SQL"</span> };',
    '',
    '        <span class="kw">public async</span> <span class="ty">Task</span>&lt;<span class="ty">Solution</span>&gt; <span class="me">BuildAsync</span>(<span class="ty">Problem</span> problem)',
    '        {',
    '            <span class="cm">// Clean code. Solid architecture.</span>',
    '            <span class="kw">var</span> solution = <span class="kw">await</span> _skills.<span class="me">ApplyAsync</span>(problem);',
    '            <span class="kw">return</span> solution.<span class="me">Optimize</span>();',
    '        }',
    '    }',
    '}'
];

const codeTarget = document.querySelector('#code-body code');

function renderCode(animated) {
    codeTarget.innerHTML = codeLines
        .map((line, i) => {
            const delay = animated ? ` style="animation-delay: ${0.4 + i * 0.14}s"` : ' style="animation-delay: 0s"';
            return `<span class="code-line"${delay}>${line || ' '}</span>`;
        })
        .join('');
}

renderCode(!prefersReducedMotion);

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- Animated counters ----------
function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (prefersReducedMotion) {
        el.textContent = target;
        return;
    }
    const duration = 1500;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

// ---------- Skill bars ----------
const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            bar.querySelector('.skill-bar-fill').style.width = bar.dataset.level + '%';
            barObserver.unobserve(bar);
        }
    });
}, { threshold: 0.4 });

document.querySelectorAll('.skill-bar').forEach(el => barObserver.observe(el));

// ---------- Contact form ----------
document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault();
    let isValid = true;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
    [nameInput, emailInput, messageInput].forEach(el => el.classList.remove('invalid'));

    if (!nameInput.value.trim()) {
        document.getElementById('name-error').style.display = 'block';
        nameInput.classList.add('invalid');
        isValid = false;
    }

    if (!emailRegex.test(emailInput.value.trim())) {
        document.getElementById('email-error').style.display = 'block';
        emailInput.classList.add('invalid');
        isValid = false;
    }

    if (!messageInput.value.trim()) {
        document.getElementById('message-error').style.display = 'block';
        messageInput.classList.add('invalid');
        isValid = false;
    }

    if (isValid) {
        const recipient = 'baghddassaryan@gmail.com';
        const subject = `Portfolio Contact from ${nameInput.value.trim()}`;
        const body = `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`;
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        this.reset();
    }
});

// ---------- Particle network background ----------
const canvas = document.getElementById('particles-canvas');

if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        initParticles();
    }

    function initParticles() {
        const count = Math.min(90, Math.floor((canvas.width * canvas.height) / 16000));
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 1.6 + 0.6
        }));
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(139, 92, 246, 0.45)';
            ctx.fill();
        }

        const maxDist = 130;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);
                if (dist < maxDist) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(139, 92, 246, ${0.16 * (1 - dist / maxDist)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        animationId = requestAnimationFrame(drawParticles);
    }

    // Pause the animation while the hero is off-screen
    const heroObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                cancelAnimationFrame(animationId);
                drawParticles();
            } else {
                cancelAnimationFrame(animationId);
            }
        });
    });
    heroObserver.observe(document.getElementById('hero'));

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeCanvas, 150);
    });

    resizeCanvas();
    drawParticles();
}
