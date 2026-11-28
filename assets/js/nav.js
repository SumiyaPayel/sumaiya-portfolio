/* nav.js: header behavior.
   1. Adds a soft shadow to the header after the page is scrolled.
   2. Opens/closes the mobile menu (small screens).
   3. Marks the link of the section you are reading (aria-current).
   Everything here is "extra": without JavaScript the links still work as normal anchors. */
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;

  /* ---------- 1. Header shadow ---------- */
  function updateShadow() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  var nav = document.getElementById('site-nav');
  var menuBtn = header.querySelector('[data-menu-toggle]');

  /* The style guide page has no navigation, so only the shadow applies there. */
  if (!nav || !menuBtn) {
    window.addEventListener('scroll', updateShadow, { passive: true });
    updateShadow();
    return;
  }

  var links = Array.prototype.slice.call(nav.querySelectorAll('.nav-link'));
  var wide = window.matchMedia('(min-width: 56rem)'); /* same breakpoint as the CSS */

  /* ---------- 2. Mobile menu ---------- */
  function isOpen() { return nav.classList.contains('is-open'); }

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  menuBtn.addEventListener('click', function () {
    var open = !isOpen();
    setMenu(open);
    /* Move focus into the menu so keyboard users do not Tab out of the header by accident */
    if (open && links.length) links[0].focus();
  });

  /* Choosing a link closes the menu (the browser then scrolls to the section) */
  links.forEach(function (link) {
    link.addEventListener('click', function () { if (isOpen()) setMenu(false); });
  });

  /* Escape closes the menu and puts focus back on the menu button */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) {
      setMenu(false);
      if (header.contains(document.activeElement)) menuBtn.focus();
    }
  });

  /* Tabbing forward off the menu button (the last control in the header) closes the menu.
     This covers the case where nothing focusable follows the header. */
  menuBtn.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && !e.shiftKey && isOpen()) setMenu(false);
  });

  /* Clicking or tabbing to anything outside the header closes the menu */
  document.addEventListener('click', function (e) {
    if (isOpen() && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('focusin', function (e) {
    if (isOpen() && !header.contains(e.target)) setMenu(false);
  });

  /* Growing to a wide screen: reset so the menu is not left "open" */
  wide.addEventListener('change', function () { if (wide.matches) setMenu(false); });

  /* ---------- 3. Current section highlight ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
  /* Which nav link belongs to which section. Sections not listed use their own id.
     Education, Certifications and Activities have no link of their own, so they
     keep the Experience link highlighted. The page starts with About (there is no hero),
     so About is highlighted at the top; the Home link is simply "back to the top". */
  var linkFor = { education: 'experience', certifications: 'experience', activities: 'experience' };

  function setCurrent(sectionId) {
    var target = '#' + (linkFor[sectionId] || sectionId);
    links.forEach(function (link) {
      if (link.getAttribute('href') === target) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateCurrent() {
    if (!sections.length) return;
    /* The section whose top has passed a "reading line" a quarter of the way down the screen */
    var line = header.offsetHeight + window.innerHeight * 0.25;
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    /* At the very bottom the last section wins, even if it is too short to reach the line */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    setCurrent(current.id);
  }

  /* Run on scroll, at most once per animation frame */
  var waiting = false;
  function onScroll() {
    if (waiting) return;
    waiting = true;
    window.requestAnimationFrame(function () {
      waiting = false;
      updateShadow();
      updateCurrent();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateShadow();
  updateCurrent();
})();
