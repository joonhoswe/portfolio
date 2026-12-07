import PropTypes from 'prop-types';
import portrait from '../src/assets/me.png';
import goKart from '../src/assets/about_images/gokart.png';
import poleVault from '../src/assets/about_images/polevault.jpg';
import Home from '../src/field-notes/Home';
import { blogs } from '../src/data/blogs';
import './studies.css';
import '../src/field-notes/field-notes.css';

const studies = [
  ['field-notes', 'Field Notes'],
  ['contact-sheet', 'Contact Sheet'],
  ['margin-letter', 'Margin Letter'],
];
const params = new URLSearchParams(location.search);
const requested = params.get('study');
const index = Math.max(0, studies.findIndex(([id]) => id === requested));
const [study, title] = studies[index];
const isField = study === 'field-notes';
const number = n => String(n).padStart(2, '0');
document.title = `${title} — Jonathan Oh`;

const work = [
  ['Fall 2026', 'AWS', 'Software Development Engineer Intern', 'Mountain View, CA', 'AWS Builder Center'],
  ['Summer 2026', 'Meta', 'Software Engineer Intern', 'Menlo Park, CA', 'WhatsApp Core Messaging Experience'],
  ['2025–present', 'Carnegie Mellon', 'Undergraduate Teaching Assistant', 'Pittsburgh, PA', 'Introduction to Computer Systems and Foundations of Software Engineering'],
  ['Summer 2025', 'Wells Fargo', 'Software Engineer Intern', 'New York, NY', 'Built device authentication APIs for a fleet of over 42,000 devices'],
  ['Summer 2024', 'Angel Trading Co.', 'Software Engineer Intern', 'Atlanta, GA', 'Built a collectibles marketplace with over 2,000 monthly active users'],
  ['Summer 2023', 'Johnson & Johnson', 'Software Engineer Intern', 'Cincinnati, OH', 'Wrote Python scripts and data validation algorithms for the Ottava surgical robot'],
  ['2022–2023', 'Ohio State', 'Undergraduate Teaching Assistant', 'Columbus, OH', 'Taught data structures, algorithms, and object-oriented programming'],
];
const projects = [
  ['BusTub DBMS', 'Database systems', 'A B+ tree index, ARC buffer pool manager, and query optimizer for a relational database in C++.'],
  ['PoleSwapper', 'Marketplace', 'As a pole vaulter, I saw a very specific problem: finding the right pole. This is a marketplace for buying and selling vaulting equipment.', 'https://github.com/joonhoswe/poleswap'],
  ['SteerSafe', 'Mobile app', 'A driving app that turns staying off your phone into a game.', 'https://github.com/joonhoswe/SteerSafe'],
];

function StudyPicker() {
  return <nav className="picker" aria-label="Compare design studies">
    <a className="picker-title" href="./compare.html">Compare all <span>/</span></a>
    {studies.map(([id, name], i) => <a key={id} href={`?study=${id}`} aria-current={study === id ? 'page' : undefined}>
      <small>{number(i + 1)}</small> {name}
    </a>)}
  </nav>;
}

function Mark({ type }) {
  const contact = type === 'contact';
  return <svg className={`mark ${type}`} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    {contact ? Array.from({ length: 32 }, (_, i) =>
      <path key={i} d={i % 4 === 0 ? 'M50 4V36' : 'M50 4V22'} transform={`rotate(${i * 11.25} 50 50)`} stroke="currentColor" strokeWidth={i % 4 === 0 ? 2 : 1}/>)
      : Array.from({ length: type === 'seal' ? 8 : 13 }, (_, i) =>
        <ellipse key={i} cx="50" cy="50" rx="45" ry={type === 'seal' ? 14 : 21} transform={`rotate(${i * (type === 'seal' ? 22.5 : 180 / 13)} 50 50)`} stroke="currentColor" strokeWidth={type === 'seal' ? 1.4 : 0.6}/>)}
  </svg>;
}

function SiteNav() {
  return <nav className="site-nav" aria-label="Sections">
    {sections.map(({id, label, href}) => <a key={id} href={href || `#${id}`}>{label}</a>)}
  </nav>;
}

function ContactHero() {
  return <>
    <header className="mast"><span className="meta"><b>JO / Personal archive</b></span><SiteNav/></header>
    <section className="contact-intro" aria-label="About">
      <h1>Jonathan Oh<span>.</span></h1>
      <div className="contact-grid">
        <figure className="film">
          <div className="film-photos"><img src={goKart} alt="Jonathan riding the go-kart he built"/><img src={portrait} alt="Portrait of Jonathan"/></div>
          <figcaption className="meta"><span>01 / The garden-wagon go-kart</span><span>02 / J.O.</span></figcaption>
        </figure>
        <div className="contact-copy"><div className="meta"><Mark type="contact"/> Behind the frames</div>
          <p>My first set of wheels was my parents’ garden wagon. <em>I gave it an engine.</em></p>
          <p>These days I build software and study systems at Carnegie Mellon. I still like figuring out how things work.</p>
        </div>
      </div>
    </section>
  </>;
}

