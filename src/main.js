import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/motion.css';

import { PROFILE } from './data/profile.js';
import { FEATURED_APP } from './data/app.js';
import { EXPERIENCE, SKILL_COLUMNS } from './data/experience.js';
import { LOGOS } from './data/logos.js';
import { ART_ARCHIVE } from './data/art.js';

import { mountNavbar } from './components/Navbar.js';
import { createAppFeature } from './components/AppFeature.js';
import { createTimeline } from './components/Timeline.js';
import { createLogoGrid } from './components/LogoGrid.js';
import { createArtGallery } from './components/ArtGallery.js';
import { mountLightbox } from './components/Lightbox.js';

import { observeReveal } from './utils/observer.js';
import { copyToClipboard, showToast } from './utils/clipboard.js';

function createHero(profile, initialMode, onModeChange) {
  const section = document.createElement('section');
  section.className = 'section section--hero';
  section.setAttribute('aria-labelledby', 'hero-title');

  const container = document.createElement('div');
  container.className = 'container';

  const strip = document.createElement('div');
  strip.className = 'hero__strip';
  const sheetSpan = document.createElement('span');
  const dot = document.createElement('span');
  dot.className = 'hero__status-dot';
  dot.setAttribute('aria-hidden', 'true');
  sheetSpan.append(dot, document.createTextNode(profile.sheetCode));
  const locSpan = document.createElement('span');
  locSpan.textContent = `${profile.credential} · ${profile.location}`;
  strip.append(sheetSpan, locSpan);

  const title = document.createElement('h1');
  title.id = 'hero-title';
  title.className = 'hero__title';
  title.textContent = profile.name;

  const subtitle = document.createElement('p');
  subtitle.className = 'hero__subtitle';
  subtitle.textContent = profile.headline;

  const bio = document.createElement('p');
  bio.className = 'hero__bio';
  bio.textContent = profile.bio;

  const modePanel = document.createElement('div');
  modePanel.className = 'mode-panel';

  const modeLabel = document.createElement('span');
  modeLabel.className = 'mode-panel__label';
  modeLabel.textContent = 'Select Viewing Cut';

  const modeSwitch = document.createElement('div');
  modeSwitch.className = 'mode-switch';
  modeSwitch.setAttribute('role', 'group');
  modeSwitch.setAttribute('aria-label', 'Portfolio display mode');

  const modeHint = document.createElement('p');
  modeHint.className = 'mode-panel__hint';

  const buttons = {};
  for (const modeKey of ['recruiter', 'archive']) {
    const cfg = profile.modes[modeKey];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mode-switch__btn';
    btn.dataset.mode = cfg.id;

    const pip = document.createElement('span');
    pip.className = 'mode-switch__pip';
    pip.setAttribute('aria-hidden', 'true');
    btn.append(pip, document.createTextNode(cfg.label));

    btn.addEventListener('click', () => {
      onModeChange(cfg.id);
    });

    buttons[cfg.id] = btn;
    modeSwitch.appendChild(btn);
  }

  const syncModeUI = (mode) => {
    for (const [key, btn] of Object.entries(buttons)) {
      btn.setAttribute('aria-pressed', String(key === mode));
    }
    modeHint.textContent = profile.modes[mode].hint;
  };

  syncModeUI(initialMode);
  modePanel.append(modeLabel, modeSwitch, modeHint);
  container.append(strip, title, subtitle, bio, modePanel);
  section.appendChild(container);

  return { element: section, syncModeUI };
}

function mountFooter(container, profile) {
  const wrap = document.createElement('div');
  wrap.className = 'container';

  const grid = document.createElement('div');
  grid.className = 'footer-grid';

  const links = document.createElement('div');
  links.className = 'footer-links';

  const emailBtn = document.createElement('button');
  emailBtn.type = 'button';
  emailBtn.className = 'footer-copy';
  emailBtn.textContent = profile.email;
  emailBtn.setAttribute('aria-label', `Copy email ${profile.email}`);
  emailBtn.addEventListener('click', async () => {
    const ok = await copyToClipboard(profile.email);
    showToast(ok ? `Copied: ${profile.email}` : profile.email);
  });

  const igLink = document.createElement('a');
  igLink.className = 'footer-link';
  igLink.href = profile.socials.instagramUrl;
  igLink.target = '_blank';
  igLink.rel = 'noopener noreferrer';
  igLink.textContent = `Instagram ${profile.socials.instagramLabel}`;

  const liLink = document.createElement('a');
  liLink.className = 'footer-link';
  liLink.href = profile.socials.linkedinUrl;
  liLink.target = '_blank';
  liLink.rel = 'noopener noreferrer';
  liLink.textContent = profile.socials.linkedinLabel;

  links.append(emailBtn, igLink, liLink);

  const backToTop = document.createElement('a');
  backToTop.className = 'footer-link';
  backToTop.href = '#top';
  backToTop.textContent = 'Back to Top ↑';

  grid.append(links, backToTop);

  const colophon = document.createElement('div');
  colophon.className = 'footer-colophon';
  const left = document.createElement('span');
  left.textContent = `${profile.brand} // ${profile.sheetCode}`;
  const right = document.createElement('span');
  right.textContent = 'Monochrome Contact Sheet · Built with Vanilla JS & CSS';
  colophon.append(left, right);

  wrap.append(grid, colophon);
  container.replaceChildren(wrap);
}

function init() {
  const headerEl = document.getElementById('site-header');
  const mainEl = document.getElementById('main');
  const footerEl = document.getElementById('site-footer');
  const lightboxRoot = document.getElementById('lightbox-root');

  let currentMode = window.location.hash === '#art' ? 'archive' : 'recruiter';

  const navbar = mountNavbar(headerEl, PROFILE);
  const lightbox = mountLightbox(lightboxRoot, ART_ARCHIVE);
  const artGallery = createArtGallery(ART_ARCHIVE, (index, triggerEl) => {
    lightbox.open(index, triggerEl);
  });

  let hero = null;
  const applyMode = (nextMode) => {
    currentMode = nextMode === 'archive' ? 'archive' : 'recruiter';
    const showArchive = currentMode === 'archive';
    navbar.setMode(currentMode);
    artGallery.setVisible(showArchive);
    if (hero) {
      hero.syncModeUI(currentMode);
    }
    if (showArchive) {
      observeReveal(artGallery.element);
    }
  };

  hero = createHero(PROFILE, currentMode, applyMode);
  const appFeature = createAppFeature(FEATURED_APP);
  const timeline = createTimeline(EXPERIENCE, SKILL_COLUMNS);
  const logoGrid = createLogoGrid(LOGOS);

  mainEl.replaceChildren(
    hero.element,
    appFeature,
    timeline,
    logoGrid,
    artGallery.element
  );

  mountFooter(footerEl, PROFILE);
  applyMode(currentMode);
  observeReveal(document);
}

init();
