import React, { useState } from 'react';
import siteContent from '../../data/site_content.json';

export function PoliciesScreen({ initialPolicy = 'refundPolicy' }) {
  const { policies } = siteContent;
  const list = [
    { id: 'refundPolicy', data: policies.refundPolicy },
    { id: 'shippingPolicy', data: policies.shippingPolicy },
    { id: 'privacyPolicy', data: policies.privacyPolicy },
    { id: 'termsOfService', data: policies.termsOfService },
  ];

  const [selectedId, setSelectedId] = useState(initialPolicy);
  const current = list.find((p) => p.id === selectedId)?.data || policies.refundPolicy;

  return (
    <div className="px-4 py-2 flex flex-col gap-3.5">
      <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-px-4">
        {list.map((p) => {
          const active = p.id === selectedId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`snap-start snap-always min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface border border-border text-muted hover:text-ink'
              }`}
            >
              {p.data.title}
            </button>
          );
        })}
      </div>

      <article className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2">
        <h2 className="text-base font-extrabold text-ink">{current.title}</h2>
        <p className="text-xs text-muted leading-relaxed whitespace-pre-line">
          {current.bodyText}
        </p>
      </article>
    </div>
  );
}
