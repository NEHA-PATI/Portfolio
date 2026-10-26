const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const themeButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('neha-theme');
if (savedTheme === 'dark' || savedTheme === 'light') document.body.dataset.theme = savedTheme;

function syncThemeControl() {
  const isDark = document.body.dataset.theme === 'dark';
  themeButton?.setAttribute('aria-pressed', String(isDark));
  themeButton?.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  if (themeButton) {
    themeButton.querySelector('.theme-icon').innerHTML = isDark ? '&#9788;' : '&#9790;';
    themeButton.querySelector('.theme-label').textContent = isDark ? 'Dark' : 'Light';
  }
}
syncThemeControl();
themeButton?.addEventListener('click', () => {
  const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  document.body.dataset.theme = nextTheme;
  localStorage.setItem('neha-theme', nextTheme);
  syncThemeControl();
});

const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow && !reducedMotion) {
  window.addEventListener('pointermove', (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = '1';
  }, { passive: true });
  document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

document.querySelectorAll('.project-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const details = button.nextElementSibling;
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    details.hidden = isOpen;
    button.innerHTML = isOpen ? 'Read the build <span>&nearr;</span>' : 'Close the build <span>&nwarr;</span>';
  });
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}));

if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -2.2}deg) rotateY(${x * 2.2}deg) translateY(-7px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

// Make the resume's ten skill families filterable without hiding the full content.
const skillGroups = [...document.querySelectorAll('.skill-group')];
const skillCategories = ['foundation', 'ai', 'ml', 'backend', 'data', 'geo', 'frontend', 'cloud', 'assistants', 'collaboration'];
skillGroups.forEach((group, index) => { group.dataset.skillCategory = skillCategories[index]; });
const skillGrid = document.querySelector('.skill-grid');
if (skillGrid) {
  const filter = document.createElement('div');
  filter.className = 'skill-filter reveal anim-slide-left';
  filter.setAttribute('aria-label', 'Filter skill families');
  filter.innerHTML = '<button type="button" class="is-active" data-skill-filter="all">All skills</button><button type="button" data-skill-filter="ai">AI / ML</button><button type="button" data-skill-filter="backend">Backend</button><button type="button" data-skill-filter="data">Data / geo</button><button type="button" data-skill-filter="cloud">Cloud / tools</button>';
  skillGrid.parentNode.insertBefore(filter, skillGrid);
  filter.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => {
    const value = button.dataset.skillFilter;
    filter.querySelectorAll('button').forEach((item) => item.classList.toggle('is-active', item === button));
    skillGroups.forEach((group) => {
      const show = value === 'all' || group.dataset.skillCategory === value || (value === 'ai' && ['ai', 'ml', 'assistants'].includes(group.dataset.skillCategory)) || (value === 'data' && ['data', 'geo', 'foundation'].includes(group.dataset.skillCategory)) || (value === 'cloud' && ['cloud', 'frontend', 'collaboration'].includes(group.dataset.skillCategory));
      group.classList.toggle('is-hidden', !show);
    });
  }));
  observer.observe(filter);
}

// Keep the new visual modules in the section flow they belong to after progressive enhancement.
const experienceLab = document.querySelector('.experience-lab');
const experienceSection = document.querySelector('#experience');
const timeline = experienceSection?.querySelector('.timeline');
if (experienceLab && experienceSection && timeline) {
  experienceLab.classList.remove('section-shell', 'section-space');
  experienceSection.insertBefore(experienceLab, timeline);
}
const credentialsShowcase = document.querySelector('.credentials-showcase');
const certificatesSection = document.querySelector('.certs');
if (credentialsShowcase && certificatesSection) {
  credentialsShowcase.classList.remove('section-shell', 'section-space');
  credentialsShowcase.classList.add('credentials-inline');
  certificatesSection.appendChild(credentialsShowcase);
}

