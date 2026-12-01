'use strict';

const moodImages = [
  { id: 'burgundy-room', title: 'The burgundy room', category: 'atmosphere', alt: 'Burgundy paneled walls, a velvet chair, and a brass wall sconce', description: 'A room wrapped in a single deep color, with warmth coming through the light and brass.' },
  { id: 'wine-pour', title: 'Wine in motion', category: 'atmosphere', alt: 'Deep red wine pouring from a dark bottle into a glass', description: 'Rich burgundy, concentrated light, and a clear focal point.' },
  { id: 'wine-grapes', title: 'Wine grapes', category: 'atmosphere', alt: 'A cluster of dark wine grapes resting on pale limestone', description: 'Deep garnet fruit and pale stone bring the wine palette into a natural still life.' },
  { id: 'ribbon-and-wax', title: 'Ribbon and wax', category: 'materials', alt: 'Burgundy ribbon, ivory stationery, and an embossed wax seal', description: 'Warm paper and wine-colored details give these materials a tactile quality.' },
  { id: 'burgundy-velvet', title: 'Burgundy velvet', category: 'materials', alt: 'Folded deep burgundy velvet with a trace of dark walnut', description: 'Grazing light shows how a single color shifts through the pile and folds of velvet.' },
  { id: 'champagne-silk', title: 'Champagne silk', category: 'materials', alt: 'Champagne-colored silk folded over warm limestone', description: 'The soft sheen of silk plays against matte stone in the light end of the palette.' },
  { id: 'founder-desk', title: 'The founder’s desk', category: 'atmosphere', alt: 'An open ivory notebook and a fountain pen on a walnut desk', description: 'A quiet workspace with the tools to think, write, and build.' },
  { id: 'cellar-reserve', title: 'The cellar reserve', category: 'atmosphere', alt: 'Aged dark wine bottles resting horizontally in a worn oak rack', description: 'A reference for patina and patience, with the surfaces of oak and glass shaped by time.' },
  { id: 'typewriter', title: 'The typewriter', category: 'materials', alt: 'Vintage burgundy typewriter with ivory keys', description: 'A tactile reference for burgundy, ivory, and darkened metal.' },
  { id: 'vinyl', title: 'Red vinyl', category: 'materials', alt: 'A gold-toned record player arm over a deep red record', description: 'Circular movement and a restrained contrast between red, black, and gold.' },
  { id: 'embossed-stationery', title: 'Embossed charcoal stationery', category: 'materials', alt: 'Matte charcoal card with a raised circular motif beside an ivory envelope', description: 'Side light reveals the raised detail and cotton-paper grain, with a fine antique-gold edge.' },
  { id: 'late-harvest-vines', title: 'Late-harvest vines', category: 'atmosphere', alt: 'A late-season grapevine with red leaves and dark grapes overlooking vineyard rows', description: 'Late-season color and weathered vines bring the idea of time back to the landscape.' },
  { id: 'wine-on-paper', title: 'Wine on paper', category: 'materials', alt: 'An irregular dried burgundy wine ring on warm ivory paper', description: 'A naturally uneven wine ring gives the brand motif its shape and texture.' },
  { id: 'leather-and-brass', title: 'Oxblood leather and brass', category: 'materials', alt: 'A stitched oxblood leather portfolio with a patinated brass clasp', description: 'Full-grain leather, careful stitching, and worn brass show how materials soften with age.' },
  {
    id: 'black-lacquer-box',
    title: 'Black lacquer box',
    category: 'materials',
    alt: 'An antique black lacquer box with a carved cloud pattern and brass-colored hardware',
    description: 'A real Qing-dynasty tixi lacquer box. The carved black surface and aged metal show how charcoal can carry both depth and detail.',
    source: { label: 'National Palace Museum, Taipei · Open-access photograph', url: 'https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/17714?dep=U&mode=full' }
  },
  { id: 'flowers-and-stone', title: 'Flowers and stone', category: 'atmosphere', alt: 'Burgundy flowers and a wine glass on a dark stone table by a cream sofa', description: 'A balance of dark stone, deep red, and a warm neutral interior.' },
  { id: 'flowers-in-transit', title: 'Flowers in transit', category: 'atmosphere', alt: 'Cream and burgundy flowers resting in a vintage dark red convertible', description: 'Soft daylight and muted color give the image a quieter tone.' },
  { id: 'gilt-on-paper', title: 'Gilt on paper', category: 'typography', alt: 'Gold Luxe Rêve serif lettering embossed on warm textured paper', description: 'An external identity reference for fine serif strokes, embossing, and directional light.' },
  { id: 'balance-wordmark', title: 'Wordmark on burgundy', category: 'typography', alt: 'Gold Balancé Community serif wordmark on textured burgundy paper', description: 'An external identity reference for letterform contrast and generous space.' },
  { id: 'fabric-and-tags', title: 'Fabric and tags', category: 'materials', alt: 'Burgundy jackets, ivory garment tags, gold foil, and a wax seal', description: 'An external reference for pairing deep fabric colors with ivory stock and small gold accents.' },
  { id: 'boxed-stationery', title: 'Boxed stationery', category: 'materials', alt: 'Burgundy and ivory stationery, wrapping, and an embossed seal inside a gift box', description: 'An external reference for how paper, ribbon, print, and an embossed detail work together.' },
  { id: 'burgundy-packaging', title: 'Monogram on paper', category: 'typography', alt: 'A burgundy package with a large gold monogram and patterned tissue', description: 'An external reference for using a large mark on one surface and repeating it at a small scale on another.' },
  { id: 'burgundy-and-brass', title: 'Burgundy and brass', category: 'atmosphere', alt: 'A burgundy Rolls-Royce front grille with gold detailing', description: 'An external reference for how a small amount of metal catches light against burgundy.' },
  { id: 'caramelle-identity', title: 'The two-color identity', category: 'typography', alt: 'Caramelle monograms and packaging in cream, dark red, and gold', description: 'An external identity reference for using a tightly limited palette across several surfaces.' },
  { id: 'gilt-ribbon', title: 'Gilt on ribbon', category: 'materials', alt: 'A roll of deep burgundy grosgrain ribbon with gold Virtuoso lettering', description: 'An external reference for tactile contrast between matte fabric and fine metallic details.' }
];

