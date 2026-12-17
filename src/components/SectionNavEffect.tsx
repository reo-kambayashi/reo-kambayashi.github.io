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

    const getReferenceLine = () => {
      const navRect = nav instanceof HTMLElement ? nav.getBoundingClientRect() : null;
      const navBottom = navRect ? navRect.bottom : 0;
      return navBottom + 24;
    };

    const getActiveSectionId = () => {
      const referenceLine = getReferenceLine();
      let activeSection = sections[0];
      let closestSection = sections[0];
      let closestDistance = Number.POSITIVE_INFINITY;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const topDistance = Math.abs(rect.top - referenceLine);

        if (topDistance < closestDistance) {
          closestDistance = topDistance;
          closestSection = section;
        }

        if (rect.top <= referenceLine && rect.bottom > referenceLine) {
          activeSection = section;
        }
      });

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (nearBottom) {
        return sections[sections.length - 1].id;
      }

      return (activeSection ?? closestSection).id;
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