// Six-stage experience carousel inspired by the supplied interactive reference.
const stageData = [
  { kicker: 'JAN 2026 - ONGOING', title: 'Farm boundary', sub: 'to field insight.', body: 'MaatiTrace turns satellite and geospatial data into crop monitoring, farm registration, and farmer decision support.', output: 'Precision-agriculture platform', tech: ['FASTAPI', 'POSTGIS', 'H3', 'REACT', 'LEAFLET'], visual: 'art-field' },
  { kicker: 'AUG - OCT 2025', title: 'Document', sub: 'to useful answer.', body: 'Suniba AI moves government policy PDFs through ingestion, embeddings, retrieval, and multilingual WhatsApp responses.', output: 'RAG-based WhatsApp chatbot', tech: ['DJANGO', 'LANGCHAIN', 'CELERY', 'CHROMADB'], visual: 'art-retrieval' },
  { kicker: 'JUN - JUL 2025', title: 'Blocks', sub: 'plus a learned eye.', body: 'At STPI Bhubaneswar, blockchain architecture and CNN-based image recognition came together in one build.', output: 'Blockchain solution + CNN model', tech: ['REACT', 'NODE', 'SOLIDITY', 'CNN'], visual: 'art-chain' },
  { kicker: 'NOV 2024 - FEB 2025', title: 'Learning', sub: 'that compounds.', body: 'Citizen Data Science training through Infosys Springboard and Pragati: Path to Future.', output: 'Structured data science training', tech: ['DATA SCIENCE', 'PYTHON', 'ANALYSIS'], visual: 'art-learn' },
  { kicker: 'OCT 2024 - FEB 2025', title: 'Questions', sub: 'into analysis.', body: 'Data Analyst experience at Accenture North America, building a practical foundation for working with data.', output: 'Data analysis practice', tech: ['DATA', 'INSIGHT', 'DELIVERY'], visual: 'art-analyst' },
  { kicker: 'SEP - OCT 2024', title: 'Data structures', sub: 'with clean edges.', body: 'At Walmart USA, worked through a Python heap, UML class diagram, and ERD for a data processor and database connections.', output: 'Heap + UML + ERD', tech: ['PYTHON', 'UML', 'ERD'], visual: 'art-heap' },
];
const stageCarousel = document.querySelector('.experience-carousel');
if (stageCarousel) {
  const tabs = [...stageCarousel.querySelectorAll('.stage-tab')];
  const panel = stageCarousel.querySelector('.stage-panel');
  const art = stageCarousel.querySelector('.stage-art');
  const kicker = stageCarousel.querySelector('.stage-kicker');
  const title = stageCarousel.querySelector('.stage-copy h3');
  const body = stageCarousel.querySelector('.stage-copy > p');
  const output = stageCarousel.querySelector('.stage-result strong');
  const tech = stageCarousel.querySelector('.stage-tech');
  const count = stageCarousel.querySelector('.stage-count');
  let currentStage = 0;
  let stageTimer;
  const renderStage = (index) => {
    currentStage = (index + stageData.length) % stageData.length;
    const item = stageData[currentStage];
    panel.classList.add('is-changing');
    window.setTimeout(() => {
      kicker.innerHTML = `${item.kicker} <b>&middot;</b> BUILD ${String(currentStage + 1).padStart(2, '0')}`;
      title.innerHTML = `${item.title} <em>${item.sub}</em>`;
      body.textContent = item.body;
      output.textContent = item.output;
      tech.innerHTML = item.tech.map((tag) => `<span>${tag}</span>`).join('');
      art.className = `stage-art ${item.visual}`;
      count.textContent = `${String(currentStage + 1).padStart(2, '0')} / 06`;
      tabs.forEach((tab, tabIndex) => { tab.classList.toggle('is-active', tabIndex === currentStage); tab.setAttribute('aria-selected', String(tabIndex === currentStage)); });
      panel.classList.remove('is-changing');
    }, reducedMotion ? 0 : 240);
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => renderStage(Number(tab.dataset.stage))));
  stageCarousel.querySelector('.stage-prev')?.addEventListener('click', () => renderStage(currentStage - 1));
  stageCarousel.querySelector('.stage-next')?.addEventListener('click', () => renderStage(currentStage + 1));
  const startStageTimer = () => { if (!reducedMotion) stageTimer = window.setInterval(() => renderStage(currentStage + 1), 7500); };
  const stopStageTimer = () => window.clearInterval(stageTimer);
  stageCarousel.addEventListener('mouseenter', stopStageTimer);
  stageCarousel.addEventListener('mouseleave', startStageTimer);
  startStageTimer();
}

