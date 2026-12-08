import React from 'react';
import siteContent from '../../data/site_content.json';
import { SafeImage } from '../components/ui/SafeImage.jsx';

export function NewsScreen() {
  const { title, articles } = siteContent.blog;

  return (
    <div className="px-4 py-2 flex flex-col gap-3">
      {title && <h2 className="text-base font-extrabold text-ink">{title}</h2>}

      {articles.map((art) => {
        const primaryLink = art.externalLinks?.[0];
        return (
          <article key={art.slug} className="rounded-xl bg-surface p-3 shadow-card flex gap-3">
            {art.localThumbnail && (
              <SafeImage
                src={art.localThumbnail}
                alt={art.headline}
                className="w-20 h-20 rounded-md object-cover shrink-0"
              />
            )}
            <div className="flex-1 min-w-0 flex flex-col justify-between gap-1">
              <div>
                {art.date && <p className="text-[11px] font-bold text-muted">{art.date}</p>}
                <h3 className="text-xs font-extrabold text-ink leading-snug line-clamp-3">
                  {art.headline}
                </h3>
              </div>

              {primaryLink ? (
                <a
                  href={primaryLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-extrabold text-primary inline-flex items-center gap-1"
                >
                  <span>{primaryLink.label}</span>
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              ) : (
                <a
                  href={art.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-extrabold text-primary inline-flex items-center gap-1"
                >
                  <span>View</span>
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
