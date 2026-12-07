import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { blogs } from '../data/blogs';
import SiteNav from './SiteNav';

const postShape = PropTypes.shape({
  id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  title: PropTypes.string.isRequired, date: PropTypes.string.isRequired,
  summary: PropTypes.string, image: PropTypes.string,
  content: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
});

function timestamp(post) {
  const parsed = Date.parse(post.date);
  return Number.isNaN(parsed) ? -Infinity : parsed;
}

function PostList({ posts, recent = false }) {
  const ordered = [...posts].sort((a, b) => timestamp(b) - timestamp(a));
  const entries = recent ? ordered.slice(0, 3) : ordered;
  return <ul className="writing-list">
    {entries.map(post => {
      const preview = post.summary || (!post.content?.length && 'Coming soon');
      return <li key={post.id}>
        <a href={`${recent ? './writing/' : './'}?post=${encodeURIComponent(post.id)}`}>
          <span className="writing-link-title">{post.title}</span>
          <span className="meta writing-date">{post.date}</span>
          {!recent && preview && <span className="writing-summary">{preview}</span>}
        </a>
      </li>;
    })}
  </ul>;
}
PostList.propTypes = { posts: PropTypes.arrayOf(postShape).isRequired, recent: PropTypes.bool };

export function RecentWriting({ posts = blogs }) {
  return <section id="writing">
    <h2>Writing</h2>
    <PostList posts={posts} recent/>
  </section>;
}
RecentWriting.propTypes = { posts: PropTypes.arrayOf(postShape) };

function Essay({ post }) {
  const blocks = Array.isArray(post.content) ? post.content : [post.content];
  return <article className="essay">
    <header>
      <p className="meta">{post.date}</p>
      <h1>{post.title}</h1>
      {post.summary && <p className="essay-summary">{post.summary}</p>}
    </header>
    {post.image && <img className="essay-cover" src={post.image} alt={post.title}/>}
    {blocks.map((block, i) => {
      if (typeof block === 'string') return block.split(/\n\s*\n/).filter(p => p.trim()).map((p, j) => <p key={`${i}-${j}`}>{p.trim()}</p>);
      if (block?.type === 'image') return <figure key={i}>
        <img src={block.src} alt={block.alt || ''} loading={i === 0 ? 'eager' : 'lazy'}/>
        {block.caption && <figcaption>{block.caption}</figcaption>}
      </figure>;
      return null;
    })}
  </article>;
}
Essay.propTypes = { post: postShape.isRequired };

export function WritingPage({ postId, posts = blogs }) {
  const isArticle = postId != null;
  const post = isArticle ? posts.find(p => String(p.id) === postId) : null;
  const title = isArticle ? post?.title ?? 'Article not found' : 'Writing';
  useEffect(() => { document.title = `${title} — Jonathan Oh`; }, [title]);
  return <div className="paper field-notes"><main className="page writing-page">
    <header className={isArticle ? 'writing-header writing-reader-nav' : 'writing-header'}>
      {isArticle && <a className="writing-back" href="./"><span aria-hidden="true">←</span> All writing</a>}
      <SiteNav page={isArticle ? 'article' : 'writing'}/>
    </header>
    {post ? <Essay post={post}/> : <>
      <h1>{title}</h1>
      {!isArticle && <PostList posts={posts}/>}
    </>}
  </main></div>;
}
WritingPage.propTypes = { postId: PropTypes.string, posts: PropTypes.arrayOf(postShape) };
