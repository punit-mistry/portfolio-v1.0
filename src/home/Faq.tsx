import { FAQS } from '@/data/faqs';

export function Faq() {
  return (
    <section id="faq" className="faq wrap" data-c="Faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="h-mid">Before you <em>ask</em></h2>
      <div className="faq-list">
        {FAQS.map((f) => (
          <details key={f.q} name="faq">
            <summary>{f.q}<i aria-hidden="true" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
