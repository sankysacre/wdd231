import { discoverItems } from '../data/discover.mjs';

const VISIT_KEY = 'chamberDiscoverLastVisit';
const MS_PER_DAY = 1000 * 60 * 60 * 24;

function initNav() {
  const toggle = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

function showVisitMessage() {
  const target = document.querySelector('#visit-message');
  if (!target) return;

  const now = Date.now();
  const lastVisitRaw = localStorage.getItem(VISIT_KEY);

  if (!lastVisitRaw) {
    target.textContent = 'Welcome! Let us know if you have any questions.';
  } else {
    const elapsedMs = now - Number(lastVisitRaw);
    if (elapsedMs < MS_PER_DAY) {
      target.textContent = 'Back so soon! Awesome!';
    } else {
      const days = Math.floor(elapsedMs / MS_PER_DAY);
      const unit = days === 1 ? 'day' : 'days';
      target.textContent = `You last visited ${days} ${unit} ago.`;
    }
  }

  localStorage.setItem(VISIT_KEY, String(now));
}

function buildCard(item, index) {
  const article = document.createElement('article');
  article.className = 'discover-card';
  article.dataset.area = `card${index + 1}`;

  const heading = document.createElement('h2');
  heading.textContent = item.title;

  const figure = document.createElement('figure');
  figure.className = 'card-figure';

  const img = document.createElement('img');
  img.src = item.image;
  img.alt = item.alt;
  img.width = 300;
  img.height = 200;
  if (index > 0) {
    img.loading = 'lazy';
  }
  figure.appendChild(img);

  const address = document.createElement('address');
  address.className = 'card-address';
  address.textContent = item.address;

  const description = document.createElement('p');
  description.className = 'card-description';
  description.textContent = item.description;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'learn-more-btn';
  button.textContent = 'Learn More';
  button.addEventListener('click', () => {
    alert(`${item.title}\n${item.address}\n\n${item.description}`);
  });

  article.append(heading, figure, address, description, button);
  return article;
}

function renderCards() {
  const grid = document.querySelector('#discover-cards');
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  discoverItems.forEach((item, index) => {
    fragment.appendChild(buildCard(item, index));
  });
  grid.appendChild(fragment);
}

initNav();
showVisitMessage();
renderCards();