function LetterRail() {
  return <aside className="rail">
    <div className="rail-id"><div className="cameo"><img src={portrait} alt="Jonathan Oh"/></div><div><b>Jonathan Oh</b><span className="meta">Pittsburgh, PA</span></div></div>
    <SiteNav/><div className="rail-end meta"><Mark type="seal"/> Personal correspondence</div>
  </aside>;
}
function LetterHero() {
  return <section className="letter-intro" aria-label="About">
    <div className="letter-heading meta"><span>A note from Jonathan</span><span>Nº 01</span></div>
    <h1>Hi there<span>,</span></h1>
    <p>I’m Jonathan. I study systems at Carnegie Mellon, and I like the parts of software you don’t usually see.</p>
    <p>Away from the keyboard, I’m usually lifting, trying a recipe, or looking for a good meal with friends.</p>
    <div className="signature">Jonathan Oh</div>
  </section>;
}

function Heading({ n, children, note }) {
  return <div className="section-head"><span className="meta sec-no">{number(n)}</span><h2>{children}</h2><span className="meta sec-note">{note}</span></div>;
}
function Experience() {
  return <section id="work"><Heading n={1} note="Chronological">Experience</Heading>
    {work.map(([date, company, role, city, description]) => <details className="entry job" key={company}><summary>
      <span className="meta date">{date}</span><b>{company}</b><span className="role">{role}</span><span className="toggle" aria-hidden="true"/>
    </summary><p>{description} · {city}</p></details>)}
  </section>;
}
function ProjectArt({ i }) {
  if (i === 1) return <img className="vault-art" src={poleVault} alt="Pole vault in progress"/>;
  return <svg viewBox="0 0 300 120" className="diagram" aria-hidden="true">
    {i === 0 ? <g stroke="currentColor" fill="none" strokeWidth="1.2">
      <path d="M150 31V45 M70 58V45H230V58 M70 70V83 M35 93V83H105V93 M230 70V83 M195 93V83H265V93"/>
      {[[150,24],[70,64],[230,64],[35,99],[105,99],[195,99],[265,99]].map(([x,y])=><g key={`${x}-${y}`}><rect x={x-18} y={y-6} width="36" height="12"/><path d={`M${x} ${y-6}v12`}/></g>)}
    </g> : <g fill="none" stroke="currentColor">{Array.from({ length: 11 }, (_, n) =>
      <path key={n} d={`M${30+n*22} 132 C${80+n*13} 70,${220+n*4} 64,${173+n*3} -10`} strokeWidth={n%5 === 0 ? 2.4 : 0.8}/>)}</g>}
  </svg>;
}
function Projects() {
  return <section id="projects"><Heading n={2} note="Three selections">Projects</Heading><div className="project-list">
    {projects.map(([name, tag, body, link], i) => <div className="project" key={name}>
      {index === 1 && <div className="project-art"><ProjectArt i={i}/></div>}
      <span className="meta">P.{number(i+1)} / {tag}</span>
      <h3>{name}</h3><p>{body}</p>
      {link && <a className="repo" href={link}>View repository ↗</a>}
    </div>)}
  </div></section>;
}
function Blog() {
  return <section id="blog"><Heading n={3} note="Personal writing">Blog</Heading>
    {blogs.map(post => <details className="post entry" key={post.id}><summary><span className="meta">{post.date}</span><h3>{post.title}</h3><span className="toggle" aria-hidden="true"/></summary>
      <article>{post.content.map((block, i) => typeof block === 'string' ? <p key={i}>{block}</p> :
        <figure key={i}><img src={block.src} alt={block.alt} loading="lazy"/><figcaption>{block.caption}</figcaption></figure>)}</article>
    </details>)}
  </section>;
}
Mark.propTypes = { type: PropTypes.string.isRequired };
Heading.propTypes = { n: PropTypes.number.isRequired, children: PropTypes.node.isRequired, note: PropTypes.string.isRequired };
ProjectArt.propTypes = { i: PropTypes.number.isRequired };

const sections = [
  { id: 'work', label: 'Experience', Component: Experience },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'blog', label: 'Blog', Component: Blog },
];

export default function App() {
  if (isField) return <Home/>;
  return <>{!params.has('mini') && <StudyPicker/>}<div className={`paper ${study}`}><div className="page">
    {index === 2 && <LetterRail/>}
    <main>
      {index === 1 ? <ContactHero/> : <LetterHero/>}
      <div className="sections">{sections.map(({id, Component}) => <Component key={id}/>)}</div>
      <footer className="meta"><span>Jonathan Oh</span><a href="#root">Back to top ↑</a></footer>
    </main>
  </div></div></>;
}
