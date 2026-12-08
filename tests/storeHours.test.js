import { describe, expect, it } from 'vitest';
import { getSameDayPickupSlots, getStoreStatus } from '../src/domain/storeHours.js';

describe('storeHours', () => {
  it('marks Sunday and Monday as closed with next available Tuesday 9:00 AM', () => {
    // Sunday at 12:00 PM New York time (EST = UTC-5 -> 17:00 UTC)
    const sundayNoon = new Date('2026-12-06T17:00:00Z');
    const sunStatus = getStoreStatus(sundayNoon, 'auto');
    expect(sunStatus.isOpen).toBe(false);
    expect(sunStatus.slots).toHaveLength(0);
    expect(sunStatus.nextPickupText).toContain('Tuesday at 9:00 AM');

    // Monday at 10:00 AM New York time (15:00 UTC)
    const mondayMorning = new Date('2026-12-07T15:00:00Z');
    const monStatus = getStoreStatus(mondayMorning, 'auto');
    expect(monStatus.isOpen).toBe(false);
    expect(monStatus.slots).toHaveLength(0);
    expect(monStatus.nextPickupText).toContain('Tomorrow at 9:00 AM');
  });

  it('allows same-day pickup slots on Tue-Fri 9am-5pm', () => {
    // Wednesday 11:15 AM EST -> 16:15 UTC
    const wedMorning = new Date('2026-12-09T16:15:00Z');
    const status = getStoreStatus(wedMorning, 'auto');
    expect(status.isOpen).toBe(true);
    expect(status.badgeText).toBe('Open · Closes 5:00 PM');
    expect(status.slots.length).toBeGreaterThan(0);
    // Earliest slot >= 30 mins after 11:15 (11:45 rounded to 12:00 PM)
    expect(status.slots[0].label).toBe('12:00 PM');
  });

  it('closes early at 3:00 PM on Saturday and stops slots near closing', () => {
    // Saturday 11:00 AM EST -> 16:00 UTC
    const satMorning = new Date('2026-12-12T16:00:00Z');
    const openSat = getStoreStatus(satMorning, 'auto');
    expect(openSat.isOpen).toBe(true);
    expect(openSat.badgeText).toBe('Open · Closes 3:00 PM');
    expect(openSat.slots[openSat.slots.length - 1].minutes).toBeLessThanOrEqual(14 * 60 + 45);

    // Saturday 2:50 PM EST -> 19:50 UTC (within 15 min cutoff before 3:00 PM)
    const satLate = new Date('2026-12-12T19:50:00Z');
    const closedSat = getStoreStatus(satLate, 'auto');
    expect(closedSat.isOpen).toBe(false);
    expect(closedSat.slots).toHaveLength(0);
    expect(closedSat.nextPickupText).toContain('Tuesday at 9:00 AM');
  });

  it('supports force-open and force-closed preview overrides', () => {
    expect(getSameDayPickupSlots(new Date(), 'force-open').length).toBeGreaterThan(0);
    expect(getSameDayPickupSlots(new Date(), 'force-closed')).toHaveLength(0);
    expect(getStoreStatus(new Date(), 'force-closed').isOpen).toBe(false);
    expect(getStoreStatus(new Date(), 'force-open').isOpen).toBe(true);
  });
});
