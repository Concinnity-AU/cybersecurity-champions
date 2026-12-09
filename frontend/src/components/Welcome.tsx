import { ArrowIcon } from './Icon';
import { PhoneStatusBar } from './Mockup';
import { STRINGS } from '../lib/strings';

/* The example message is the welcome screen's one rich moment: a real-looking
   scam text with its red flags marked in the signature gold highlighter, so
   people see what the challenge asks of them before they start. */
const ExampleMessage = () => (
  <figure className="welcome__preview" aria-label="Example scam text message with three red flags highlighted">
    <div className="device device--phone" aria-hidden="true">
      <PhoneStatusBar time="8:47 AM" />
      <div className="sms__header">
        <span className="sms__back">‹</span>
        <div className="sms__senderwrap">
          <div className="sms__avatar">A</div>
          <div className="sms__sender">AusPost</div>
        </div>
      </div>
      <div className="sms__thread">
        <div className="sms__time">Text Message · Today 8:47 AM</div>
        <div className="sms__bubble">
          <p>
            AusPost: Hi Sam, your parcel for 14 Herries St is on hold (incomplete address). Pay the{' '}
            <mark className="hl">$1.95 redelivery fee</mark> <mark className="hl">within 24hrs</mark> to rebook:{' '}
            <mark className="hl"><span className="msg__link">auspost-redeliver.info/rebook</span></mark>
          </p>
        </div>
      </div>
    </div>
    <figcaption>Every question is a scam Australians really get. This one has three red flags.</figcaption>
  </figure>
);

export const Welcome = ({ onStart }: { onStart: () => void }) => (
  <div className="screen welcome">
    <div className="welcome__hero">
      <p className="welcome__kicker">{STRINGS.welcomeKicker}</p>
      <h1 className="welcome__title">
        Could you be a <span className="hl">Cybersecurity Champion</span>?
      </h1>
      <p className="welcome__body">{STRINGS.welcomeBody}</p>
      <button className="btn btn--primary btn--lg welcome__cta" onClick={onStart}>
        {STRINGS.welcomeCta}
        <ArrowIcon className="btn__icon" />
      </button>
    </div>

    <ExampleMessage />

    <div className="welcome__stats">
      {STRINGS.stats.map((s, i) => (
        <div key={i} className="stat">
          <div className="stat__big">{s.big}</div>
          <div className="stat__label">{s.label}</div>
          {s.sourceUrl && (
            <a className="stat__source" href={s.sourceUrl} target="_blank" rel="noopener noreferrer">
              {s.source}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      ))}
    </div>

    <div className="welcome__formats">
      <h2 className="welcome__formats-title">Four kinds of question</h2>
      <ul className="welcome__formats-list">
        <li><span className="chip chip--purple">Spot it</span> A message lands. Scam or legit?</li>
        <li><span className="chip chip--gold">Pick the stronger</span> Two passwords, side by side</li>
        <li><span className="chip chip--orange">What do you do?</span> A real-life moment, with options</li>
        <li><span className="chip chip--green">Real or AI?</span> Spot the modern impersonation</li>
      </ul>
    </div>
  </div>
);
