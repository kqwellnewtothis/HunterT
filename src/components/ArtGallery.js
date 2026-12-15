export function createArtGallery(artItems, onOpen) {
  const section = document.createElement('section');
  section.id = 'art';
  section.className = 'section';
  section.hidden = true;
  section.setAttribute('aria-labelledby', 'art-heading');

  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('div');
  header.className = 'frame-header';
  const code = document.createElement('h2');
  code.id = 'art-heading';
  code.className = 'frame-code';
  code.textContent = 'FRAME 04 // ART ARCHIVE';
  const meta = document.createElement('span');
  meta.className = 'frame-meta';
  meta.textContent = `PLATES ART 01–ART 0${artItems.length} · CLICK TO INSPECT`;
  header.append(code, meta);

  const grid = document.createElement('div');
  grid.className = 'contact-grid';

  artItems.forEach((item, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'art-card';
    card.setAttribute('data-reveal', '');
    card.setAttribute('aria-label', `Inspect ${item.code}: ${item.title}`);

    const head = document.createElement('span');
    head.className = 'art-card__head';
    const num = document.createElement('span');
    num.className = 'art-card__number';
    num.textContent = item.code;
    const medium = document.createElement('span');
    medium.textContent = item.medium;
    head.append(num, medium);

    const plate = document.createElement('span');
    plate.className = 'art-card__plate';
    const frame = document.createElement('span');
    frame.className = 'contact-plate__frame contact-plate__frame--4-5';
    frame.style.display = 'block';
    const img = document.createElement('img');
    img.className = 'contact-plate__img';
    img.src = item.image;
    img.alt = item.alt;
    img.width = 400;
    img.height = 500;
    img.loading = 'lazy';
    img.decoding = 'async';
    frame.appendChild(img);
    plate.appendChild(frame);

    const foot = document.createElement('span');
    foot.className = 'art-card__foot';
    const title = document.createElement('span');
    title.className = 'art-card__title';
    title.textContent = item.title;
    const zoom = document.createElement('span');
    zoom.className = 'art-card__zoom';
    zoom.textContent = 'Zoom +';
    foot.append(title, zoom);

    card.append(head, plate, foot);
    card.addEventListener('click', () => {
      onOpen(index, card);
    });

    grid.appendChild(card);
  });

  container.append(header, grid);
  section.appendChild(container);

  const setVisible = (visible) => {
    section.hidden = !visible;
  };

  return { element: section, setVisible };
}
