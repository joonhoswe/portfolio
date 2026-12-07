import CareerStrip from './CareerStrip';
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
  return <>
    <header className="mast"><SiteNav/></header>
    <section className="field-intro" aria-label="About">
      <h1>Hi, I&apos;m Jonathan :)</h1>
      <p className="intro-copy">I&apos;m living out my dream as a Software Engineer at Meta, building Instagram in New York City.</p>
      <Orbit/>
      <div className="bio-body">
        <p>I studied Information Systems and Computer Science at Carnegie Mellon, where I met some of my closest friends, ate at Mercurio’s too many times to count, and ran my first half-marathon!</p>
        <p>My experiences in computer science have spanned teaching low-level systems, promoting Cursor, leading software clubs, and having fun at hackathons. Somewhere along the way, I realized that I’m most fulfilled when technical depth meets human relevance. Consumer technology embodies that intersection particularly well. I love the competitive consumer product market, the nuance of user behavior, and the degree to which taste and correct judgment can shape the experience of millions.</p>
        <p>As the barriers to building software disappear, I find myself increasingly drawn to the more human questions of building: what people want, what they have yet to imagine, and what makes a product worthy of a place in their everyday lives.</p>
      </div>
    </section>
  </>;
}

export default function Home() {
  return <div className="paper field-notes"><main className="page">
    <FieldHero/>
    <div className="sections">
      <section id="work" aria-label="Experience and education"><CareerStrip teamLabels/></section>
      {/* <Projects/> — kept off the homepage for now. */}
      <RecentWriting/>
    </div>
    <footer className="meta"><a href="#root">Back to top ↑</a></footer>
  </main></div>;
}
