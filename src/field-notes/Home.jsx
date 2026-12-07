import { useState } from 'react';
import vaultClip from './media/pole-vaulting.mp4';
import tennisClip from './media/table-tennis.mp4';
import vaultPoster from './media/pole-vaulting.jpg';
import tennisPoster from './media/table-tennis.jpg';
import metaMark from './media/meta-mark.png';
import awsMark from './media/aws-mark.png';
import wellsFargoMark from './media/wells-fargo-mark.png';
import jjMark from './media/jj-mark.png';
import SportPreview from './SportPreview';
import { RecentWriting } from './Writing';

function SiteNav() {
  return <nav className="site-nav" aria-label="Pages">
    <a href="./" aria-current="page">Home</a><a href="./writing/">Writing</a>
  </nav>;
}

function Orbit() {
  return <svg className="mark orbit" viewBox="0 0 100 100" fill="none" aria-hidden="true">
    {Array.from({ length: 13 }, (_, i) =>
      <ellipse key={i} cx="50" cy="50" rx="45" ry="21" transform={`rotate(${i * 180 / 13} 50 50)`} stroke="currentColor" strokeWidth=".6"/>
    )}
  </svg>;
}

function FieldHero() {
  const [active, setActive] = useState(null);
  return <>
    <header className="mast"><SiteNav/></header>
    <section className="field-intro" aria-label="About">
      <h1>Hi, I&apos;m Jonathan :)</h1>
      <p className="intro-copy">I&apos;m living out my dream as a Software Engineer at Meta, building Instagram in New York City.</p>
      <Orbit/>
      <div className="bio-body">
        <p>My love for building began with a red notebook filled with childhood inventions: a phone case that would hover upon being dropped, Touch ID for the Mac (the very day the iPhone 5s came out!), and dozens more. My father, a software engineer himself, introduced me to code and, with it, a means of bringing those pages to life.</p>
        <p>I&apos;ve since built database systems at Carnegie Mellon, written software for surgical robots, and engineered cloud infrastructure for a bank. It was during my time building WhatsApp at Meta that my curiosity began to extend beyond the intricacies of software to the intricacies of the people using it.</p>
        <p>Having spent much of my life competing, from <SportPreview label="pole vaulting" src={vaultClip} poster={vaultPoster} active={active} setActive={setActive}/> to <SportPreview label="table tennis" src={tennisClip} poster={tennisPoster} active={active} setActive={setActive}/>, I&apos;ve found a new arena in consumer technology. I love its fierce competition, the intersection of engineering, human psychology, and taste, and the meticulous deliberation over seemingly inconsequential design decisions.</p>
        <p>As the barriers to building software disappear, I find myself increasingly drawn to the more human questions of building: what people want, what they have yet to imagine, and what makes a product worthy of a place in their everyday lives.</p>
      </div>
    </section>
  </>;
}

function Experience() {
  return <section id="work" aria-label="Experience" className="employers">
    <h2>Currently</h2>
    <div className="current-job">
      <div className="meta-brand"><img src={metaMark} alt=""/><span>Meta</span></div>
      <div className="current-title">Software Engineer<span>Instagram</span></div>
    </div>
    <h2>Previously</h2>
    <ul className="past-employers">
      <li><img src={awsMark} alt="AWS"/></li>
      <li><img src={wellsFargoMark} alt="Wells Fargo"/></li>
      <li><img src={jjMark} alt="Johnson &amp; Johnson"/></li>
    </ul>
  </section>;
}

export default function Home() {
  return <div className="paper field-notes"><main className="page">
    <FieldHero/>
    <div className="sections">
      <Experience/>
      {/* <Projects/> — kept off the homepage for now. */}
      <RecentWriting/>
    </div>
    <footer className="meta"><a href="#root">Back to top ↑</a></footer>
  </main></div>;
}
