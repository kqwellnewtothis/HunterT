import { copyToClipboard, showToast } from '../utils/clipboard.js';

export function mountNavbar(container, profile) {
  const nav = document.createElement('div');
  nav.className = 'container navbar';

  const brand = document.createElement('a');
  brand.className = 'navbar__brand';
  brand.href = '#top';
  const mark = document.createElement('span');
  mark.className = 'navbar__mark';
  mark.setAttribute('aria-hidden', 'true');
  const brandText = document.createElement('span');
  brandText.textContent = profile.brand;
  brand.append(mark, brandText);

  const actions = document.createElement('div');
  actions.className = 'navbar__actions';
  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'copy-btn';
  copyBtn.textContent = 'Copy Email';
  copyBtn.setAttribute('aria-label', `Copy email address ${profile.email}`);
  copyBtn.addEventListener('click', async () => {
    const ok = await copyToClipboard(profile.email);
    showToast(ok ? `Copied: ${profile.email}` : profile.email);
  });
  actions.appendChild(copyBtn);

  const navList = document.createElement('nav');
  navList.className = 'navbar__nav';
  navList.setAttribute('aria-label', 'Primary sections');

  const linkRefs = profile.navLinks.map((item) => {
    const a = document.createElement('a');
    a.className = 'navbar__link';
    a.href = item.href;
    a.textContent = item.label;
    navList.appendChild(a);
    return { item, el: a };
  });

  nav.append(brand, navList, actions);
  container.replaceChildren(nav);

  const setMode = (mode) => {
    for (const { item, el } of linkRefs) {
      el.hidden = Boolean(item.archiveOnly && mode !== 'archive');
    }
  };

  setMode('recruiter');
  return { setMode };
}
