(() => {
  const config = window.SITE_CONFIG || {};
  const name = config.organizationName || 'Your Organization';
  document.querySelectorAll('[data-org-name]').forEach(el => el.textContent = name);
  document.title = `${name} — Android App Development`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = config.heroDescription || 'Independent digital products, thoughtfully built.';
  const hero = document.querySelector('[data-hero-description]');
  if (hero) hero.textContent = config.heroDescription || '';
  const about = document.querySelector('[data-about]');
  if (about) about.textContent = config.about || '';
  const email = document.querySelector('#contact-email');
  const mail = config.contactEmail || 'hello@example.com';
  if (email) { email.href = `mailto:${mail}`; email.firstChild.textContent = mail + ' '; }
  const office = document.querySelector('[data-office-address]');
  if (office) office.textContent = config.officeAddress || '';
  for (const [selector, url] of [['[data-github]', config.githubUrl], ['[data-play]', config.googlePlayUrl]]) {
    document.querySelectorAll(selector).forEach(a => {
      if (typeof url === 'string' && /^https:\/\//i.test(url)) a.href = url;
      else a.remove();
    });
  }
  document.querySelector('#year').textContent = new Date().getFullYear();

  const grid = document.querySelector('#project-grid');
  if (grid) {
    const projects = Array.isArray(config.projects) ? config.projects : [];
    projects.forEach((project, index) => {
      const article = document.createElement('article');
      article.className = 'project-card';
      const visual = document.createElement('div');
      visual.className = `project-visual ${project.theme === 'sand' ? 'theme-sand' : 'theme-mint'}`;
      const symbol = document.createElement('span');
      symbol.className = 'project-symbol';
      symbol.textContent = project.symbol || '✳';
      const number = document.createElement('span');
      number.className = 'project-number';
      number.textContent = `PROJECT ${String(index + 1).padStart(2, '0')}`;
      visual.append(symbol, number);
      const content = document.createElement('div');
      content.className = 'project-info';
      const category = document.createElement('p');
      category.className = 'project-category';
      category.textContent = project.category || 'App';
      const title = document.createElement('h3');
      title.textContent = project.name || 'Untitled';
      const desc = document.createElement('p');
      desc.className = 'project-description';
      desc.textContent = project.description || '';
      content.append(category, title, desc);
      if (typeof project.url === 'string' && /^https:\/\//i.test(project.url)) {
        const a = document.createElement('a');
        a.className = 'project-link';
        a.textContent = 'View project ↗';
        a.href = project.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        content.append(a);
      } else {
        const status = document.createElement('span');
        status.className = 'project-placeholder';
        status.textContent = project.status || 'Link coming soon';
        content.append(status);
      }
      article.append(visual, content);
      grid.append(article);
    });
    if (!projects.length) {
      grid.classList.add('empty-projects');
      grid.textContent = 'We are exploring Android app development. Our published apps will be featured here when available.';
    }
  }

  const button = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  const close = () => { menu.classList.remove('is-open'); button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Open navigation'); };
  button.addEventListener('click', () => {
    const opened = menu.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(opened));
    button.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
