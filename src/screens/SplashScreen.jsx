import React, { useState } from 'react';
import siteContent from '../../data/site_content.json';
import { SafeImage } from '../components/ui/SafeImage.jsx';
import { Button } from '../components/ui/Button.jsx';

export function SplashScreen({ customer, onLoginAndEnter, onContinue }) {
  const { header, hero, footer } = siteContent.home;
  const [showSignIn, setShowSignIn] = useState(false);
  const [name, setName] = useState(customer?.name === 'Customer' ? '' : customer?.name || '');
  const [email, setEmail] = useState(customer?.email || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLoginAndEnter({
      signedIn: true,
      name: name.trim() || 'Customer',
      email: email.trim(),
      phone: customer?.phone || '',
    });
  };

  return (
    <div className="h-full w-full flex flex-col justify-between px-6 py-8 bg-gradient-to-b from-hero/35 via-primary-container/60 to-bg text-ink overflow-y-auto no-scrollbar">
      {/* Top Location Pill */}
      <div className="flex justify-center pt-1">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface text-ink shadow-card text-xs font-bold">
          <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
            storefront
          </span>
          <span>
            {footer.address.street} {footer.address.cityStateZip}
          </span>
        </span>
      </div>

      {/* Center Brand Welcome */}
      <div className="flex flex-col items-center text-center gap-4 my-auto py-4">
        <div className="w-36 h-36 rounded-2xl bg-surface p-3 shadow-nav flex items-center justify-center overflow-hidden">
          <SafeImage
            src={header.logoLocalImage}
            alt={footer.address.name}
            loading="eager"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <h1 className="text-2xl font-extrabold text-ink leading-tight">
            {footer.address.name}
          </h1>
          <p className="text-sm font-bold text-muted max-w-[280px]">{hero.heading}</p>
        </div>

        <div className="w-full max-w-[310px] rounded-xl overflow-hidden shadow-card bg-surface">
          <SafeImage
            src={hero.localImage}
            alt={hero.heading}
            loading="eager"
            className="w-full h-28 object-cover"
          />
        </div>
      </div>

      {/* Footer Login / Enter Actions */}
      {showSignIn ? (
        <form
          onSubmit={handleSubmit}
          className="w-full rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2.5"
        >
          <p className="text-xs font-extrabold text-ink">Customer Sign In</p>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            aria-label="Full Name"
            className="w-full min-h-[42px] px-3.5 rounded-xl bg-surface-low border border-border text-xs text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            aria-label="Email"
            className="w-full min-h-[42px] px-3.5 rounded-xl bg-surface-low border border-border text-xs text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <Button variant="outline" size="md" onClick={() => setShowSignIn(false)}>
              Back
            </Button>
            <Button type="submit" size="md">
              Sign In
            </Button>
          </div>
        </form>
      ) : (
        <div className="w-full flex flex-col gap-2.5">
          <Button size="lg" fullWidth onClick={onContinue}>
            <span>
              {customer?.signedIn ? `Continue as ${customer.name}` : 'Explore Menu'}
            </span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </Button>
          <Button variant="outline" size="md" fullWidth onClick={() => setShowSignIn(true)}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              person
            </span>
            <span>{customer?.signedIn ? 'Switch Customer Account' : 'Customer Sign In'}</span>
          </Button>
        </div>
      )}
    </div>
  );
}
