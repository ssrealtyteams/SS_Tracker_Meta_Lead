import type { Faq } from '../data/products';

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="st-card group p-4">
          <summary className="cursor-pointer list-none font-bold">{f.q}</summary>
          <p className="mt-2 text-sm leading-relaxed text-[var(--st-muted)]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqJsonLd = (items: Faq[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