const chapters = {
  overview: { title: 'Brand Guide' },
  moodboard: { title: 'Mood board', group: 'visual-identity' },
  'visual-identity': { title: 'Visual Identity', group: 'visual-identity' },
  'verbal-identity': { title: 'Verbal Identity', group: 'verbal-identity' },
  ecosystem: { title: 'The ecosystem', group: 'verbal-identity' },
  'usage-guide': { title: 'Usage Guide', group: 'usage-guide' },
  applications: { title: 'Brand in use', group: 'usage-guide' },
  'content-needed': { title: 'Assets & content needed', group: 'usage-guide' }
};

const chapterAliases = { foundations: 'verbal-identity', voice: 'voice-tone' };
const navTemplate = document.querySelector('#guide-navigation-template');
for (const nav of document.querySelectorAll('[data-guide-nav]')) {
  nav.append(navTemplate.content.cloneNode(true));
}

const pages = [...document.querySelectorAll('[data-page]')];
const chapterLinks = [...document.querySelectorAll('[data-guide-nav] a')];
const sectionLinks = [...document.querySelectorAll('.masthead-nav a')];
const navGroups = [...document.querySelectorAll('[data-nav-group]')];
const hero = document.querySelector('#overview-hero');
const masthead = document.querySelector('.masthead');
const mastheadControls = [...masthead.querySelectorAll('.wordmark, .masthead-nav a, .contents-toggle')];
const mastheadSurfaces = [...document.querySelectorAll('[data-masthead-surface]')];
const colorStage = document.querySelector('#color-stage');
const pillars = [...document.querySelectorAll('.pillar-details details')];
const contents = document.querySelector('#contents-dialog');
const contentsToggle = document.querySelector('#contents-toggle');
const compactHeader = matchMedia('(max-width: 52rem)');
const stackedPillars = matchMedia('(max-width: 40rem)');
const overviewPillars = document.querySelector('#ecosystem-cards');
const overviewPillarPanel = document.querySelector('#overview-pillar-panel');
const overviewPillarTitle = document.querySelector('#overview-pillar-title');
const overviewPillarCopy = document.querySelector('#overview-pillar-copy');

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

