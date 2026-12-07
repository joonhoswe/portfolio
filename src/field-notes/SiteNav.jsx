import PropTypes from 'prop-types';

export default function SiteNav({ page = 'home' }) {
  const home = page === 'home';
  return <nav className={home ? 'site-nav' : 'site-nav writing-nav'} aria-label="Pages">
    <a href={home ? './' : '../'} aria-current={home ? 'page' : undefined}>Home</a>
    <a href={home ? './writing/' : './'} aria-current={page === 'writing' ? 'page' : undefined}>Writing</a>
    <a href={home ? '#gallery' : '../#gallery'}>Gallery</a>
  </nav>;
}
SiteNav.propTypes = { page: PropTypes.oneOf(['home', 'writing', 'article']) };
