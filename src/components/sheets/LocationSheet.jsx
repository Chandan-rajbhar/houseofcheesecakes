import React from 'react';
import siteContent from '../../../data/site_content.json';
import { BottomSheet } from './BottomSheet.jsx';
import { Button } from '../ui/Button.jsx';
import { Badge } from '../ui/Badge.jsx';

export function LocationSheet({ isOpen, onClose, storeStatus, onNavigateContact }) {
  const { address, phone, phoneHref, storeHours } = siteContent.home.footer;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={address.name}
      subtitle={`${address.street} ${address.cityStateZip}`}
      footer={
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-primary-container text-on-primary-container text-xs font-bold"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">call</span>
            <span>{phone}</span>
          </a>
          <Button
            size="md"
            onClick={() => {
              onClose();
              onNavigateContact();
            }}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">directions</span>
            <span>Directions</span>
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-3.5">
        <div className="rounded-xl bg-surface-low p-3.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-ink">Store Hours</span>
            <Badge tone={storeStatus.isOpen ? 'success' : 'tertiary'} dot={storeStatus.isOpen}>
              {storeStatus.shortStatus}
            </Badge>
          </div>
          <p className="text-xs text-muted leading-relaxed">
            {siteContent.policies.shippingPolicy.bodyText}
          </p>
        </div>

        <div className="rounded-xl border border-border/70 p-3.5 flex flex-col gap-1.5">
          {storeHours.map((line) => (
            <p key={line} className="text-xs font-bold text-ink">
              {line}
            </p>
          ))}
        </div>

        {siteContent.home.announcementBar.messages[1] && (
          <div className="rounded-xl bg-primary-container/70 p-3 text-xs font-bold text-on-primary-container">
            {siteContent.home.announcementBar.messages[1]}
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
