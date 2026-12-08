import React from 'react';
import siteContent from '../../data/site_content.json';
import { SafeImage } from '../components/ui/SafeImage.jsx';

export function OurStoryScreen() {
  const { title, localImage, paragraphs } = siteContent.pages.ourStory;

  return (
    <div className="px-4 py-2 flex flex-col gap-4">
      {localImage && (
        <SafeImage
          src={localImage}
          alt={title}
          loading="eager"
          className="w-full h-56 object-cover rounded-xl shadow-card"
        />
      )}

      <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-3">
        <h2 className="text-lg font-extrabold text-ink">{title}</h2>
        {paragraphs.map((p, idx) => (
          <p key={idx} className="text-xs text-muted leading-relaxed whitespace-pre-line">
            {p}
          </p>
        ))}
      </section>
    </div>
  );
}
