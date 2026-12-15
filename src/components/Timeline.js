export function createTimeline(experience, skillColumns) {
  const section = document.createElement('section');
  section.id = 'experience';
  section.className = 'section';
  section.setAttribute('aria-labelledby', 'experience-heading');

  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('div');
  header.className = 'frame-header';
  const code = document.createElement('h2');
  code.id = 'experience-heading';
  code.className = 'frame-code';
  code.textContent = 'FRAME 02 // EXPERIENCE & SKILLS';
  const meta = document.createElement('span');
  meta.className = 'frame-meta';
  meta.textContent = `${experience.length} ROLES · REVERSE CHRONOLOGICAL`;
  header.append(code, meta);

  const list = document.createElement('div');
  list.className = 'timeline';
  list.setAttribute('data-reveal', '');

  experience.forEach((entry, index) => {
    const item = document.createElement('article');
    item.className = 'timeline__item';

    const panelId = `exp-panel-${entry.id}`;
    const triggerId = `exp-trigger-${entry.id}`;
    const isInitiallyOpen = index === 0;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = triggerId;
    trigger.className = 'timeline__trigger';
    trigger.setAttribute('aria-expanded', String(isInitiallyOpen));
    trigger.setAttribute('aria-controls', panelId);

    const summary = document.createElement('span');
    summary.className = 'timeline__summary';

    const period = document.createElement('span');
    period.className = 'timeline__period';
    period.textContent = entry.period;

    const heading = document.createElement('span');
    heading.className = 'timeline__heading';
    heading.textContent = `${entry.company} — `;

    const role = document.createElement('span');
    role.className = 'timeline__role';
    role.textContent = entry.role;
    heading.appendChild(role);

    summary.append(period, heading);

    const icon = document.createElement('span');
    icon.className = 'timeline__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = isInitiallyOpen ? '−' : '+';

    trigger.append(summary, icon);

    const panel = document.createElement('div');
    panel.id = panelId;
    panel.className = 'timeline__panel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', triggerId);
    panel.hidden = !isInitiallyOpen;

    const bullets = document.createElement('ul');
    bullets.className = 'timeline__bullets';
    for (const text of entry.bullets) {
      const li = document.createElement('li');
      li.textContent = text;
      bullets.appendChild(li);
    }
    panel.appendChild(bullets);

    trigger.addEventListener('click', () => {
      const nextExpanded = trigger.getAttribute('aria-expanded') !== 'true';
      trigger.setAttribute('aria-expanded', String(nextExpanded));
      panel.hidden = !nextExpanded;
      icon.textContent = nextExpanded ? '−' : '+';
    });

    item.append(trigger, panel);
    list.appendChild(item);
  });

  const skillsGrid = document.createElement('div');
  skillsGrid.className = 'skills-grid';
  skillsGrid.setAttribute('aria-label', 'Core tools and technical skills');
  skillsGrid.setAttribute('data-reveal', '');

  for (const column of skillColumns) {
    const col = document.createElement('div');
    col.className = 'skills-col';

    const colTitle = document.createElement('h3');
    colTitle.className = 'skills-col__title';
    colTitle.textContent = column.category;

    const ul = document.createElement('ul');
    ul.className = 'skills-col__list';
    for (const skill of column.items) {
      const li = document.createElement('li');
      li.textContent = skill;
      ul.appendChild(li);
    }

    col.append(colTitle, ul);
    skillsGrid.appendChild(col);
  }

  container.append(header, list, skillsGrid);
  section.appendChild(container);
  return section;
}
