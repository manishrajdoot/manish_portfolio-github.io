(() => {
  const time = document.getElementById('time');
  const day = document.getElementById('day');
  const updateClock = () => {
    const now = new Date();
    if (time) time.textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }).format(now);
    if (day) day.textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: '2-digit', month: 'short' }).format(now);
  };
  updateClock();
  window.setInterval(updateClock, 30_000);

  const typing = document.getElementById('typing-animation');
  const roles = ['Data analyst', 'Python developer', 'Problem solver'];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typing && !reducedMotion) {
    let roleIndex = 0;
    let character = 0;
    let deleting = false;
    let timer;
    const type = () => {
      const role = roles[roleIndex];
      typing.textContent = role.slice(0, character);
      if (!deleting && character < role.length) {
        character += 1;
        timer = window.setTimeout(type, 78);
      } else if (!deleting) {
        deleting = true;
        timer = window.setTimeout(type, 1450);
      } else if (character > 0) {
        character -= 1;
        timer = window.setTimeout(type, 38);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timer = window.setTimeout(type, 260);
      }
    };
    type();
    window.addEventListener('pagehide', () => window.clearTimeout(timer), { once: true });
  } else if (typing) {
    typing.textContent = roles[0];
  }

  const filters = document.querySelectorAll('.project-filter');
  const projects = document.querySelectorAll('.project-grid [data-category]:not([data-category="more"])');
  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selected = filter.getAttribute('data-filter');
      filters.forEach((button) => {
        const active = button === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      projects.forEach((project) => {
        const categories = (project.getAttribute('data-category') || '').split(/\s+/);
        project.classList.toggle('is-filtered-out', selected !== 'all' && !categories.includes(selected || ''));
      });
    });
  });

  const navLinks = [...document.querySelectorAll('.navbar-nav .nav-link')];
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href') || ''))
    .filter((section) => section && 'IntersectionObserver' in window);
  if (observedSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('section-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-22% 0px -62% 0px' });
    observedSections.forEach((section) => navObserver.observe(section));
  }

  const scrollProgress = document.createElement('div');
  scrollProgress.className = 'scroll-progress';
  scrollProgress.setAttribute('role', 'presentation');
  document.body.appendChild(scrollProgress);
  let scrollQueued = false;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      window.requestAnimationFrame(updateProgress);
      scrollQueued = true;
    }
  }, { passive: true });
  updateProgress();

  const items = document.querySelectorAll('.project-refresh, .resume-wrap, .about-mf .box-shadow-full');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add('is-visible'));
  }
})();
