'use client';

import { useEffect } from 'react';

export default function SectionNavEffect() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLElement>('.nav-link'));
    const nav = document.querySelector('.site-nav-shell');
    const sectionMap = new Map(
      links.map((link) => {
        const href = link.getAttribute('href') ?? '';
        return [href.replace('#', ''), link];
      })
    );
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main.wrap section[id]')
    ).filter((section) => sectionMap.has(section.id));

    if (!links.length || !sections.length) {
      return;
    }

    let frameId = 0;

    const setActive = (id: string) => {
      links.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const root = document.documentElement;
    const main = sections[0].offsetParent;

    // The section scroll-margin is computed from this, so link jumps and detection share one offset.
    const syncNavHeight = () => {
      if (nav instanceof HTMLElement) {
        root.style.setProperty('--nav-height', `${nav.getBoundingClientRect().height}px`);
      }
    };

    const getReferenceLine = () => {
      // Allow 2px for subpixel rounding of the landing position.
      return parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 2;
    };

    // Layout position in the viewport. getBoundingClientRect (and the browser's own anchor jump)
    // include the scroll-fade transform, which is offset by up to 24px while a section fades in.
    const getLayoutTop = (section: HTMLElement) =>
      (main instanceof HTMLElement ? main.getBoundingClientRect().top : 0) + section.offsetTop;

    const getActiveSectionId = () => {
      const referenceLine = getReferenceLine();
      let activeSection = sections[0];

      sections.forEach((section) => {
        if (getLayoutTop(section) <= referenceLine) {
          activeSection = section;
        }
      });

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (nearBottom) {
        return sections[sections.length - 1].id;
      }

      return activeSection.id;
    };

    const syncActiveSection = () => {
      frameId = 0;
      setActive(getActiveSectionId());
    };

    const scheduleSync = () => {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(syncActiveSection);
    };

    const handleLinkClick = (event: MouseEvent) => {
      const href = (event.currentTarget as HTMLElement).getAttribute('href') ?? '';
      const section = sections.find((item) => `#${item.id}` === href);
      if (!section || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      // Scroll to the layout position ourselves so the landing spot matches the reference line.
      event.preventDefault();
      const scrollMargin = parseFloat(getComputedStyle(section).scrollMarginTop);
      window.scrollTo({ top: window.scrollY + getLayoutTop(section) - scrollMargin });
      history.pushState(null, '', href);
      // Keep the native anchor behaviour of moving keyboard focus to the target.
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    };

    links.forEach((link) => link.addEventListener('click', handleLinkClick));

    syncNavHeight();
    const navObserver = new ResizeObserver(() => {
      syncNavHeight();
      scheduleSync();
    });
    if (nav) {
      navObserver.observe(nav);
    }

    const hash = window.location.hash.replace('#', '');
    if (hash && sectionMap.has(hash)) {
      setActive(hash);
    } else {
      setActive(sections[0].id);
      scheduleSync();
    }

    const handleHashChange = () => {
      const currentHash = window.location.hash.replace('#', '');
      if (currentHash && sectionMap.has(currentHash)) {
        setActive(currentHash);
        scheduleSync();
        return;
      }

      scheduleSync();
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('load', scheduleSync, { once: true });
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      navObserver.disconnect();
      links.forEach((link) => link.removeEventListener('click', handleLinkClick));
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('load', scheduleSync);
      window.removeEventListener('hashchange', handleHashChange);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return null;
}
