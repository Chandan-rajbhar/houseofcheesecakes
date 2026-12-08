import React, { useState } from 'react';
import siteContent from '../../data/site_content.json';
import { BRAND_CONFIG } from '../config.js';
import { SafeImage } from '../components/ui/SafeImage.jsx';
import { Badge } from '../components/ui/Badge.jsx';

export function MoreScreen({
  customer,
  onOpenAuth,
  onReplaySplash,
  theme,
  onChangeTheme,
  hoursOverride,
  onChangeHoursOverride,
  ordersCount,
  onNavigate,
  onShowToast,
}) {
  const { socialSection, footer } = siteContent.home;
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterEmail('');
    onShowToast(footer.newsletter.description, 'mail');
  };

  const links = [
    { id: 'our-story', title: siteContent.pages.ourStory.title, icon: 'auto_stories' },
    { id: 'news', title: siteContent.home.inTheNews.heading, icon: 'newspaper' },
    { id: 'contact', title: siteContent.pages.contact.title, icon: 'storefront' },
    { id: 'policies', title: 'Policies', icon: 'policy' },
    ...(ordersCount > 0
      ? [{ id: 'orders', title: `Orders (${ordersCount})`, icon: 'receipt_long' }]
      : []),
  ];

  return (
    <div className="px-4 py-2 flex flex-col gap-4">
      {/* Customer Login Status Card */}
      <section className="rounded-xl bg-surface p-4 shadow-card flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-full bg-primary-container text-primary flex items-center justify-center font-extrabold text-base shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              person
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-extrabold text-ink truncate">
                {customer?.signedIn ? customer.name : 'Guest'}
              </h2>
              <Badge tone={customer?.signedIn ? 'success' : 'neutral'} dot={customer?.signedIn}>
                {customer?.signedIn ? 'Logged in' : 'Signed out'}
              </Badge>
            </div>
            {customer?.email && (
              <p className="text-xs text-muted truncate mt-0.5">{customer.email}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenAuth}
          className="min-h-[38px] px-3.5 rounded-full bg-primary-container text-on-primary-container text-xs font-bold shrink-0"
        >
          {customer?.signedIn ? 'Account' : 'Sign In'}
        </button>
      </section>

      {/* Brand Summary */}
      <section className="rounded-xl bg-surface p-4 shadow-card flex items-center gap-3">
        <SafeImage
          src={siteContent.home.header.logoLocalImage}
          alt={footer.address.name}
          className="h-12 w-auto object-contain rounded-md shrink-0"
        />
        <div className="min-w-0">
          <h2 className="text-sm font-extrabold text-ink truncate">{footer.address.name}</h2>
          <p className="text-xs text-muted truncate">
            {footer.address.street} {footer.address.cityStateZip}
          </p>
          <p className="text-xs font-bold text-primary">{footer.phone}</p>
        </div>
      </section>

      {/* Site Pages */}
      <section className="rounded-xl bg-surface shadow-card overflow-hidden border border-border/50">
        {links.map((link, idx) => (
          <button
            key={link.id}
            type="button"
            onClick={() => onNavigate(link.id)}
            className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-surface-low ${
              idx !== links.length - 1 ? 'border-b border-border/50' : ''
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-full bg-primary-container/70 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                  {link.icon}
                </span>
              </span>
              <span className="text-sm font-extrabold text-ink truncate">{link.title}</span>
            </div>
            <span className="material-symbols-outlined text-[18px] text-muted" aria-hidden="true">
              chevron_right
            </span>
          </button>
        ))}
      </section>

      {/* Light / Dark Appearance */}
      <section className="rounded-xl bg-surface p-4 shadow-card flex items-center justify-between gap-3">
        <span className="text-xs font-extrabold text-ink">Appearance</span>
        <div className="flex gap-2">
          {BRAND_CONFIG.themePresets.map((preset) => {
            const active = theme === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChangeTheme(preset.id)}
                className={`min-h-[36px] px-4 rounded-full text-xs font-bold border ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-low text-ink border-border'
                }`}
              >
                {preset.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Store Hours Preview Mode */}
      <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2">
        <span className="text-xs font-extrabold text-ink">Store Hours</span>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'auto', label: 'Live NJ' },
            { id: 'force-open', label: 'Open' },
            { id: 'force-closed', label: 'Closed' },
          ].map((opt) => {
            const active = hoursOverride === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeHoursOverride(opt.id)}
                className={`min-h-[38px] px-2 rounded-xl text-[11px] font-bold border ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-low text-ink border-border'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={onReplaySplash}
        className="w-full min-h-[42px] rounded-xl bg-surface border border-border text-xs font-bold text-ink"
      >
        View Welcome Screen
      </button>

      {/* Connect with us & Newsletter */}
      <section className="flex flex-col gap-3">
        <div className="rounded-xl bg-surface-low p-4 flex flex-col gap-2.5">
          <p className="text-sm font-extrabold text-ink">{socialSection.heading}</p>
          <div className="flex flex-wrap gap-2">
            {footer.socialLinks.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 min-h-[36px] inline-flex items-center rounded-full bg-surface border border-border text-xs font-bold text-ink"
              >
                {soc.label}
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleNewsletter} className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2">
          <h3 className="text-sm font-extrabold text-ink">{footer.newsletter.heading}</h3>
          <p className="text-xs text-muted">{footer.newsletter.description}</p>
          <div className="flex gap-2 pt-1">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Email"
              aria-label="Email"
              className="flex-1 min-h-[42px] px-3.5 rounded-full bg-surface-low border border-border text-xs text-ink"
            />
            <button
              type="submit"
              className="min-h-[42px] px-5 rounded-full bg-primary text-on-primary text-xs font-bold shrink-0"
            >
              {footer.newsletter.buttonLabel}
            </button>
          </div>
        </form>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="text-center text-[11px] text-muted py-1"
        >
          {footer.address.street} {footer.address.cityStateZip} · {footer.phone}
        </button>
      </section>

      <p className="text-center text-[11px] text-muted">{footer.copyright}</p>
    </div>
  );
}
