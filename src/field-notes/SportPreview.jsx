import { useId, useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';

export default function SportPreview({ label, src, poster, active, setActive }) {
  const id = useId();
  const anchor = useRef(null);
  const bubble = useRef(null);
  const touchWasOpen = useRef(false);
  const open = active === label;

  useLayoutEffect(() => {
    if (!open) return;
    const position = () => {
      const term = anchor.current.getBoundingClientRect();
      const popup = bubble.current;
      const w = popup.offsetWidth;
      const center = term.left + term.width / 2;
      const x = Math.max(8, Math.min(center - w / 2, document.documentElement.clientWidth - w - 8));
      popup.style.left = `${x - term.left}px`;
      popup.dataset.below = String(term.top < popup.offsetHeight + 12);
    };
    const close = () => setActive(current => current === label ? null : current);
    const outside = event => { if (!anchor.current.contains(event.target)) close(); };
    const escape = event => { if (event.key === 'Escape') close(); };
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open, label, setActive]);

  const close = () => setActive(current => current === label ? null : current);
  return <span className="sport-term" ref={anchor}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(label); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') close(); }}>
    <button type="button" className="sport-trigger" aria-expanded={open} aria-controls={open ? id : undefined}
      onFocus={event => { if (event.target.matches(':focus-visible')) setActive(label); }}
      onBlur={close}
      onPointerDown={event => { touchWasOpen.current = event.pointerType !== 'mouse' && open; }}
      onClick={event => {
        if (event.detail && touchWasOpen.current) close();
        else setActive(label);
        touchWasOpen.current = false;
      }}>{label}</button>
    {open && <span className="sport-bubble" ref={bubble} id={id} role="group" aria-label={`${label} video preview`}>
      <img src={poster} alt=""/>
      <video src={src} poster={poster} muted loop playsInline
        autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
        onError={event => { event.currentTarget.hidden = true; }} />
    </span>}
  </span>;
}

SportPreview.propTypes = {
  label: PropTypes.string.isRequired, src: PropTypes.string.isRequired, poster: PropTypes.string.isRequired,
  active: PropTypes.string, setActive: PropTypes.func.isRequired,
};