// Full-image badge/certificate carousel. Drive is the source link; local assets keep the image visible if a Drive file is private.
const credentialData = [
  { title: 'AWS AI & ML Scholars', kicker: 'BADGE / PROJECT COMPLETION', description: 'AWS AI & ML Scholars project-completion badge from the supplied credential sources.', drive: 'https://drive.google.com/file/d/1KZoo4ZNdWCYTYz29T-fFP4kGrXDXcSwy/view?usp=drive_link', image: 'https://drive.google.com/thumbnail?id=1KZoo4ZNdWCYTYz29T-fFP4kGrXDXcSwy&sz=w1600', fallback: 'assets/credentials/aws-ai-ml-scholars.webp', alt: 'AWS AI and ML Scholars project completion badge' },
  { title: 'Python Essentials 1', kicker: 'BADGE / CISCO', description: 'Python Essentials 1 badge image from the supplied credential collection.', drive: 'https://drive.google.com/file/d/1pBoQtKG3i0c63hcLwAXQc9GY7oWtwITd/view', image: 'https://drive.google.com/thumbnail?id=1pBoQtKG3i0c63hcLwAXQc9GY7oWtwITd&sz=w1600', fallback: 'assets/credentials/python-essentials-1.png', alt: 'Cisco Python Essentials 1 badge' },
  { title: 'Explore Generative AI', kicker: 'BADGE / GOOGLE CLOUD', description: 'Google Cloud badge image from the supplied local credential assets.', drive: 'https://drive.google.com/file/d/1olqAIpma3DYfGJOECo92S4TTSDFgYqVS/view', image: 'https://drive.google.com/thumbnail?id=1olqAIpma3DYfGJOECo92S4TTSDFgYqVS&sz=w1600', fallback: 'assets/credentials/google-genai.png', alt: 'Google Cloud Explore Generative AI badge' },
  { title: 'Internship Certificate', kicker: 'CERTIFICATE / DEBADARSAN CONSULTING', description: 'Certificate image from the supplied local credential assets, with the linked Drive source available for the original document.', drive: 'https://drive.google.com/file/d/1L1EsmXl2v23vJmPKotprGsiHSCrA9XFh/view?usp=drive_link', image: 'https://drive.google.com/thumbnail?id=1L1EsmXl2v23vJmPKotprGsiHSCrA9XFh&sz=w1600', fallback: 'assets/credentials/internship-certificate.jpeg', alt: 'Debadarsan Consulting internship certificate for Neha Pati' },
];
const credentialCarousel = document.querySelector('.credential-carousel');
if (credentialCarousel) {
  const image = credentialCarousel.querySelector('.credential-image');
  const media = credentialCarousel.querySelector('.credential-media');
  const current = credentialCarousel.querySelector('.credential-current');
  const kicker = credentialCarousel.querySelector('.credential-kicker');
  const title = credentialCarousel.querySelector('.credential-copy h3');
  const description = credentialCarousel.querySelector('.credential-description');
  const source = credentialCarousel.querySelector('.credential-source');
  const dots = [...credentialCarousel.querySelectorAll('.credential-dot')];
  let credentialIndex = 0;
  const renderCredential = (index) => {
    credentialIndex = (index + credentialData.length) % credentialData.length;
    const item = credentialData[credentialIndex];
    media.classList.add('is-changing');
    window.setTimeout(() => {
      image.onerror = () => { image.onerror = null; image.src = item.fallback; };
      image.src = item.image;
      image.alt = item.alt;
      current.textContent = String(credentialIndex + 1).padStart(2, '0');
      kicker.textContent = item.kicker;
      title.textContent = item.title;
      description.textContent = item.description;
      source.href = item.drive;
      dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === credentialIndex));
      media.classList.remove('is-changing');
    }, reducedMotion ? 0 : 250);
  };
  credentialCarousel.querySelector('.credential-prev')?.addEventListener('click', () => renderCredential(credentialIndex - 1));
  credentialCarousel.querySelector('.credential-next')?.addEventListener('click', () => renderCredential(credentialIndex + 1));
  dots.forEach((dot) => dot.addEventListener('click', () => renderCredential(Number(dot.dataset.credential))));
  let credentialTimer;
  renderCredential(0);
  if (!reducedMotion) credentialTimer = window.setInterval(() => renderCredential(credentialIndex + 1), 8500);
  credentialCarousel.addEventListener('mouseenter', () => window.clearInterval(credentialTimer));
}