let mastheadFrame = null;
function updateMastheadSurface() {
  mastheadFrame = null;
  const darkSurfaces = mastheadSurfaces.flatMap((element) => {
    const color = element.dataset.paletteColor ?? element.dataset.mastheadSurface;
    if (color !== 'wine' && color !== 'charcoal') return [];
    return [{ color, bounds: element.getBoundingClientRect() }];
  });

  const controlSurfaces = mastheadControls.map((control) => {
    const { left, top, width, height } = control.getBoundingClientRect();
    if (width === 0 || height === 0) return [control, null];

    const x = left + width / 2;
    const y = top + height / 2;
    const surface = darkSurfaces.find(({ bounds }) =>
      x >= bounds.left && x < bounds.right && y >= bounds.top && y < bounds.bottom
    );
    return [control, surface?.color];
  });
  for (const [control, color] of controlSurfaces) {
    if (color) {
      if (control.dataset.darkSurface !== color) control.dataset.darkSurface = color;
    } else control.removeAttribute('data-dark-surface');
  }
}

function scheduleMastheadUpdate() {
  if (mastheadFrame === null) mastheadFrame = requestAnimationFrame(updateMastheadSurface);
}

window.addEventListener('scroll', scheduleMastheadUpdate, { passive: true });
window.addEventListener('resize', scheduleMastheadUpdate);
const mastheadLayout = new ResizeObserver(scheduleMastheadUpdate);
mastheadLayout.observe(masthead);
mastheadLayout.observe(document.querySelector('#guide-content'));
new MutationObserver(scheduleMastheadUpdate).observe(colorStage, {
  attributes: true,
  attributeFilter: ['data-palette-color']
});

function updateLinks(links, active) {
  for (const link of links) {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function showChapter(moveFocus) {
  const fragment = location.hash.slice(1);
  const destination = Object.hasOwn(chapterAliases, fragment) ? chapterAliases[fragment] : fragment;
  const target = document.getElementById(destination);
  const pillar = pillars.includes(target) ? target : null;
  const heading = target?.matches('.chapter-block h2[id]') ? target : null;
  const anchoredPage = heading?.closest('[data-page]')?.dataset.page;
  const current = pillar ? 'ecosystem' : (anchoredPage ?? (Object.hasOwn(chapters, destination) ? destination : 'overview'));
  const page = pages.find((entry) => entry.dataset.page === current);
  const chapter = chapters[current];

  hero.hidden = current !== 'overview';
  document.body.classList.toggle('cover-view', !hero.hidden);
  for (const entry of pages) entry.hidden = entry !== page;
  scheduleMastheadUpdate();
  updateLinks(chapterLinks, heading?.id ?? current);
  updateLinks(sectionLinks, chapter.group);
  for (const group of navGroups) {
    const active = group.dataset.navGroup === chapter.group;
    group.toggleAttribute('data-current-group', active);
    group.open = active;
  }

  document.title = current === 'overview'
    ? 'The Upper Room Collective — Brand Guide'
    : chapter.title + ' — The Upper Room Collective';

  if (pillar) {
    for (const entry of pillars) entry.open = entry === pillar;
  }

  const anchor = pillar ?? heading;
  if (!moveFocus && !anchor) return;

  requestAnimationFrame(() => {
    const focusTarget = pillar?.querySelector('summary') ?? heading ??
      (current === 'overview' ? hero.querySelector('h1') : page.querySelector('h1'));

    if (anchor) anchor.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    if (moveFocus) focusTarget.focus({ preventScroll: true });
  });
}

document.querySelector('.skip-link').addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector('#guide-content').focus();
});
window.addEventListener('hashchange', () => showChapter(true));
showChapter(false);

contentsToggle.addEventListener('click', () => {
  contents.showModal();
  contents.querySelector('[aria-current="page"]')?.focus();
});
contents.querySelector('[data-close-contents]').addEventListener('click', () => contents.close());
contents.addEventListener('click', (event) => {
  if (event.target === contents || event.target.closest('a')) contents.close();
});
compactHeader.addEventListener('change', (event) => {
  if (event.matches || !contents.open) return;
  contents.close();
  const visibleLink = sectionLinks.find((link) => link.hasAttribute('aria-current'));
  (visibleLink ?? sectionLinks[0]).focus();
});

function positionOverviewPillar(card) {
  if (stackedPillars.matches) card.after(overviewPillarPanel);
  else overviewPillars.append(overviewPillarPanel);
}

