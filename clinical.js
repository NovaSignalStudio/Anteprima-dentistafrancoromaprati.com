const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const main = document.querySelector('main');
const footer = document.querySelector('.site-footer');
const mobileActions = document.querySelector('.mobile-actions');
const root = document.documentElement;
let focusBeforeMenu = null;

function setMenu(open, restoreFocus = false) {
  if (!open && mobileMenu?.contains(document.activeElement)) {
    const target = restoreFocus && focusBeforeMenu instanceof HTMLElement
      ? focusBeforeMenu
      : window.innerWidth > 900
        ? document.querySelector('.brand')
        : menuToggle;
    target?.focus({ preventScroll: true });
  }

  body.classList.toggle('menu-open', open);
  root.classList.toggle('menu-open', open);
  menuToggle?.setAttribute('aria-expanded', String(open));
  menuToggle?.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  if (mobileMenu) mobileMenu.inert = !open;
  mobileMenu?.setAttribute('aria-hidden', String(!open));
  [main, footer, mobileActions].forEach(element => {
    if (element) element.inert = open;
  });

  if (open) {
    focusBeforeMenu = document.activeElement;
    if (mobileMenu) mobileMenu.scrollTop = 0;
    window.setTimeout(() => {
      mobileMenu?.querySelector('.mobile-menu__links a')?.focus({ preventScroll: true });
    }, 0);
  } else if (restoreFocus && focusBeforeMenu instanceof HTMLElement && document.activeElement !== focusBeforeMenu) {
    focusBeforeMenu.focus();
  }
}

if (mobileMenu) mobileMenu.inert = true;

menuToggle?.addEventListener('click', () => {
  const open = body.classList.contains('menu-open');
  setMenu(!open, open);
});
mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (!body.classList.contains('menu-open')) return;
  if (event.key === 'Escape') {
    setMenu(false, true);
    return;
  }
  if (event.key !== 'Tab') return;
  const menuFocusables = [menuToggle, ...mobileMenu.querySelectorAll('a[href]')].filter(Boolean);
  if (!menuFocusables.length) return;
  const first = menuFocusables[0];
  const last = menuFocusables[menuFocusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 900 && body.classList.contains('menu-open')) setMenu(false);
}, { passive: true });
window.addEventListener('pageshow', () => {
  if (body.classList.contains('menu-open') || root.classList.contains('menu-open')) setMenu(false);
});

const careRows = document.querySelectorAll('.care-row[data-title]');
const careCode = document.getElementById('careCode');
const careTitle = document.getElementById('carePreviewTitle');
const careCopy = document.getElementById('carePreviewCopy');
const careAction = document.getElementById('carePreviewAction');
const carePreviewBlock = document.querySelector('.care-preview__copy');
const careDetails = document.querySelectorAll('.care-mobile-detail');

function activateCare(row) {
  careRows.forEach(item => item.classList.toggle('is-active', item === row));
  if (!careCode || !careTitle || !careCopy || !careAction) return;
  careCode.textContent = row.dataset.code || '';
  careTitle.innerHTML = (row.dataset.title || '').replace(' e ', ' e<br>');
  careCopy.textContent = row.dataset.copy || '';
  careAction.firstChild.textContent = `${row.dataset.action || 'APPROFONDISCI'} `;
  careAction.href = row.dataset.href || '#prenota';
  if (row.dataset.href === '#prenota') careAction.setAttribute('data-booking-open', '');
  else careAction.removeAttribute('data-booking-open');
  const external = careAction.href.startsWith('https://');
  if (external) {
    careAction.target = '_blank';
    careAction.rel = 'noopener';
  } else {
    careAction.removeAttribute('target');
    careAction.removeAttribute('rel');
  }
  if (carePreviewBlock?.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    carePreviewBlock.animate([
      { opacity: 0.45, transform: 'translateY(5px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 170, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
}

careRows.forEach(row => {
  row.addEventListener('pointerenter', () => activateCare(row));
  row.addEventListener('focus', () => activateCare(row));
  row.addEventListener('click', event => {
    if (window.innerWidth > 900) return;
    const detailId = row.getAttribute('aria-controls');
    const detail = detailId ? document.getElementById(detailId) : null;
    if (!detail) return;
    event.preventDefault();
    const willOpen = detail.hidden;
    careRows.forEach(item => {
      item.classList.remove('is-expanded');
      item.setAttribute('aria-expanded', 'false');
    });
    careDetails.forEach(item => {
      item.hidden = true;
      item.setAttribute('aria-hidden', 'true');
    });
    if (willOpen) {
      row.classList.add('is-expanded');
      row.setAttribute('aria-expanded', 'true');
      detail.hidden = false;
      detail.setAttribute('aria-hidden', 'false');
    }
  });
});

function closeCareDetails() {
  careRows.forEach(item => {
    item.classList.remove('is-expanded');
    item.setAttribute('aria-expanded', 'false');
  });
  careDetails.forEach(item => {
    item.hidden = true;
    item.setAttribute('aria-hidden', 'true');
  });
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeCareDetails();
}, { passive: true });

const timelineItems = document.querySelectorAll('.timeline > div');
if ('IntersectionObserver' in window && timelineItems.length) {
  const timelineObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      timelineItems.forEach(item => item.classList.toggle('is-current', item === entry.target));
    });
  }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
  timelineItems.forEach(item => timelineObserver.observe(item));
} else {
  timelineItems[0]?.classList.add('is-current');
}

const scrollProgress = document.querySelector('.scroll-progress');
const trackedSections = [...document.querySelectorAll('#profilo, #cure, #studio')];
const desktopNavLinks = [...document.querySelectorAll('.desktop-nav a[href^="#"]')];
let scrollFrame = 0;

function updatePageState() {
  scrollFrame = 0;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  if (scrollProgress) scrollProgress.style.transform = `scaleX(${progress})`;

  const marker = window.scrollY + window.innerHeight * 0.34;
  let currentId = '';
  trackedSections.forEach(section => {
    if (section.offsetTop <= marker) currentId = section.id;
  });
  desktopNavLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function requestPageState() {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(updatePageState);
}

window.addEventListener('scroll', requestPageState, { passive: true });
window.addEventListener('resize', requestPageState, { passive: true });
updatePageState();

const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px' });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-in'));
}
