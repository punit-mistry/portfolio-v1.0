import { Monogram } from '@/components/Monogram';
import { AnimatedLink } from '@/lib/navigation';

export default function NotFoundPage() {
  return (
    <section className="missing wrap" data-c="NotFound">
      <Monogram className="missing-mark" />
      <h1 className="h-big">A part is <em>missing.</em></h1>
      <p>This address doesn’t lead anywhere. It may have moved, or the link may have a typo.</p>
      <p className="missing-links"><AnimatedLink to="/" className="btn btn-primary">Go home</AnimatedLink> <AnimatedLink to="/#work" className="btn">See the work</AnimatedLink> <AnimatedLink to="/articles" className="btn">Read articles</AnimatedLink></p>
    </section>
  );
}
