// ===== MASQUILISHUAT MUSIC - MAIN JS =====

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    let current = 0;

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = current.toLocaleString() + (target >= 100 ? '+' : '');
        }, 16);
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    observer.observe(counter);
  });
}

// ===== PARTICLES ===== 
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-delay: ${Math.random() * 8}s;
      animation-duration: ${6 + Math.random() * 8}s;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      opacity: ${0.2 + Math.random() * 0.4};
      background: ${Math.random() > 0.5 ? 'var(--accent-light)' : 'var(--teal)'};
    `;
    container.appendChild(p);
  }
}

// ===== STAT BARS ANIMATION =====
function animateStatBars() {
  const bars = document.querySelectorAll('.stat-bar-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = width; }, 100);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(bar => observer.observe(bar));
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const elements = document.querySelectorAll('.card, .stat-item, .ia-left, .ia-right, .cta-card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ===== FORMAT NUMBERS =====
function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return n.toString();
}

// ===== GENRE COLORS =====
const GENRE_COLORS = {
  'Rock': '#ef4444', 'Rock Alternativo': '#f97316',
  'Pop': '#ec4899', 'Hip-Hop': '#8b5cf6',
  'Jazz': '#3b82f6', 'Indie': '#06b6d4',
  'Folk': '#10b981', 'R&B / Soul': '#f59e0b',
  'Reggaetón': '#84cc16', 'Cumbia': '#14b8a6',
  'Multigenero': '#a78bfa', 'Soul': '#f59e0b',
  'Electronic': '#6366f1', 'Clásica': '#8b5cf6'
};

function getGenreColor(genre) {
  return GENRE_COLORS[genre] || 'var(--accent-primary)';
}

// ===== AI RECOMMENDATION ENGINE =====
const AIEngine = {
  recommend(preferences) {
    const { genres = [], mood = '', role = '' } = preferences;

    // Score each artist
    const scored = DEMO_ARTISTS.map(artist => {
      let score = Math.random() * 20; // Base randomness

      // Genre match
      genres.forEach(g => {
        if (artist.genre.toLowerCase().includes(g.toLowerCase()) ||
            artist.tags.some(t => t.toLowerCase().includes(g.toLowerCase()))) {
          score += 35;
        }
      });

      // Mood match
      if (mood === 'Energético' && artist.audio.energia > 75) score += 20;
      if (mood === 'Relajado' && artist.audio.acustico > 50) score += 20;
      if (mood === 'Bailable' && artist.audio.danzabilidad > 75) score += 20;
      if (mood === 'Romántico' && artist.audio.positividad > 70) score += 15;
      if (mood === 'Melancólico' && artist.audio.acustico > 40) score += 15;

      return { ...artist, matchScore: Math.min(99, Math.round(score)) };
    });

    // Sort by score
    return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, 4);
  },

  recommendEvents(preferences) {
    const { genres = [] } = preferences;
    return DEMO_EVENTS.map(event => {
      let score = Math.random() * 20;
      genres.forEach(g => {
        if (event.genre.toLowerCase().includes(g.toLowerCase())) score += 30;
      });
      return { ...event, matchScore: Math.min(99, Math.round(score)) };
    }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
  }
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  createParticles();
  initScrollReveal();
  setTimeout(animateStatBars, 500);
});
