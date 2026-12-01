
// Small enhancement for portfolio category filtering.
// Works without a framework and keeps the HTML/CSS structure simple.
const filterLinks = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
if (filterLinks.length && cards.length) {
  filterLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const filter = link.dataset.filter;
      filterLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
      cards.forEach(card => {
        card.hidden = !(filter === 'all' || card.dataset.category.includes(filter));
      });
    });
  });
}

const projectTrack = document.querySelector('.work-track');
const projectSet = projectTrack?.querySelector('.tile-set');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const exploreLink = document.querySelector('.explore-link');
const projectShowcase = document.querySelector('#projects');
if (exploreLink && projectShowcase) {
  exploreLink.addEventListener('click', event => {
    event.preventDefault();
    projectShowcase.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (window.location.hash !== '#projects') {
      history.pushState(null, '', '#projects');
    }
  });
}

if (projectTrack && projectSet && !reduceMotion) {
  const duplicateSet = projectSet.cloneNode(true);
  duplicateSet.setAttribute('aria-hidden', 'true');
  duplicateSet.querySelectorAll('a').forEach(link => link.setAttribute('tabindex', '-1'));
  projectTrack.append(duplicateSet);
}
