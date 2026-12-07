import { useId } from 'react';
import PropTypes from 'prop-types';
import metaWordmark from './media/meta-wordmark.svg';
import whatsappMark from './media/whatsapp-mark.svg';
import awsMark from './media/aws-mark.png';
import wellsFargoMark from './media/wells-fargo-mark.png';
import jjMark from './media/jj-mark.png';
import cmuWordmark from './media/cmu-wordmark.png';

function MetaBrand() {
  return <div className="career-brands"><img className="mark-meta" src={metaWordmark} alt="Meta"/></div>;
}

export default function CareerStrip({ teamLabels = false }) {
  const past = useId();
  return <div className="career-strip">
    <div className="career-group">
      <h3 className="meta">Now</h3>
      <div className="career-credit">
        <MetaBrand/>
        {teamLabels && <span className="career-caption">Instagram</span>}
      </div>
    </div>
    <div className="career-group">
      <h3 className="meta" id={past}>Internships</h3>
      <ul className="career-internships" aria-labelledby={past}>
        <li><div className="career-brands"><img className="mark-aws" src={awsMark} alt="AWS"/></div></li>
        <li className="career-credit">
          {teamLabels ? <MetaBrand/> : <div className="career-brands"><img className="mark-whatsapp" src={whatsappMark} alt="WhatsApp"/></div>}
          <span className="career-caption">{teamLabels ? 'WhatsApp' : 'at Meta'}</span>
        </li>
        <li><div className="career-brands"><img className="mark-wells" src={wellsFargoMark} alt="Wells Fargo"/></div></li>
        <li><div className="career-brands"><img className="mark-jj" src={jjMark} alt="Johnson &amp; Johnson"/></div></li>
      </ul>
    </div>
    <div className="career-group">
      <h3 className="meta">Education</h3>
      <div className="career-brands"><img className="mark-cmu" src={cmuWordmark} alt="Carnegie Mellon University"/></div>
    </div>
  </div>;
}
CareerStrip.propTypes = { teamLabels: PropTypes.bool };
