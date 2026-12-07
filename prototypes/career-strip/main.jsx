import { createRoot } from 'react-dom/client';
import CareerStrip from '../../src/field-notes/CareerStrip';
import '../../src/field-notes/base.css';
import '../../src/field-notes/field-notes.css';

createRoot(document.getElementById('root')).render(
  <div className="paper field-notes"><main className="page strip-comparison" aria-label="Career strip comparison">
    <section aria-labelledby="product-heading">
      <h2 id="product-heading">A · Product first</h2>
      <CareerStrip/>
    </section>
    <section aria-labelledby="team-heading">
      <h2 id="team-heading">B · Company first</h2>
      <CareerStrip teamLabels/>
    </section>
  </main></div>
);
