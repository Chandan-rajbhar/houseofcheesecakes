import React from 'react';
import siteContent from '../../data/site_content.json';
import { SafeImage } from '../components/ui/SafeImage.jsx';
import { Button } from '../components/ui/Button.jsx';

export function OrdersScreen({ orders, onBrowseMenu }) {
  const { address, phone, phoneHref } = siteContent.home.footer;

  if (!orders.length) {
    return (
      <div className="px-4 py-12 flex flex-col items-center justify-center text-center gap-3">
        <span className="material-symbols-outlined text-[40px] text-primary" aria-hidden="true">
          receipt_long
        </span>
        <h2 className="text-base font-extrabold text-ink">No Orders</h2>
        <Button onClick={onBrowseMenu}>Cheesecakes &amp; Menu</Button>
      </div>
    );
  }

  return (
    <div className="px-4 py-2 flex flex-col gap-3.5">
      {orders.map((ord) => (
        <section key={ord.id} className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-muted">Pickup Code</span>
              <p className="font-mono text-xl font-extrabold text-ink tabular-nums">{ord.code}</p>
            </div>
            <span className="text-xs font-bold text-success">{ord.pickupSlot}</span>
          </div>

          <div className="flex flex-col gap-2">
            {ord.items.map((item) => (
              <div key={item.id} className="flex items-center gap-2.5">
                {item.image && (
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-11 h-11 rounded-md object-cover shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-extrabold text-ink truncate">{item.title}</p>
                  <p className="text-[11px] text-muted">
                    {item.quantity} × {item.variantLabel}
                  </p>
                </div>
                <span className="text-xs font-extrabold text-tertiary tabular-nums">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-border/60 pt-2 flex items-center justify-between text-xs">
            <span className="text-muted font-bold">
              {address.street} {address.cityStateZip}
            </span>
            <a href={phoneHref} className="font-extrabold text-primary">
              {phone}
            </a>
          </div>
        </section>
      ))}
    </div>
  );
}
