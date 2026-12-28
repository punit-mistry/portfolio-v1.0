import { useRef, useState, type FormEvent } from 'react';
import { SITE, SOCIALS, whatsapp } from '@/data/site';
import { useGsap, type GsapKit } from '@/lib/gsap';
import { isMotionReduced } from '@/lib/prefs';
import { computePose, REST } from '@/mark/pose';
import { createSvgPainter } from '@/mark/svg-renderer';
import { SculptureSvg } from './SculptureSvg';
import { Arrow, CopyButton, MagneticButton, Roll, TextReveal } from './ui-bits';

const HELLO = 'Hey Punit, I just saw your portfolio and really liked your work! I\'d love to discuss a project with you.';

const setup = ({ gsap }: GsapKit, root: HTMLElement) => {
  const group = root.querySelector<SVGGElement>('.sculpture g');
  if (!group) return;
  const paint = createSvgPainter(group);
  const s = { k: 1 };
  const draw = () => paint(computePose({ ...REST, scatter: s.k, tx: s.k * 2 }));
  gsap.to(s, { k: 0, ease: 'power2.out', onUpdate: draw, scrollTrigger: { trigger: root.querySelector('.ending-mark'), start: 'top 100%', end: 'bottom 70%', scrub: 0.6 } });
  draw();
  return () => paint(computePose(REST));
};

type Status = { kind: 'idle' } | { kind: 'sent' | 'blocked'; url: string };

function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const url = whatsapp(`*New Contact Form Submission*\n\n*Name:* ${d.get('name')}\n*Email:* ${d.get('email')}\n*Message:* ${d.get('message')}`);
    // No "noopener" here: it makes window.open return null, which would hide a blocked popup.
    const win = window.open(url, '_blank');
    if (!win) return setStatus({ kind: 'blocked', url });
    win.opener = null;
    setStatus({ kind: 'sent', url });
    form.reset();
  };
  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Your name<input name="name" type="text" autoComplete="name" required /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
      <label>What are you building?<textarea name="message" rows={4} required /></label>
      <button type="submit" className="btn btn-primary"><Roll>Continue in WhatsApp</Roll> <Arrow dir="out" /></button>
      <p role="status" className="form-note">
        {status.kind === 'idle' && 'Opens WhatsApp with your message filled in. Nothing is stored on this site.'}
        {status.kind === 'sent' && 'WhatsApp is open in a new tab. Press send there and I’ll get it.'}
        {status.kind === 'blocked' && <>Your browser blocked the new tab. <a href={status.url} target="_blank" rel="noopener noreferrer">Open WhatsApp yourself</a>.</>}
      </p>
    </form>
  );
}

export function Ending({ onHood }: { onHood: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, setup);
  return (
    <footer ref={ref} className="ending" data-c="Ending">
      <section id="contact" className="wrap contact" aria-labelledby="contact-title">
        <TextReveal id="contact-title" className="h-huge" lines={['Let’s build', 'something.']} />
        <div className="contact-grid">
          <div className="contact-say">
            <p>I’m open to freelance work, collaborations and full-time roles. A rough idea is enough to start.</p>
            <a href={`mailto:${SITE.email}`} className="contact-mail">{SITE.email}</a>
            <div className="contact-quick">
              <MagneticButton><CopyButton text={SITE.email} label="Copy email" className="btn" /></MagneticButton>
              <a href={whatsapp(HELLO)} className="btn" target="_blank" rel="noopener noreferrer"><Roll>Message on WhatsApp</Roll></a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <div className="ending-mark"><SculptureSvg id="end-metal" /></div>
      <div className="wrap ending-foot">
        <ul>
          {SOCIALS.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="u-line">{s.label} <Arrow dir="out" /></a></li>)}
          <li><a href={SITE.resume} target="_blank" rel="noopener" className="u-line">Résumé</a></li>
          <li><a href="/feed.xml" className="u-line">RSS</a></li>
        </ul>
        <p>© {new Date().getFullYear()} Punit Mistry. Designed and built in {SITE.location}.</p>
        <div className="ending-tools">
          <button type="button" className="u-line" onClick={onHood}>Under the hood</button>
          <button type="button" className="u-line" onClick={() => scrollTo({ top: 0, behavior: isMotionReduced() ? 'instant' : 'smooth' })}>Back to top <Arrow dir="up" /></button>
        </div>
      </div>
    </footer>
  );
}
