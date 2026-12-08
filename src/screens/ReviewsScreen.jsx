import React from 'react';
import siteContent from '../../data/site_content.json';

export function ReviewsScreen() {
  const { items } = siteContent.home.testimonials;

  return (
    <div className="px-4 py-2 flex flex-col gap-3">
      {items.map((rev, idx) => (
        <article
          key={idx}
          className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2"
        >
          <p className="text-xs text-ink leading-relaxed">{rev.quote}</p>
          <span className="text-xs font-extrabold text-muted">
            {rev.author} · {rev.role}
          </span>
        </article>
      ))}
    </div>
  );
}
