import React, { useEffect, useState } from 'react';
import siteContent from '../../data/site_content.json';
import { calculateCartTotals } from '../domain/cartLogic.js';
import { bakeryRepository } from '../data/bakeryRepository.js';
import { SafeImage } from '../components/ui/SafeImage.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';

export function CartScreen({
  mode = 'cart',
  cart,
  customer,
  storeStatus,
  orderNotes,
  onUpdateOrderNotes,
  onUpdateQty,
  onRemoveItem,
  onGoCheckout,
  onOrderPlaced,
  onBrowseMenu,
  onShowToast,
}) {
  const [selectedSlotId, setSelectedSlotId] = useState(storeStatus.slots[0]?.id || '');
  const [contactName, setContactName] = useState(
    customer?.signedIn && customer.name !== 'Customer' ? customer.name : ''
  );
  const [contactPhone, setContactPhone] = useState(customer?.phone || '');
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (storeStatus.slots.length > 0 && !storeStatus.slots.some((s) => s.id === selectedSlotId)) {
      setSelectedSlotId(storeStatus.slots[0].id);
    }
  }, [storeStatus.slots, selectedSlotId]);

  const totals = calculateCartTotals(cart);
  const { address } = siteContent.home.footer;
  const shippingPolicy = siteContent.policies.shippingPolicy.bodyText;

  const handlePlaceOrder = async () => {
    if (!storeStatus.isOpen || storeStatus.slots.length === 0) {
      onShowToast(storeStatus.nextPickupText, 'schedule');
      return;
    }
    if (!contactName.trim() || !contactPhone.trim()) {
      onShowToast('Name and phone required for pickup', 'person');
      return;
    }
    const chosenSlot = storeStatus.slots.find((s) => s.id === selectedSlotId) || storeStatus.slots[0];
    setPlacing(true);
    try {
      const checkoutRes = await bakeryRepository.createPickupCheckout({
        items: cart,
        note: orderNotes,
        pickupSlot: chosenSlot.label,
        contact: { name: contactName.trim(), phone: contactPhone.trim() },
      });

      const orderCode = `YH-${Math.floor(1000 + Math.random() * 8999)}`;
      onOrderPlaced({
        id: orderCode,
        code: orderCode,
        pickupSlot: `Today · ${chosenSlot.label}`,
        subtotal: totals.subtotal,
        notes: orderNotes,
        checkoutUrl: checkoutRes.checkoutUrl,
        items: cart,
      });
    } finally {
      setPlacing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="px-4 py-12 flex flex-col items-center justify-center text-center gap-3">
        <div className="w-20 h-20 rounded-full bg-primary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-[36px] text-primary" aria-hidden="true">
            shopping_bag
          </span>
        </div>
        <h2 className="text-xl font-extrabold text-ink">Your Cart is Empty</h2>
        <Button onClick={onBrowseMenu} className="mt-2">
          Cheesecakes &amp; Menu
        </Button>
      </div>
    );
  }

  if (mode === 'checkout') {
    return (
      <>
        <div className="px-4 py-2 flex flex-col gap-4">
          <div className="rounded-xl bg-surface-low p-3.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-ink">{address.name}</span>
              <Badge tone={storeStatus.isOpen ? 'success' : 'tertiary'} dot={storeStatus.isOpen}>
                {storeStatus.shortStatus}
              </Badge>
            </div>
            <p className="text-xs text-muted leading-relaxed">{shippingPolicy}</p>
            {!storeStatus.isOpen && (
              <p className="text-xs font-extrabold text-tertiary pt-1">
                {storeStatus.nextPickupText}
              </p>
            )}
          </div>

          <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2.5">
            <h2 className="text-sm font-extrabold text-ink">Pickup Time</h2>
            {storeStatus.slots.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {storeStatus.slots.slice(0, 9).map((slot) => {
                  const active = slot.id === selectedSlotId;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      className={`min-h-[44px] px-2 rounded-xl text-xs font-bold border tabular-nums ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-low text-ink border-border'
                      }`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-muted">{storeStatus.nextPickupText}</p>
            )}
          </section>

          <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-3">
            <h2 className="text-sm font-extrabold text-ink">Contact</h2>
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Full Name"
              aria-label="Full Name"
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-low border border-border text-sm text-ink placeholder:text-muted"
            />
            <input
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="Phone"
              aria-label="Phone"
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-low border border-border text-sm text-ink placeholder:text-muted"
            />
          </section>

          <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-1.5 text-xs">
            <div className="flex justify-between text-sm font-extrabold">
              <span className="text-ink">Subtotal</span>
              <span className="text-tertiary tabular-nums">${totals.subtotal.toFixed(2)}</span>
            </div>
            <p className="text-[11px] text-muted">
              Shipping, taxes, and discount codes are calculated at checkout
            </p>
          </section>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-sm border-t border-border px-4 py-3">
          <Button
            size="lg"
            fullWidth
            disabled={!storeStatus.isOpen || placing}
            onClick={handlePlaceOrder}
          >
            <span>
              {!storeStatus.isOpen
                ? storeStatus.nextPickupText
                : placing
                ? 'Confirming...'
                : `Check Out · $${totals.subtotal.toFixed(2)}`}
            </span>
          </Button>
        </div>
      </>
    );
  }

  return (
    <div className="px-4 py-2 flex flex-col gap-3.5">
      <div className="rounded-xl bg-primary-container px-4 py-2.5 text-xs font-bold text-on-primary-container leading-snug">
        {shippingPolicy}
      </div>

      <section className="flex flex-col gap-2.5">
        {cart.map((item) => (
          <article
            key={item.id}
            className="rounded-xl bg-surface p-3 shadow-card flex items-center gap-2.5"
          >
            {item.image && (
              <SafeImage
                src={item.image}
                alt={item.title}
                className="w-16 h-16 rounded-md object-cover shrink-0"
              />
            )}
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-extrabold text-ink truncate">{item.title}</h2>
              <p className="text-xs text-muted truncate">{item.variantLabel}</p>
              <span className="text-sm font-extrabold text-tertiary tabular-nums">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label={item.quantity === 1 ? `Remove ${item.title}` : 'Decrease quantity'}
                onClick={() =>
                  item.quantity === 1 ? onRemoveItem(item.id) : onUpdateQty(item.id, -1)
                }
                className="w-9 h-9 rounded-full bg-surface-low text-muted flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {item.quantity === 1 ? 'delete' : 'remove'}
                </span>
              </button>
              <span className="text-sm font-extrabold tabular-nums w-5 text-center">
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => onUpdateQty(item.id, 1)}
                className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold"
              >
                +
              </button>
            </div>
          </article>
        ))}
      </section>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-bold text-ink">Add order notes</span>
        <input
          type="text"
          value={orderNotes}
          onChange={(e) => onUpdateOrderNotes(e.target.value)}
          placeholder="Leave a note about your order"
          className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface border border-border text-sm text-ink placeholder:text-muted"
        />
      </label>

      <section className="rounded-xl bg-surface p-4 shadow-card flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted font-semibold">Subtotal</span>
          <span className="text-lg font-extrabold text-ink tabular-nums">
            ${totals.subtotal.toFixed(2)}
          </span>
        </div>
        <p className="text-[11px] text-muted">
          Shipping, taxes, and discount codes are calculated at checkout
        </p>

        <Button
          size="lg"
          fullWidth
          disabled={!storeStatus.isOpen}
          onClick={onGoCheckout}
        >
          <span>
            {storeStatus.isOpen
              ? `Check Out · $${totals.subtotal.toFixed(2)}`
              : storeStatus.nextPickupText}
          </span>
        </Button>
      </section>
    </div>
  );
}
