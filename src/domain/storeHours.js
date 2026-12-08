import { BRAND_CONFIG } from '../config.js';
import siteContent from '../../data/site_content.json';

export function parseTimeToMinutes(hhmm) {
  if (!hhmm) return null;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function formatMinutes12h(totalMins) {
  const hrs24 = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const period = hrs24 >= 12 ? 'PM' : 'AM';
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  return `${hrs12}:${String(mins).padStart(2, '0')} ${period}`;
}

export function getBakeryTimeParts(date = new Date(), timeZone = BRAND_CONFIG.storeHours.timezone) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(date);
  const map = {};
  for (const p of parts) {
    map[p.type] = p.value;
  }
  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const dayIndex = weekdayMap[map.weekday] ?? date.getDay();
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);
  return { dayIndex, minutes: hour * 60 + minute };
}

export function getNextOpenInfo(dayIndex, currentMinutes, schedule = BRAND_CONFIG.storeHours.schedule) {
  const todayRule = schedule[dayIndex];
  if (todayRule && !todayRule.closed) {
    const openMins = parseTimeToMinutes(todayRule.open);
    if (currentMinutes < openMins) {
      return {
        dayLabel: 'Today',
        shortDay: 'Today',
        timeLabel: formatMinutes12h(openMins),
        fullLabel: `Today at ${formatMinutes12h(openMins)}`,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (dayIndex + offset) % 7;
    const rule = schedule[nextIdx];
    if (rule && !rule.closed) {
      const openMins = parseTimeToMinutes(rule.open);
      const dayLabel = offset === 1 ? 'Tomorrow' : rule.label;
      const shortDay = offset === 1 ? 'Tomorrow' : rule.label.slice(0, 3);
      return {
        dayLabel,
        shortDay,
        timeLabel: formatMinutes12h(openMins),
        fullLabel: `${dayLabel} at ${formatMinutes12h(openMins)}`,
      };
    }
  }

  return {
    dayLabel: 'Tuesday',
    shortDay: 'Tue',
    timeLabel: '9:00 AM',
    fullLabel: 'Tuesday at 9:00 AM',
  };
}

export function getSameDayPickupSlots(now = new Date(), overrideMode = 'auto') {
  if (overrideMode === 'force-closed') {
    return [];
  }

  let dayIndex;
  let currentMinutes;

  if (overrideMode === 'force-open') {
    dayIndex = 3;
    currentMinutes = 11 * 60 + 15;
  } else {
    const parts = getBakeryTimeParts(now);
    dayIndex = parts.dayIndex;
    currentMinutes = parts.minutes;
  }

  const rule = BRAND_CONFIG.storeHours.schedule[dayIndex];
  if (!rule || rule.closed) return [];

  const openMins = parseTimeToMinutes(rule.open);
  const closeMins = parseTimeToMinutes(rule.close);

  if (currentMinutes < openMins || currentMinutes >= closeMins - 15) {
    return [];
  }

  const minReady = Math.max(openMins + 30, currentMinutes + 30);
  const roundedStart = Math.ceil(minReady / 30) * 30;
  const slots = [];

  for (let t = roundedStart; t <= closeMins - 15; t += 30) {
    slots.push({
      id: `slot-${t}`,
      minutes: t,
      label: formatMinutes12h(t),
    });
  }

  return slots;
}

export function getStoreStatus(now = new Date(), overrideMode = 'auto') {
  const schedule = BRAND_CONFIG.storeHours.schedule;

  let dayIndex;
  let currentMinutes;

  if (overrideMode === 'force-open') {
    dayIndex = 3;
    currentMinutes = 11 * 60 + 15;
  } else if (overrideMode === 'force-closed') {
    dayIndex = 0;
    currentMinutes = 12 * 60;
  } else {
    const parts = getBakeryTimeParts(now);
    dayIndex = parts.dayIndex;
    currentMinutes = parts.minutes;
  }

  const rule = schedule[dayIndex];
  const openMins = rule && !rule.closed ? parseTimeToMinutes(rule.open) : null;
  const closeMins = rule && !rule.closed ? parseTimeToMinutes(rule.close) : null;

  const isOpen =
    Boolean(rule && !rule.closed) &&
    currentMinutes >= openMins &&
    currentMinutes < closeMins - 15;

  const slots = getSameDayPickupSlots(now, overrideMode);
  const nextOpen = getNextOpenInfo(dayIndex, currentMinutes, schedule);

  if (isOpen && slots.length > 0) {
    return {
      isOpen: true,
      dayLabel: rule.label,
      badgeText: `Open · Closes ${formatMinutes12h(closeMins)}`,
      shortStatus: 'Open',
      policyNote: siteContent.policies.shippingPolicy.bodyText,
      nextPickupText: `Next pickup: Today at ${slots[0].label}`,
      slots,
    };
  }

  return {
    isOpen: false,
    dayLabel: rule?.label || 'Today',
    badgeText: `Closed · Opens ${nextOpen.shortDay} ${nextOpen.timeLabel}`,
    shortStatus: 'Closed',
    policyNote: siteContent.policies.shippingPolicy.bodyText,
    nextPickupText: `Next available: ${nextOpen.fullLabel}`,
    slots: [],
  };
}
