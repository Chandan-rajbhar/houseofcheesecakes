import React, { useEffect, useState } from 'react';
import { BottomSheet } from './BottomSheet.jsx';
import { Button } from '../ui/Button.jsx';

export function AuthSheet({ isOpen, onClose, customer, onSaveCustomer, onSignOut }) {
  const [name, setName] = useState(customer?.name || '');
  const [email, setEmail] = useState(customer?.email || '');
  const [phone, setPhone] = useState(customer?.phone || '');

  useEffect(() => {
    if (isOpen) {
      setName(customer?.name === 'Customer' ? '' : customer?.name || '');
      setEmail(customer?.email || '');
      setPhone(customer?.phone || '');
    }
  }, [isOpen, customer]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveCustomer({
      signedIn: true,
      name: name.trim() || 'Customer',
      email: email.trim(),
      phone: phone.trim(),
    });
    onClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={customer?.signedIn ? 'Account' : 'Sign In'}
      subtitle={customer?.signedIn ? 'Logged in' : undefined}
      footer={
        <div className="flex flex-col gap-2">
          <Button fullWidth onClick={handleSubmit}>
            {customer?.signedIn ? 'Save' : 'Sign In'}
          </Button>
          {customer?.signedIn && (
            <Button
              variant="outline"
              fullWidth
              onClick={() => {
                onSignOut();
                onClose();
              }}
            >
              Sign Out
            </Button>
          )}
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-bold text-muted">Full Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-low border border-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-bold text-muted">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-low border border-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-bold text-muted">Phone</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-low border border-border text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </form>
    </BottomSheet>
  );
}
