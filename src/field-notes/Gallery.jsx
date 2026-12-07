import { useLayoutEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import GalleryPost from './GalleryPost';
import campus from './media/gallery/campus.webp';
import campusSmall from './media/gallery/campus-small.webp';
import bridge from './media/gallery/golden-gate.webp';
import bridgeSmall from './media/gallery/golden-gate-small.webp';
import race from './media/gallery/finish-line.webp';
import raceSmall from './media/gallery/finish-line-small.webp';
import beach from './media/gallery/beach.webp';
import beachSmall from './media/gallery/beach-small.webp';
import badge from './media/gallery/facebook-wall.webp';
import badgeSmall from './media/gallery/facebook-wall-small.webp';

const photos = {
  campus: { src: campus, small: campusSmall, width: 768, height: 1024, location: 'Carnegie Mellon University', caption: 'go to office hours :)', alt: 'The walkway to the Gates Center at Carnegie Mellon at sunset' },
  bridge: { src: bridge, small: bridgeSmall, width: 768, height: 1024, location: 'Golden Gate Bridge', caption: 'fall break trip to SF which made me set my heart on interning here that summer', alt: 'The Golden Gate Bridge at dusk' },
  race: { src: race, small: raceSmall, width: 1024, height: 684, wide: true, location: 'Pittsburgh', caption: 'goal of sub-2 hours, finished in 1:53:06! Shoutout the best training partners ever :)', alt: 'Five runners with their medals after the Pittsburgh half-marathon' },
  beach: { src: beach, small: beachSmall, width: 560, height: 932, caption: 'if you like pina coladas 🎶', alt: 'Friends gathered on the beach' },
  badge: { src: badge, small: badgeSmall, width: 767, height: 1024, location: 'Meta', caption: '#FDOW', alt: 'A Meta badge held up in front of the Facebook Wall' },
};

function PhotoLink({ children, photo, active, setActive }) {
  const anchor = useRef(null);
  const bubble = useRef(null);
  const firstTouch = useRef(false);
  const open = active === photo;
  const close = () => setActive(current => current === photo ? null : current);

  useLayoutEffect(() => {
    if (!open) return;
    const position = () => {
      const term = anchor.current.getBoundingClientRect();
      const popup = bubble.current;
      const width = popup.offsetWidth;
      const left = Math.max(8, Math.min(term.left + (term.width - width) / 2, document.documentElement.clientWidth - width - 8));
      popup.style.left = `${left - term.left}px`;
      popup.dataset.below = String(term.top < popup.offsetHeight + 10);
    };
    const dismiss = e => { if (e.key === 'Escape') setActive(null); };
    const dismissOutside = e => { if (!anchor.current.contains(e.target)) setActive(null); };
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismissOutside, true);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismissOutside, true);
    };
  }, [open, setActive]);

  return <a className="gallery-term" href="#gallery" ref={anchor}
    onPointerEnter={e => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') setActive(photo); }}
    onPointerLeave={e => { if (e.pointerType !== 'touch') close(); }}
    onPointerDown={e => { firstTouch.current = e.pointerType === 'touch' && !open; }}
    onPointerCancel={() => { firstTouch.current = false; }}
    onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setActive(photo); }}
    onBlur={close} onClick={e => {
      // Act on click, not touch-down: scrolling across a word must not open it.
      if (firstTouch.current && e.detail !== 0) {
        e.preventDefault();
        setActive(photo);
      } else {
        close();
      }
      firstTouch.current = false;
    }}>
    {children}
    {open && <span className="gallery-preview" ref={bubble} data-photo={photo} aria-hidden="true">
      <img src={photos[photo].small} alt=""/>
      <span className="gallery-preview-hint">View gallery →</span>
    </span>}
  </a>;
}
PhotoLink.propTypes = {
  children: PropTypes.string.isRequired, photo: PropTypes.oneOf(Object.keys(photos)).isRequired,
  active: PropTypes.string, setActive: PropTypes.func.isRequired,
};

export function CollegeMemories() {
  const [active, setActive] = useState(null);
  const link = (photo, label) => <PhotoLink photo={photo} active={active} setActive={setActive}>{label}</PhotoLink>;
  return <p>I studied Information Systems and Computer Science at {link('campus', 'Carnegie Mellon')}, where I met some of my {link('beach', 'closest friends')}, ate at Mercurio’s too many times to count, and ran my first {link('race', 'half-marathon')}!</p>;
}

export function Gallery() {
  const [selected, setSelected] = useState(() => {
    const id = new URLSearchParams(window.location.search).get('photo');
    return Object.hasOwn(photos, id) ? id : null;
  });
  const viewer = useRef(null);
  const section = useRef(null);
  useLayoutEffect(() => {
    // On a cross-page link the browser may look for the fragment before React mounts.
    if (window.location.hash === '#gallery') section.current.scrollIntoView();
  }, []);
  useLayoutEffect(() => {
    if (selected && !viewer.current.open) viewer.current.showModal();
  }, [selected]);

  function dismiss() {
    const dialog = viewer.current;
    if (!dialog.open || dialog.dataset.closing) return;
    dialog.dataset.closing = 'true';
    // Let the CSS transition reverse from its current point, even mid-entrance.
    // With reduced motion there are no transitions and the dialog closes immediately.
    Promise.allSettled(dialog.getAnimations().map(animation => animation.finished)).then(() => {
      if (dialog.open) dialog.close();
    });
  }

  return <section id="gallery" ref={section} aria-labelledby="gallery-heading" tabIndex={-1}>
    <h2 id="gallery-heading">Gallery</h2>
    <ul className="gallery-photos">
      {Object.entries(photos).map(([id, photo]) => <li key={id} className={photo.wide ? 'gallery-landscape' : undefined}>
        <button type="button" aria-haspopup="dialog" aria-label={`Open photo: ${photo.alt}`} onClick={event => {
          event.currentTarget.focus({ preventScroll: true });
          setSelected(id);
        }}>
          <img src={photo.small} srcSet={`${photo.small} 1x, ${photo.src} 2x`} alt={photo.alt} loading="lazy" decoding="async"/>
        </button>
      </li>)}
    </ul>
    <dialog className="gallery-viewer" ref={viewer} aria-label="Gallery post"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onClose={() => {
        delete viewer.current.dataset.closing;
        setSelected(null);
        const url = new URL(window.location.href);
        if (url.searchParams.has('photo')) {
          url.searchParams.delete('photo');
          window.history.replaceState(window.history.state, '', url.href);
        }
      }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}>
      {selected && <GalleryPost key={selected} photoId={selected} photo={photos[selected]} onClose={dismiss}/>}
    </dialog>
  </section>;
}
