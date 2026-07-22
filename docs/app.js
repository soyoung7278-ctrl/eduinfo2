// ============================================================
// HR AI 교육참가자 니즈분석 홈페이지 - app.js
// ============================================================

// Filter participants by level
function filterCards(level) {
  const cards = document.querySelectorAll('.participant-card');
  const buttons = document.querySelectorAll('.filter-btn');

  // Update button states
  buttons.forEach(btn => btn.classList.remove('active'));
  if (level === 'all') document.getElementById('filterAll').classList.add('active');
  else if (level === '개인활용') document.getElementById('filterPersonal').classList.add('active');
  else if (level === '조직도입') document.getElementById('filterOrg').classList.add('active');

  // Filter cards with animation
  cards.forEach((card, i) => {
    const cardLevel = card.dataset.level;
    if (level === 'all' || cardLevel === level) {
      card.classList.remove('hidden');
      card.style.animationDelay = `${i * 0.05}s`;
      card.style.animation = 'none';
      // Force reflow
      card.offsetHeight;
      card.style.animation = 'fade-up 0.4s ease both';
    } else {
      card.classList.add('hidden');
    }
  });
}

// Scroll animation for elements entering viewport
function initScrollObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.summary-card, .insight-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// Animate bar charts on scroll
function initBarAnimation() {
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.bar');
          bars.forEach(bar => {
            const finalHeight = bar.style.height;
            bar.style.height = '0%';
            setTimeout(() => {
              bar.style.transition = 'height 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
              bar.style.height = finalHeight;
            }, 100);
          });
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  const chartEl = document.querySelector('.chart-bars');
  if (chartEl) barObserver.observe(chartEl);
}

// Sticky filter bar shadow on scroll
function initStickyEffect() {
  const filterBar = document.getElementById('filterBar');
  if (!filterBar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
      filterBar.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.5)';
    } else {
      filterBar.style.boxShadow = 'none';
    }
  });
}

// Card hover glow effect
function initCardGlow() {
  document.querySelectorAll('.participant-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `
        radial-gradient(circle at ${x}% ${y}%, rgba(99, 102, 241, 0.07) 0%, transparent 60%),
        var(--bg-card-hover)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
}

// Initialize all on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initScrollObserver();
  initBarAnimation();
  initStickyEffect();
  initCardGlow();

  console.log('✅ HR AI 니즈분석 대시보드 초기화 완료');
});
