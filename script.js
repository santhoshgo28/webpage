// ===========================================================
// INIT AOS
// ===========================================================
document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) {
    AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });
  }

  initNav();
  initCounters();
  initSkillBars();
  initRatingRing();
  initChart();
  initCursorGlow();
});

// ===========================================================
// CURSOR GLOW (premium ambient spotlight following pointer)
// ===========================================================
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) {
    if (glow) glow.style.display = 'none';
    return;
  }
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function animate() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  }
  animate();
}

// ===========================================================
// NAV BEHAVIOR
// ===========================================================
function initNav() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ===========================================================
// ANIMATED COUNTERS (CountUp.js with fallback)
// ===========================================================
function initCounters() {
  const nums = document.querySelectorAll('.stat-num');
  if (!nums.length) return;

  const animate = (el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    if (window.countUp && window.countUp.CountUp) {
      const counter = new window.countUp.CountUp(el, target, { duration: 2 });
      if (!counter.error) { counter.start(); return; }
    }
    // fallback simple increment
    let current = 0;
    const step = Math.max(target / 60, 0.1);
    const iv = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(iv); }
      el.textContent = Math.round(current);
    }, 20);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  nums.forEach(el => observer.observe(el));
}

// ===========================================================
// SKILL BARS FILL ON SCROLL
// ===========================================================
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.getAttribute('data-pct') + '%';
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

// ===========================================================
// SELF RATING CIRCULAR PROGRESS (10/10)
// ===========================================================
function initRatingRing() {
  const ring = document.querySelector('.ring-fill');
  if (!ring) return;
  const circumference = 2 * Math.PI * 95; // r=95
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = 1; // 10/10
        const offset = circumference * (1 - pct);
        ring.style.strokeDashoffset = offset;
        observer.unobserve(ring);
      }
    });
  }, { threshold: 0.4 });

  observer.observe(ring);
}

// ===========================================================
// WORK DISTRIBUTION CHART (Chart.js)
// ===========================================================
function initChart() {
  const canvas = document.getElementById('workChart');
  if (!canvas || !window.Chart) return;

  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'Published',
        'Under Journal Process',
        'Paper Need Assign',
        'Ongoing Work',
        'Paper Writing Ongoing'
      ],
      datasets: [{
        data: [1, 7, 5, 1, 3],
        backgroundColor: [
          '#00d9ff',
          '#7b2ff7',
          '#ff2e97',
          '#2ee6a6',
          '#ffb038'
        ],
        borderColor: '#0a0e27',
        borderWidth: 3,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      cutout: '68%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#b7bfe3',
            font: { family: 'Poppins', size: 11 },
            padding: 16,
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: '#0f1442',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#eef1ff',
          bodyColor: '#b7bfe3'
        }
      }
    }
  });
}
