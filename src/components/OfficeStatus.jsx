import React, { useState, useEffect } from 'react';

/**
 * OfficeStatus — Live timezone status widget
 * Shows current time and open/closed status for office locations
 * Matches Weichie's multi-timezone office status pattern
 */
export default function OfficeStatus({
  timezone = 'America/New_York',
  label = 'New York',
  openHour = 9,
  closeHour = 18,
  className = '',
}) {
  const [time, setTime] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const localTime = now.toLocaleTimeString('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      setTime(localTime);

      // Check if within business hours (Mon-Fri)
      const options = { timeZone: timezone };
      const dayOfWeek = new Intl.DateTimeFormat('en-US', {
        ...options,
        weekday: 'short',
      }).format(now);
      const hour = parseInt(localTime.split(':')[0], 10);
      const isWeekday = !['Sat', 'Sun'].includes(dayOfWeek);
      setIsOpen(isWeekday && hour >= openHour && hour < closeHour);
    };

    update();
    const interval = setInterval(update, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [timezone, openHour, closeHour]);

  return (
    <div
      className={`flex items-center gap-2.5 text-[var(--fs-body-xs)] ${className}`}
      style={{ fontSize: 'var(--fs-body-xs)' }}
    >
      {/* Pulse dot */}
      <span className="relative flex h-2 w-2">
        {isOpen && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            isOpen ? 'bg-emerald-500' : 'bg-red-400'
          }`}
        />
      </span>

      {/* Location label */}
      <span className="font-semibold text-[var(--charcoal)]">{label}</span>

      {/* Time */}
      <span className="text-[var(--muted)] tabular-nums font-mono text-[13px]">
        {time}
      </span>

      {/* Status badge */}
      <span
        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
          isOpen
            ? 'bg-emerald-500/10 text-emerald-600'
            : 'bg-red-400/10 text-red-500'
        }`}
      >
        {isOpen ? 'Open' : 'Closed'}
      </span>
    </div>
  );
}

/**
 * OfficeStatusBar — Horizontal bar with multiple office statuses
 */
export function OfficeStatusBar({ className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-6 py-3 px-4 rounded-xl border border-[var(--line)] bg-[var(--parchment-card)] ${className}`}
    >
      <OfficeStatus
        timezone="America/New_York"
        label="New York"
        openHour={9}
        closeHour={18}
      />
      <span className="w-px h-4 bg-[var(--line)]" aria-hidden="true" />
      <OfficeStatus
        timezone="Europe/Brussels"
        label="Brussels"
        openHour={9}
        closeHour={18}
      />
      <span className="w-px h-4 bg-[var(--line)]" aria-hidden="true" />
      <OfficeStatus
        timezone="Asia/Kolkata"
        label="India"
        openHour={10}
        closeHour={19}
      />
    </div>
  );
}
