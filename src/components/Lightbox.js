export function mountLightbox(root, items) {
  let currentIndex = 0;
  let lastTrigger = null;
  let isOpen = false;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'lightbox-title');

  const dialog = document.createElement('div');
  dialog.className = 'lightbox__dialog';

  const bar = document.createElement('div');
  bar.className = 'lightbox__bar';
  const counter = document.createElement('span');
  counter.className = 'lightbox__counter';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lightbox__close';
  closeBtn.textContent = '× Close';
  closeBtn.setAttribute('aria-label', 'Close lightbox');
  bar.append(counter, closeBtn);

  const stage = document.createElement('div');
  stage.className = 'lightbox__stage';
  const img = document.createElement('img');
  img.className = 'lightbox__img';
  img.decoding = 'async';
  stage.appendChild(img);

  const footer = document.createElement('div');
  footer.className = 'lightbox__footer';

  const caption = document.createElement('div');
  caption.className = 'lightbox__caption';
  const title = document.createElement('h3');
  title.id = 'lightbox-title';
  title.className = 'lightbox__title';
  const meta = document.createElement('p');
  meta.className = 'lightbox__meta';
  caption.append(title, meta);

  const nav = document.createElement('div');
  nav.className = 'lightbox__nav';
  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'lightbox__nav-btn';
  prevBtn.textContent = '← Prev';
  prevBtn.setAttribute('aria-label', 'Previous artwork');

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'lightbox__nav-btn';
  nextBtn.textContent = 'Next →';
  nextBtn.setAttribute('aria-label', 'Next artwork');

  nav.append(prevBtn, nextBtn);
  footer.append(caption, nav);
  dialog.append(bar, stage, footer);
  overlay.appendChild(dialog);
  root.replaceChildren(overlay);

  const renderSlide = () => {
    const item = items[currentIndex];
    if (!item) return;
    counter.textContent = `${item.code} // 0${currentIndex + 1} OF 0${items.length}`;
    img.src = item.image;
    img.alt = item.alt;
    title.textContent = `${item.code} — ${item.title}`;
    meta.textContent = `${item.medium} · ${item.year}`;
  };

  const step = (delta) => {
    currentIndex = (currentIndex + delta + items.length) % items.length;
    renderSlide();
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('has-lightbox-open');
    document.removeEventListener('keydown', onKeyDown);
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  const onKeyDown = (event) => {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
      return;
    }
    if (event.key === 'Tab') {
      const focusables = [closeBtn, prevBtn, nextBtn];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const open = (index, triggerEl = null) => {
    currentIndex = Math.max(0, Math.min(index, items.length - 1));
    lastTrigger = triggerEl;
    isOpen = true;
    renderSlide();
    overlay.hidden = false;
    document.body.classList.add('has-lightbox-open');
    document.addEventListener('keydown', onKeyDown);
    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      closeBtn.focus();
    });
  };

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      close();
    }
  });

  return { open, close };
}
