(() => {
  'use strict';

  const body = document.body;
  const menu = document.getElementById('menuButton');
  const panel = document.getElementById('navPanel');
  const backdrop = document.getElementById('navBackdrop');
  const announcement = document.getElementById('siteAnnouncement');
  const mobile = window.matchMedia('(max-width: 1020px)');
  const background = [document.querySelector('main'), document.querySelector('footer'), document.querySelector('.mobile-dock')];
  let open = false;
  let scrollY = 0;

  function updateMenu(show, restoreFocus = false) {
    const wasOpen = open;
    open = show && mobile.matches;
    if (open && !wasOpen) {
      scrollY = window.scrollY;
      body.style.setProperty('--nav-scroll-offset', `-${scrollY}px`);
    }
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
    if (wasOpen && !open && (restoreFocus || panel.contains(document.activeElement)) && mobile.matches) {
      menu.focus({ preventScroll: true });
    }
    panel.toggleAttribute('inert', mobile.matches && !open);
    panel.classList.toggle('open', open);
    backdrop.hidden = !open;
    background.forEach((element) => element.toggleAttribute('inert', open));
    body.classList.toggle('nav-open', open);
    if (wasOpen && !open) {
      body.style.removeProperty('--nav-scroll-offset');
      window.scrollTo({ top: scrollY, behavior: 'instant' });
    }
  }

  menu.addEventListener('click', () => updateMenu(!open));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) updateMenu(false);
  });
  backdrop.addEventListener('click', () => updateMenu(false, true));
  document.addEventListener('keydown', (event) => {
    if (open && event.key === 'Escape') updateMenu(false, true);
  });
  mobile.addEventListener('change', () => updateMenu(false));
  window.addEventListener('pagehide', () => updateMenu(false));
  window.addEventListener('hashchange', () => updateMenu(false));
  updateMenu(false);

  // The existing content callback can reveal the announcement after page load.
  const syncAnnouncement = () => {
    document.documentElement.style.setProperty('--announcement-h', `${announcement.offsetHeight}px`);
  };
  if ('ResizeObserver' in window) new ResizeObserver(syncAnnouncement).observe(announcement);
  window.addEventListener('resize', syncAnnouncement);
  syncAnnouncement();
})();
