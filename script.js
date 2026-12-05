const monthNames = [
  'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
  'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12',
];
const monthGrid = document.querySelector('#month-grid');

function loadAlbum() {
  const filesByMonth = window.ANNIVERSARY_ALBUM || {};
  monthNames.forEach((monthName, index) => {
    const month = index + 1;
    const files = filesByMonth[month] || [];
    const card = document.createElement('article');
    card.className = `month-card month-card-${month}`;

    const viewer = document.createElement('div');
    viewer.className = `month-viewer${files.length ? '' : ' is-empty'}`;

    if (files.length) {
      const image = document.createElement('img');
      image.className = 'month-photo';
      image.src = `assets/y1/${month}/${encodeURIComponent(files[0])}`;
      image.alt = `${monthName}, ảnh 1 trên ${files.length}`;
      image.loading = 'lazy';
      image.decoding = 'async';
      viewer.append(image);

      const counter = document.createElement('span');
      counter.className = 'month-counter';
      counter.textContent = `01 / ${String(files.length).padStart(2, '0')}`;

      const advance = () => {
        const current = Number(viewer.dataset.index || 0);
        const next = (current + 1) % files.length;
        viewer.dataset.index = String(next);
        image.src = `assets/y1/${month}/${encodeURIComponent(files[next])}`;
        image.alt = `${monthName}, ảnh ${next + 1} trên ${files.length}`;
        counter.textContent = `${String(next + 1).padStart(2, '0')} / ${String(files.length).padStart(2, '0')}`;
      };

      if (files.length > 1) {
        const nextButton = document.createElement('button');
        nextButton.className = 'month-next';
        nextButton.type = 'button';
        nextButton.setAttribute('aria-label', `Xem ảnh tiếp theo của ${monthName}`);
        nextButton.textContent = '→';
        nextButton.addEventListener('click', advance);
        viewer.addEventListener('click', (event) => {
          if (event.target !== nextButton) advance();
        });
        viewer.append(nextButton);
      }
      viewer.append(counter);
    } else {
      const empty = document.createElement('div');
      empty.className = 'month-empty-message';
      empty.innerHTML = '<span>♡</span><small>chưa có ảnh</small>';
      viewer.append(empty);
    }

    const title = document.createElement('div');
    title.className = 'month-title';
    title.innerHTML = `<h3>${monthName}</h3><span>${String(month).padStart(2, '0')}</span>`;
    card.append(viewer, title);
    monthGrid.append(card);
  });
}

loadAlbum();

const albumToggle = document.querySelector('#album-toggle');
const albumContent = document.querySelector('#album-content');
albumToggle.addEventListener('click', () => {
  const isExpanded = albumToggle.getAttribute('aria-expanded') === 'true';
  albumToggle.setAttribute('aria-expanded', String(!isExpanded));
  albumContent.hidden = isExpanded;
});

// The page is intentionally static so it can be hosted directly with GitHub Pages.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
});
