(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roleNode = document.getElementById('typing-animation');
  const roles = ['Data Analyst', 'YouTuber', 'Statistician'];

  if (roleNode && !reducedMotion) {
    let role = 0;
    let count = 0;
    let removing = false;
    let timer = 0;
    const tick = () => {
      const current = roles[role];
      roleNode.textContent = current.slice(0, count);
      if (!removing && count < current.length) {
        count += 1;
        timer = window.setTimeout(tick, 82);
      } else if (!removing) {
        removing = true;
        timer = window.setTimeout(tick, 1450);
      } else if (count > 0) {
        count -= 1;
        timer = window.setTimeout(tick, 38);
      } else {
        removing = false;
        role = (role + 1) % roles.length;
        timer = window.setTimeout(tick, 240);
      }
    };
    tick();
    window.addEventListener('pagehide', () => window.clearTimeout(timer), { once: true });
  } else if (roleNode) {
    roleNode.textContent = roles[0];
  }

  const hero = document.querySelector('#home-section');
  if (hero) {
    const hint = document.createElement('a');
    hint.className = 'hero-scroll-hint';
    hint.href = '#about-section';
    hint.setAttribute('aria-label', 'Scroll down to explore the portfolio');
    hero.appendChild(hint);

    const ticker = document.createElement('div');
    ticker.className = 'v12-ticker';
    ticker.setAttribute('aria-label', 'Skills: SQL, Python, data visualization, statistical analysis, machine learning');
    const ribbon = 'SQL  ✳  PYTHON  ✳  DATA VISUALIZATION  ✳  STATISTICAL ANALYSIS  ✳  MACHINE LEARNING  ✳  POWER BI  ✳  TABLEAU  ✳  ';
    ticker.innerHTML = `<div class="v12-ticker-track" aria-hidden="true"><span>${ribbon.repeat(4)}</span></div>`;
    hero.insertAdjacentElement('afterend', ticker);
  }

  const projectSection = document.querySelector('#project-section');
  const projectEntries = [...document.querySelectorAll('#project-section .blog-entry')];
  const categoryMap = ['analytics', 'analytics', 'bi', 'ml', 'ml'];
  if (projectSection && projectEntries.length) {
    const firstRow = projectEntries[0].closest('.row');
    projectEntries.forEach((entry, index) => {
      const column = entry.closest('.col-md-4');
      if (!column) return;
      column.classList.add('project-card-col');
      column.dataset.category = categoryMap[index] || 'other';
      if (firstRow && column.parentElement !== firstRow) firstRow.appendChild(column);
    });

    projectSection.querySelectorAll('.row.d-flex').forEach((row) => {
      if (row !== firstRow && !row.querySelector('.blog-entry')) row.remove();
    });
    firstRow?.classList.add('project-row');

    const toolbar = document.createElement('div');
    toolbar.className = 'project-toolbar';
    toolbar.innerHTML = '<p class="project-toolbar-label"><strong>05</strong> PROJECTS · PICK A WORLD</p><div class="project-filter-list" role="group" aria-label="Filter projects"><button class="project-filter is-active" type="button" data-filter="all" aria-pressed="true">All work</button><button class="project-filter" type="button" data-filter="analytics" aria-pressed="false">Analytics</button><button class="project-filter" type="button" data-filter="bi" aria-pressed="false">BI dashboards</button><button class="project-filter" type="button" data-filter="ml" aria-pressed="false">Machine learning</button></div>';
    const sectionHeading = projectSection.querySelector('.heading-section')?.closest('.row');
    sectionHeading?.insertAdjacentElement('afterend', toolbar);

    const filterButtons = [...toolbar.querySelectorAll('.project-filter')];
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      projectEntries.forEach((entry) => {
        const column = entry.closest('.project-card-col');
        column?.classList.toggle('is-filtered-out', filter !== 'all' && column.dataset.category !== filter);
      });
    }));
  }

  const progress = document.createElement('div');
  progress.className = 'v12-scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  let queued = false;
  const paintProgress = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(paintProgress);
  }, { passive: true });
  paintProgress();

  const navLinks = [...document.querySelectorAll('#ftco-nav .nav-link')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('section-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-28% 0px -62% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));

    if (!reducedMotion) {
      const revealItems = document.querySelectorAll('#about-section .box-shadow-full, #resume-section .resume-wrap, #project-section .project-card-col, #contact-section .contact-info .box');
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.13 });
      revealItems.forEach((item, index) => {
        item.classList.add('v12-reveal');
        item.style.transitionDelay = `${Math.min(index % 3, 2) * 75}ms`;
        revealObserver.observe(item);
      });
    }
  }

  const nav = document.getElementById('ftco-navbar');
  const updateNav = () => nav?.classList.toggle('v12-scrolled', window.scrollY > 28);
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
})();
