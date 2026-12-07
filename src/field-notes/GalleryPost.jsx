import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import portrait from '../assets/portrait-favicon.png';

const paths = {
  heart: 'M20.5 4.8a5.2 5.2 0 0 0-7.4 0L12 6l-1.1-1.2a5.2 5.2 0 0 0-7.4 7.4L12 21l8.5-8.8a5.2 5.2 0 0 0 0-7.4Z',
  comment: 'M21.5 11.6a9.3 9.3 0 0 1-1.3 4.7l1.4 5.2-5.3-1.4A9.4 9.4 0 1 1 21.5 11.6Z',
  share: 'm2.5 4 19-1.2-6.1 18.4-4.2-8.5L2.5 4Zm8.7 8.7L21.5 2.8',
  bookmark: 'M6 3.5h12v17L12 16l-6 4.5z',
  close: 'm6 6 12 12M18 6 6 18',
};

function Icon({ name }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]}/>
  </svg>;
}
Icon.propTypes = { name: PropTypes.oneOf(Object.keys(paths)).isRequired };

function readActivity(key) {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch { /* Storage is optional. */ }
  return {
    liked: saved?.liked === true, bookmarked: saved?.bookmarked === true,
    comments: Array.isArray(saved?.comments) ? saved.comments.filter(text => typeof text === 'string') : [],
  };
}

export default function GalleryPost({ photoId, photo, onClose }) {
  const key = `field-notes:photo:${photoId}`;
  const [activity, setActivity] = useState(() => readActivity(key));
  const [showComments, setShowComments] = useState(false);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState('');
  const [shareLink, setShareLink] = useState('');
  const [heartBurst, setHeartBurst] = useState(0);
  const input = useRef(null);
  useEffect(() => { if (showComments) input.current?.focus(); }, [showComments]);
  function update(changes) {
    const next = { ...activity, ...changes };
    setActivity(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Keep this session usable. */ }
  }
  async function share() {
    const url = new URL(window.location.href);
    url.searchParams.set('photo', photoId);
    url.hash = 'gallery';
    setNotice('');
    if (navigator.share) {
      try { await navigator.share({ title: photo.caption, url: url.href }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url.href);
      setNotice('Link copied.');
    } catch { setShareLink(url.href); }
  }
  return <article className="gallery-post">
    <header className="post-header">
      <img src={portrait} width="32" height="32" alt=""/>
      <div className="post-byline">
        <strong>joonhoswe</strong>
        {photo.location && <span>{photo.location}</span>}
      </div>
      <button type="button" className="post-close" aria-label="Close photo" onClick={onClose}><Icon name="close"/></button>
    </header>
    <div className="post-media" onDoubleClick={() => {
      if (!activity.liked) update({ liked: true });
      setHeartBurst(n => n + 1);
    }}>
      <img className="post-photo" src={photo.src} width={photo.width} height={photo.height} alt={photo.alt}/>
      {heartBurst > 0 && <span key={heartBurst} className="post-heart-burst" aria-hidden="true" onAnimationEnd={() => setHeartBurst(0)}><Icon name="heart"/></span>}
    </div>
    <div className="post-details">
      <div className="post-actions">
        <button type="button" aria-label="Like photo" aria-pressed={activity.liked} onClick={() => update({ liked: !activity.liked })}><Icon name="heart"/></button>
        <button type="button" aria-label="Comment" aria-expanded={showComments} onClick={() => setShowComments(!showComments)}><Icon name="comment"/></button>
        <button type="button" aria-label="Share photo" onClick={share}><Icon name="share"/></button>
        <button type="button" className="post-bookmark" aria-label="Bookmark photo" aria-pressed={activity.bookmarked} onClick={() => update({ bookmarked: !activity.bookmarked })}><Icon name="bookmark"/></button>
      </div>
      <p className="post-caption"><strong>joonhoswe</strong> {photo.caption}</p>
      {!showComments && <button className="post-comment-prompt" type="button" onClick={() => setShowComments(true)}>
        {activity.comments.length ? `View ${activity.comments.length} comment${activity.comments.length === 1 ? '' : 's'}` : 'Add a comment…'}
      </button>}
      <span className="post-notice" role="status">{notice}</span>
      {shareLink && <input className="post-share-url" aria-label="Photo link to copy" readOnly value={shareLink} onFocus={e => e.currentTarget.select()}/>}
      {showComments && <div className="post-comments">
        <p>Comments on this device</p>
        {activity.comments.map((text, i) => <p className="post-comment" key={i}><strong>You</strong> {text}</p>)}
        <form onSubmit={e => {
          e.preventDefault();
          if (!draft.trim()) return;
          update({ comments: [...activity.comments, draft.trim()] });
          setDraft('');
          input.current.focus();
        }}>
          <input ref={input} aria-label="Add a comment" placeholder="Add a comment…" value={draft} onChange={e => setDraft(e.target.value)}/>
          <button type="submit" disabled={!draft.trim()}>Post</button>
        </form>
      </div>}
    </div>
  </article>;
}
GalleryPost.propTypes = {
  photoId: PropTypes.string.isRequired, onClose: PropTypes.func.isRequired,
  photo: PropTypes.shape({
    src: PropTypes.string.isRequired, alt: PropTypes.string.isRequired, caption: PropTypes.string.isRequired,
    width: PropTypes.number.isRequired, height: PropTypes.number.isRequired, location: PropTypes.string,
  }).isRequired,
};