overviewPillars.addEventListener('click', (event) => {
  const card = event.target.closest('[data-pillar]');
  if (!card) return;

  const previous = overviewPillars.querySelector('[aria-expanded="true"]');
  previous?.setAttribute('aria-expanded', 'false');
  if (previous === card) {
    overviewPillarPanel.hidden = true;
    return;
  }

  const description = document.getElementById(card.dataset.pillar).querySelector('.pillar-description');
  overviewPillarTitle.textContent = card.querySelector('.pillar-name').textContent;
  overviewPillarCopy.replaceChildren(...[...description.children].map((paragraph) => paragraph.cloneNode(true)));
  positionOverviewPillar(card);
  card.setAttribute('aria-expanded', 'true');
  overviewPillarPanel.hidden = false;
  if (overviewPillarPanel.getBoundingClientRect().top > window.innerHeight - 80) {
    overviewPillarPanel.scrollIntoView({ block: 'nearest' });
  }
});

stackedPillars.addEventListener('change', () => {
  const active = overviewPillars.querySelector('[aria-expanded="true"]');
  if (active) positionOverviewPillar(active);
});

const gallery = document.querySelector('#gallery-grid');
const galleryAccents = document.querySelector('#gallery-accents');
const filters = [...document.querySelectorAll('#gallery-filters button')];
let activeFilter = 'all';
let visibleImages = moodImages;

function galleryTile(entry) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'gallery-tile';
  tile.dataset.openImage = entry.id;
  tile.setAttribute('aria-label', 'Enlarge ' + entry.title);

  const image = document.createElement('img');
  image.src = 'assets/' + entry.id + '-thumb.webp';
  image.alt = entry.alt;
  image.loading = 'lazy';
  image.decoding = 'async';

  const title = document.createElement('span');
  title.className = 'image-peek';
  title.setAttribute('aria-hidden', 'true');
  title.textContent = entry.title;

  tile.append(image, title);
  return tile;
}

function displayGallery() {
  const showCollage = activeFilter === 'all';
  visibleImages = showCollage ? moodImages : moodImages.filter((entry) => entry.category === activeFilter);

  const tiles = visibleImages.map(galleryTile);
  if (showCollage) tiles.splice(3, 0, galleryAccents.content.cloneNode(true));
  gallery.classList.toggle('gallery-collage', showCollage);
  gallery.replaceChildren(...tiles);
  for (const filter of filters) filter.setAttribute('aria-pressed', String(filter.dataset.filter === activeFilter));
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    activeFilter = filter.dataset.filter;
    displayGallery();
  });
}
displayGallery();

const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxDescription = document.querySelector('#lightbox-description');
const lightboxSource = document.querySelector('#lightbox-source');
const closeLightbox = lightbox.querySelector('.lightbox-close');
const previousImage = lightbox.querySelector('.lightbox-prev');
const nextImage = lightbox.querySelector('.lightbox-next');
let imageSequence = moodImages;
let activeIndex = 0;

function showImage(index) {
  activeIndex = (index + imageSequence.length) % imageSequence.length;
  const entry = imageSequence[activeIndex];
  lightboxTitle.textContent = entry.title;
  lightboxDescription.textContent = entry.description;
  lightboxSource.hidden = !entry.source;
  lightboxSource.textContent = entry.source?.label ?? '';
  if (entry.source) lightboxSource.href = entry.source.url;
  else lightboxSource.removeAttribute('href');
  lightboxImage.alt = entry.alt;
  lightboxImage.src = 'assets/' + entry.id + '.webp';
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-open-image]');
  if (!button) return;
  imageSequence = gallery.contains(button) ? visibleImages : moodImages;
  const index = imageSequence.findIndex((entry) => entry.id === button.dataset.openImage);
  if (index < 0) return;
  showImage(index);
  lightbox.showModal();
  closeLightbox.focus();
});
closeLightbox.addEventListener('click', () => lightbox.close());
previousImage.addEventListener('click', () => showImage(activeIndex - 1));
nextImage.addEventListener('click', () => showImage(activeIndex + 1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showImage(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

async function copyGuideText(text, focusTarget) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Continue with selection-based copying on local and restricted hosts.
    }
  }

  const field = document.createElement('textarea');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  field.value = text;
  field.setAttribute('readonly', '');
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    focusTarget.focus({ preventScroll: true });
  }
}

const aiBrief = document.querySelector('#ai-brief-content');
const aiBriefButton = document.querySelector('#copy-ai-brief');
const aiBriefFeedback = document.querySelector('#ai-brief-feedback');
aiBriefButton.addEventListener('click', async () => {
  const copied = await copyGuideText(aiBrief.innerText, aiBriefButton).catch(() => false);
  aiBriefFeedback.textContent = copied ? 'Brand brief copied.' : 'Select the brief below to copy it.';
});
