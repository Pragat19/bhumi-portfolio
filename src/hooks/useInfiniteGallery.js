import { useLayoutEffect, useRef, useState } from 'react';

// Three copies provide room to scroll in either direction across the loop.
export default function useInfiniteGallery(blocked = false) {
  const trackRef = useRef(null);
  const controller = useRef(null);
  const interaction = useRef({ hover: false, focus: false, touch: false, until: 0 });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pausedRef = useRef(paused);
  pausedRef.current = paused || blocked;

  useLayoutEffect(() => {
    const track = trackRef.current;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cycle = 0;
    let position = 0;
    let written = 0;
    let lastTime = 0;
    let frame = 0;
    let visible = false;

    const write = value => {
      position = value;
      track.scrollLeft = value;
      written = track.scrollLeft;
    };
    const measure = () => {
      const middle = track.querySelector('[data-cycle="1"]');
      const next = track.querySelector('[data-cycle="2"]');
      if (!middle || !next) return;
      const newCycle = next.offsetLeft - middle.offsetLeft;
      if (!newCycle || newCycle === cycle) return;
      const progress = cycle ? ((position % cycle) + cycle) % cycle / cycle : 0;
      cycle = newCycle;
      write(cycle + progress * cycle);
    };
    const onScroll = () => {
      if (Math.abs(track.scrollLeft - written) > 1) {
        position = track.scrollLeft;
        written = track.scrollLeft;
      }
    };
    const onMotionChange = () => setReducedMotion(media.matches);
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.1 });
    visibility.observe(track);
    media.addEventListener('change', onMotionChange);
    track.addEventListener('scroll', onScroll, { passive: true });
    measure();

    controller.current = direction => {
      const card = track.querySelector('.project-slide');
      if (!card || !cycle) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = card.getBoundingClientRect().width + gap;
      interaction.current.until = performance.now() + 900;
      track.scrollBy({ left: direction * step, behavior: media.matches ? 'auto' : 'smooth' });
    };

    const tick = time => {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 0;
      lastTime = time;
      const state = interaction.current;
      const waiting = time < state.until || state.touch;
      if (cycle && !waiting && !state.focus) {
        // Move back to the equivalent middle copy without a visible jump.
        if (position >= cycle * 2 || position < cycle) {
          const normalized = cycle + ((position % cycle) + cycle) % cycle;
          write(normalized);
        }
        if (visible && !document.hidden && !media.matches && !pausedRef.current && !state.hover) {
          write(position + elapsed * 0.035);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      media.removeEventListener('change', onMotionChange);
      track.removeEventListener('scroll', onScroll);
      controller.current = null;
    };
  }, []);

  const events = {
    onPointerEnter: event => { if (event.pointerType === 'mouse') interaction.current.hover = true; },
    onPointerLeave: event => { if (event.pointerType === 'mouse') interaction.current.hover = false; },
    onPointerDown: event => {
      if (event.pointerType !== 'mouse') interaction.current.touch = true;
    },
    onPointerUp: () => { interaction.current.touch = false; interaction.current.until = performance.now() + 1200; },
    onPointerCancel: () => { interaction.current.touch = false; interaction.current.until = performance.now() + 1200; },
    onFocusCapture: () => { interaction.current.focus = true; },
    onBlurCapture: event => {
      if (!event.currentTarget.contains(event.relatedTarget)) interaction.current.focus = false;
    },
    onKeyDown: event => {
      if (event.target === trackRef.current && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault();
        controller.current?.(event.key === 'ArrowLeft' ? -1 : 1);
      }
    },
  };
  return { trackRef, events, scroll: direction => controller.current?.(direction), paused, setPaused, reducedMotion };
}
