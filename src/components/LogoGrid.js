export function createLogoGrid(logos) {
  const section = document.createElement('section');
  section.id = 'logos';
  section.className = 'section';
  section.setAttribute('aria-labelledby', 'logos-heading');

  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('div');
  header.className = 'frame-header';
  const code = document.createElement('h2');
  code.id = 'logos-heading';
  code.className = 'frame-code';
  code.textContent = 'FRAME 03 // LOGO & PATCH DESIGN';
  const meta = document.createElement('span');
  meta.className = 'frame-meta';
  meta.textContent = 'RSAF SQUADRON MERCH · MOCK-UP ↔ FINAL';
  header.append(code, meta);

  const grid = document.createElement('div');
  grid.className = 'contact-grid';

  for (const item of logos) {
    let activeVariant = 'final';

    const card = document.createElement('article');
    card.className = 'logo-card';
    card.setAttribute('data-reveal', '');

    const head = document.createElement('div');
    head.className = 'logo-card__head';
    const cardCode = document.createElement('span');
    cardCode.className = 'logo-card__code';
    cardCode.textContent = item.code;
    const medium = document.createElement('span');
    medium.textContent = item.medium;
    head.append(cardCode, medium);

    const title = document.createElement('h3');
    title.className = 'logo-card__title';
    title.textContent = item.title;

    const plate = document.createElement('figure');
    plate.className = 'contact-plate';
    const frame = document.createElement('div');
    frame.className = 'contact-plate__frame contact-plate__frame--square';
    const img = document.createElement('img');
    img.className = 'contact-plate__img';
    img.width = 400;
    img.height = 400;
    img.loading = 'lazy';
    img.decoding = 'async';
    frame.appendChild(img);

    const ticks = document.createElement('figcaption');
    ticks.className = 'contact-plate__ticks';
    const stateLabel = document.createElement('span');
    const specLabel = document.createElement('span');
    specLabel.textContent = '1:1 SPEC';
    ticks.append(stateLabel, specLabel);
    plate.append(frame, ticks);

    const toggleGroup = document.createElement('div');
    toggleGroup.className = 'logo-card__toggle';
    toggleGroup.setAttribute('role', 'group');
    toggleGroup.setAttribute('aria-label', `${item.title} stage selector`);

    const mockupBtn = document.createElement('button');
    mockupBtn.type = 'button';
    mockupBtn.className = 'logo-card__toggle-btn';
    mockupBtn.dataset.variant = 'mockup';
    mockupBtn.textContent = item.mockupLabel;

    const finalBtn = document.createElement('button');
    finalBtn.type = 'button';
    finalBtn.className = 'logo-card__toggle-btn';
    finalBtn.dataset.variant = 'final';
    finalBtn.textContent = item.finalLabel;

    toggleGroup.append(mockupBtn, finalBtn);

    const note = document.createElement('p');
    note.className = 'logo-card__note';

    const syncCard = () => {
      const isFinal = activeVariant === 'final';
      img.src = isFinal ? item.finalImage : item.mockupImage;
      img.alt = `${item.title} — ${isFinal ? 'Final production' : 'Initial vector mock-up'} view`;
      stateLabel.textContent = isFinal ? 'FINAL PRODUCTION' : 'INITIAL MOCK-UP';
      note.textContent = isFinal ? item.finalNote : item.mockupNote;
      mockupBtn.setAttribute('aria-pressed', String(!isFinal));
      finalBtn.setAttribute('aria-pressed', String(isFinal));
    };

    mockupBtn.addEventListener('click', () => {
      if (activeVariant === 'mockup') return;
      activeVariant = 'mockup';
      syncCard();
    });

    finalBtn.addEventListener('click', () => {
      if (activeVariant === 'final') return;
      activeVariant = 'final';
      syncCard();
    });

    syncCard();

    card.append(head, title, plate, toggleGroup, note);
    grid.appendChild(card);
  }

  container.append(header, grid);
  section.appendChild(container);
  return section;
}
