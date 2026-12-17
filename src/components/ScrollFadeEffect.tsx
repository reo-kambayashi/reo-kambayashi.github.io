'use client';

import { useEffect } from 'react';

type AnimateConfig = {
  presetName: string;
  translateX: string;
  translateY: string;
  scale: number;
  delay: string;
  duration: string;
  opacityDuration: string;
  easingTransform: string;
  easingOpacity: string;
  repeat: boolean;
  stagger: number;
  staggerTarget: string;
  childDuration: string;
  childEasing: string;
};

export default function ScrollFadeEffect() {
  useEffect(() => {
    const SELECTOR = '.scroll-fade';
    const sections = new Set<HTMLElement>();
    const revealedSections = new WeakSet<HTMLElement>();
    const configCache = new WeakMap<HTMLElement, AnimateConfig>();
    const supportIntersectionObserver = 'IntersectionObserver' in window;
    const defaultObserverOptions: IntersectionObserverInit = {
      threshold: 0.2,
      rootMargin: '0px 0px -10% 0px',
    };
    const presets: Record<string, { x: string; y: string; scale: number }> = {
      'fade-left': { x: '-18px', y: '0px', scale: 1 },
      'fade-right': { x: '18px', y: '0px', scale: 1 },
      'fade-up': { x: '0px', y: '24px', scale: 1 },
      'fade-down': { x: '0px', y: '-24px', scale: 1 },
      'fade-in': { x: '0px', y: '0px', scale: 1 },
      'zoom-in': { x: '0px', y: '0px', scale: 0.94 },
    };

    let observer: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const normalizeTime = (value: string | undefined, fallback: string): string => {
      if (value == null || value === '') {
        return fallback;
      }

      const trimmed = String(value).trim();

      if (/^-?\d*\.?\d+s$/.test(trimmed)) {
        return trimmed;
      }

      if (/^-?\d*\.?\d+ms$/.test(trimmed)) {
        return trimmed;
      }

      const numeric = Number(trimmed);
      return Number.isFinite(numeric) ? `${numeric}ms` : fallback;
    };

    const parseMilliseconds = (value: string | undefined): number => {
      if (value == null || value === '') {
        return 0;
      }

      const trimmed = String(value).trim();

      if (trimmed.endsWith('ms')) {
        return Number(trimmed.slice(0, -2)) || 0;
      }

      if (trimmed.endsWith('s')) {
        const seconds = Number(trimmed.slice(0, -1));
        return Number.isFinite(seconds) ? seconds * 1000 : 0;
      }

      const numeric = Number(trimmed);
      return Number.isFinite(numeric) ? numeric : 0;
    };

    const normalizeLength = (value: string | undefined, fallback: string): string => {
      if (value == null || value === '') {
        return fallback;
      }

      const trimmed = String(value).trim();

      if (trimmed === '0') {
        return '0px';
      }

      if (/^-?\d*\.?\d+(px|rem|em|vh|vw|%)$/i.test(trimmed)) {
        return trimmed;
      }

      const numeric = Number(trimmed);
      return Number.isFinite(numeric) ? `${numeric}px` : fallback;
    };

    const normalizeScale = (value: string | undefined, fallback: number): number => {
      if (value == null || value === '') {
        return fallback;
      }

      const numeric = Number(value);
      return Number.isFinite(numeric) ? numeric : fallback;
    };

    const parseBoolean = (value: string | undefined, fallback: boolean): boolean => {
      if (value == null) {
        return fallback;
      }

      const trimmed = String(value).trim().toLowerCase();
      if (trimmed === 'true' || trimmed === '1') {
        return true;
      }
      if (trimmed === 'false' || trimmed === '0') {
        return false;
      }
      return fallback;
    };

    const parseNumber = (value: string | undefined, fallback: number): number => {
      if (value == null || value === '') {
        return fallback;
      }

      const numeric = Number(value);
      return Number.isFinite(numeric) ? numeric : fallback;
    };

    const getConfig = (section: HTMLElement): AnimateConfig => {
      const cached = configCache.get(section);
      if (cached) {
        return cached;
      }

      const dataset = section.dataset;
      const presetName = dataset.animate ?? 'fade-left';
      const preset = presets[presetName] ?? presets['fade-left'];

      const config: AnimateConfig = {
        presetName,
        translateX: normalizeLength(dataset.animateTranslateX, preset.x),
        translateY: normalizeLength(dataset.animateTranslateY, preset.y),
        scale: normalizeScale(dataset.animateScale, preset.scale),
        delay: normalizeTime(dataset.animateDelay, '0ms'),
        duration: normalizeTime(dataset.animateDuration, '480ms'),
        opacityDuration: normalizeTime(
          dataset.animateOpacityDuration,
          normalizeTime(dataset.animateDuration, '420ms')
        ),
        easingTransform: dataset.animateEasing ?? 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        easingOpacity: dataset.animateOpacityEasing ?? 'ease-out',
        repeat: parseBoolean(dataset.animateRepeat, false),
        stagger: parseNumber(dataset.animateStagger, 0),
        staggerTarget: dataset.animateStaggerTarget ?? '[data-animate-item]',
        childDuration: normalizeTime(dataset.animateChildDuration, ''),
        childEasing: dataset.animateChildEasing ?? '',
      };

      configCache.set(section, config);
      applyBaseStyles(section, config);
      return config;
    };

    const applyBaseStyles = (section: HTMLElement, config: AnimateConfig) => {
      section.style.setProperty('--animate-delay', config.delay);
      section.style.setProperty('--animate-duration', config.duration);
      section.style.setProperty('--animate-duration-opacity', config.opacityDuration || config.duration);
      section.style.setProperty('--animate-ease-transform', config.easingTransform);
      section.style.setProperty('--animate-ease-opacity', config.easingOpacity);
      section.style.setProperty('--animate-translate-x', config.translateX);
      section.style.setProperty('--animate-translate-y', config.translateY);
      section.style.setProperty('--animate-scale', String(config.scale));

      if (config.childDuration) {
        section.style.setProperty('--animate-child-duration', config.childDuration);
      }

      if (config.childEasing) {
        section.style.setProperty('--animate-child-easing', config.childEasing);
      }
    };

    const showSectionImmediately = (section: HTMLElement) => {
      const config = getConfig(section);
      resetStagger(section, config);
      section.classList.add('is-visible');
      revealedSections.add(section);
    };

    // Content stays visible without JS; only sections below/above the viewport get hidden to fade in later.
    const prepareSection = (section: HTMLElement) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        showSectionImmediately(section);
        return;
      }

      section.classList.add('is-armed');
      section.classList.remove('is-visible');
      revealedSections.delete(section);
      resetStagger(section, getConfig(section));
    };

    const getStaggerTargets = (section: HTMLElement, config: AnimateConfig): HTMLElement[] => {
      const selector = config.staggerTarget;

      if (!selector) {
        return [];
      }

      if (selector === 'children') {
        return Array.from(section.children) as HTMLElement[];
      }

      if (selector === 'self') {
        return [section];
      }

      try {
        return Array.from(section.querySelectorAll<HTMLElement>(selector));
      } catch (error) {
        console.warn('[scroll-fade] 無効な data-animate-stagger-target が指定されました:', selector);
        return [];
      }
    };

    const applyStagger = (section: HTMLElement, config: AnimateConfig) => {
      if (config.stagger <= 0) {
        return;
      }

      const targets = getStaggerTargets(section, config);
      if (!targets.length) {
        return;
      }

      const baseDelay = parseMilliseconds(config.delay);

      targets.forEach((target, index) => {
        if (target.dataset.animateChildDelay) {
          target.style.setProperty(
            '--animate-child-delay',
            normalizeTime(target.dataset.animateChildDelay, '0ms')
          );
          return;
        }

        const computedDelay = baseDelay + config.stagger * index;
        target.style.setProperty('--animate-child-delay', `${computedDelay}ms`);
      });
    };

    const resetStagger = (section: HTMLElement, config: AnimateConfig) => {
      if (config.stagger <= 0) {
        return;
      }

      const targets = getStaggerTargets(section, config);
      targets.forEach((target) => {
        if (!target.dataset.animateChildDelay) {
          target.style.removeProperty('--animate-child-delay');
        }
      });
    };

    const revealSection = (section: HTMLElement, config: AnimateConfig) => {
      if (revealedSections.has(section)) {
        return;
      }

      applyStagger(section, config);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          section.classList.add('is-visible');
          revealedSections.add(section);
        });
      });
    };

    const hideSection = (section: HTMLElement, config: AnimateConfig) => {
      section.classList.remove('is-visible');
      resetStagger(section, config);
      revealedSections.delete(section);
    };

    const observeVisibleSections = () => {
      if (!observer) {
        return;
      }

      sections.forEach((section) => {
        const config = getConfig(section);
        if (!revealedSections.has(section) || config.repeat) {
          observer!.observe(section);
        }
      });
    };

    const teardownObserver = () => {
      if (observer) {
        observer.disconnect();
        observer = undefined;
      }
    };

    const setupObserver = () => {
      if (!supportIntersectionObserver) {
        sections.forEach(showSectionImmediately);
        return;
      }

      teardownObserver();
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const section = entry.target as HTMLElement;
          const config = getConfig(section);

          if (entry.isIntersecting) {
            revealSection(section, config);

            if (!config.repeat && observer) {
              observer.unobserve(section);
            }
          } else if (config.repeat && revealedSections.has(section)) {
            hideSection(section, config);
          }
        });
      }, defaultObserverOptions);

      observeVisibleSections();
    };

    const applyMotionPreference = (shouldReduce: boolean) => {
      if (shouldReduce || !supportIntersectionObserver) {
        teardownObserver();
        sections.forEach(showSectionImmediately);
        return;
      }

      sections.forEach(prepareSection);
      setupObserver();
    };

    const registerSection = (section: HTMLElement) => {
      if (!section || sections.has(section)) {
        return;
      }

      sections.add(section);
      getConfig(section);

      if (mediaQuery.matches || !supportIntersectionObserver) {
        showSectionImmediately(section);
        return;
      }

      prepareSection(section);

      if (!observer) {
        setupObserver();
      } else {
        observer.observe(section);
      }
    };

    const cleanupSection = (section: HTMLElement) => {
      if (!section || !sections.has(section)) {
        return;
      }

      sections.delete(section);
      configCache.delete(section);
      revealedSections.delete(section);

      if (observer) {
        observer.unobserve(section);
      }
    };

    const collectInitialSections = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(registerSection);
    };

    const handleMutations: MutationCallback = (mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) {
            return;
          }

          if (node.matches?.(SELECTOR)) {
            registerSection(node);
          }

          node.querySelectorAll?.<HTMLElement>(SELECTOR).forEach(registerSection);
        });

        mutation.removedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) {
            return;
          }

          if (sections.has(node)) {
            cleanupSection(node);
          }

          node.querySelectorAll?.<HTMLElement>(SELECTOR).forEach((child) => {
            if (sections.has(child)) {
              cleanupSection(child);
            }
          });
        });
      });
    };

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    collectInitialSections();
    applyMotionPreference(mediaQuery.matches);

    if (!mediaQuery.matches && supportIntersectionObserver && !observer) {
      setupObserver();
    }

    if (supportIntersectionObserver && !mutationObserver) {
      mutationObserver = new MutationObserver(handleMutations);
      if (document.body) {
        mutationObserver.observe(document.body, { childList: true, subtree: true });
      }
    }

    const handleMediaChange = (event: MediaQueryListEvent) => {
      applyMotionPreference(event.matches);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMediaChange);
    } else if (typeof (mediaQuery as any).addListener === 'function') {
      (mediaQuery as any).addListener(handleMediaChange);
    }

    return () => {
      teardownObserver();
      if (mutationObserver) {
        mutationObserver.disconnect();
        mutationObserver = undefined;
      }

      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleMediaChange);
      } else if (typeof (mediaQuery as any).removeListener === 'function') {
        (mediaQuery as any).removeListener(handleMediaChange);
      }
    };
  }, []);

  return null;
}
