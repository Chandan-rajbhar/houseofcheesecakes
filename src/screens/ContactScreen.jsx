import React from 'react';
import siteContent from '../../data/site_content.json';

export function ContactScreen() {
  const { address, phone, phoneHref, storeHours, socialLinks } = siteContent.home.footer;
  const { salesEmail, supportEmail } = siteContent.pages.contact;

  return (
    <div className="px-4 py-2 flex flex-col gap-3.5">
      <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-3">
        <div>
          <h2 className="text-base font-extrabold text-ink">{address.name}</h2>
          <p className="text-xs text-muted mt-0.5">
            {address.street} {address.cityStateZip}
          </p>
          <p className="text-xs text-muted mt-0.5">Phone: {phone}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-primary-container text-on-primary-container text-xs font-bold"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">call</span>
            <span>{phone}</span>
          </a>
          {address.mapsUrl && (
            <a
              href={address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-primary text-on-primary text-xs font-bold"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">directions</span>
              <span>Directions</span>
            </a>
          )}
        </div>
      </section>

      <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2">
        <h3 className="text-sm font-extrabold text-ink">Store Hours</h3>
        {storeHours.map((line) => (
          <p key={line} className="text-xs font-semibold text-ink">
            {line}
          </p>
        ))}
      </section>

      <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2.5">
        <h3 className="text-sm font-extrabold text-ink">Email</h3>
        <div className="text-xs">
          <p className="font-bold text-muted">Sales Inquiries</p>
          <a href={`mailto:${salesEmail}`} className="font-extrabold text-primary">
            {salesEmail}
          </a>
        </div>
        <div className="text-xs">
          <p className="font-bold text-muted">Technical Assistance</p>
          <a href={`mailto:${supportEmail}`} className="font-extrabold text-primary">
            {supportEmail}
          </a>
        </div>
      </section>

      <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2.5">
        <h3 className="text-sm font-extrabold text-ink">Social</h3>
        <div className="flex flex-wrap gap-2">
          {socialLinks.map((soc) => (
            <a
              key={soc.label}
              href={soc.href}
              target="_blank"
              rel="noreferrer"
              className="px-4 min-h-[40px] inline-flex items-center rounded-full bg-surface-low border border-border text-xs font-bold text-ink"
            >
              {soc.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
