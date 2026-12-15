export function createAppFeature(app) {
  const section = document.createElement('section');
  section.id = 'build';
  section.className = 'section';
  section.setAttribute('aria-labelledby', 'build-heading');

  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('div');
  header.className = 'frame-header';
  const code = document.createElement('span');
  code.id = 'build-heading';
  code.className = 'frame-code';
  code.textContent = app.frame;
  const metaLabel = document.createElement('span');
  metaLabel.className = 'frame-meta';
  metaLabel.textContent = app.frameMeta;
  header.append(code, metaLabel);

  const card = document.createElement('article');
  card.className = 'app-feature';
  card.setAttribute('data-reveal', '');

  const plate = document.createElement('figure');
  plate.className = 'contact-plate';
  const frame = document.createElement('div');
  frame.className = 'contact-plate__frame contact-plate__frame--16-10';
  const img = document.createElement('img');
  img.className = 'contact-plate__img';
  img.src = app.previewImage;
  img.alt = app.previewAlt;
  img.width = 800;
  img.height = 500;
  img.loading = 'lazy';
  img.decoding = 'async';
  frame.appendChild(img);

  const ticks = document.createElement('figcaption');
  ticks.className = 'contact-plate__ticks';
  const tickLeft = document.createElement('span');
  tickLeft.textContent = app.plateCode;
  const tickRight = document.createElement('span');
  tickRight.textContent = 'PREVIEW PLATE';
  ticks.append(tickLeft, tickRight);
  plate.append(frame, ticks);

  const body = document.createElement('div');
  body.className = 'app-feature__body';

  const topGroup = document.createElement('div');
  const status = document.createElement('p');
  status.className = 'app-feature__status';
  status.textContent = app.status;

  const title = document.createElement('h2');
  title.className = 'app-feature__title';
  title.textContent = app.name;

  const pitch = document.createElement('p');
  pitch.className = 'app-feature__pitch';
  pitch.textContent = app.pitch;

  const notes = document.createElement('p');
  notes.className = 'app-feature__notes';
  notes.textContent = app.notes;

  topGroup.append(status, title, pitch, notes);

  const bottomGroup = document.createElement('div');
  const tags = document.createElement('ul');
  tags.className = 'app-feature__meta';
  for (const tag of app.meta) {
    const li = document.createElement('li');
    li.textContent = tag;
    tags.appendChild(li);
  }

  const actions = document.createElement('div');
  actions.className = 'app-feature__actions';
  const cta = document.createElement('a');
  cta.className = 'btn-primary';
  cta.href = app.liveUrl;
  cta.target = '_blank';
  cta.rel = 'noopener noreferrer';
  cta.textContent = app.ctaLabel;
  actions.appendChild(cta);

  bottomGroup.append(tags, actions);
  body.append(topGroup, bottomGroup);
  card.append(plate, body);
  container.append(header, card);
  section.appendChild(container);

  return section;
}
