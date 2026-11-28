import React from 'react';

export default function Icon({ name, className = 'w-5 h-5', strokeWidth = 1.9 }) {
  const common = {
    className,
    fill: 'none',
    stroke: 'currentColor',
    viewBox: '0 0 24 24',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const icons = {
    chart: <><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    doctor: <><circle cx="12" cy="7" r="4" /><path d="M5.5 21v-2.5A5.5 5.5 0 0 1 11 13h2a5.5 5.5 0 0 1 5.5 5.5V21" /><path d="M9 11.5V14" /><path d="M15 11.5V14" /><path d="M10 17h4" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></>,
    records: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2" /></>,
    pill: <><path d="M10.5 20.5a6 6 0 0 1-8.5-8.5l7.5-7.5a6 6 0 0 1 8.5 8.5Z" /><path d="m8.5 7.5 8 8" /></>,
    report: <><path d="M3 3v18h18" /><path d="m7 16 4-4 3 3 5-7" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    lock: <><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-1.42 1.42-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V20h-2v-.09A1.65 1.65 0 0 0 12.4 18.4a1.65 1.65 0 0 0-1.82.33l-.06.06-1.42-1.42.06-.06A1.65 1.65 0 0 0 9.5 15.5a1.65 1.65 0 0 0-1.51-1H8v-2h.09A1.65 1.65 0 0 0 9.6 11.4a1.65 1.65 0 0 0-.33-1.82l-.06-.06L10.63 8.1l.06.06a1.65 1.65 0 0 0 1.82.33A1.65 1.65 0 0 0 13.5 7V7h2v.09A1.65 1.65 0 0 0 16.6 8.6a1.65 1.65 0 0 0 1.82-.33l.06-.06 1.42 1.42-.06.06A1.65 1.65 0 0 0 19.5 11.5a1.65 1.65 0 0 0 1.51 1H21v2h-.09A1.65 1.65 0 0 0 19.4 15Z" /></>,
    logout: <><path d="M10 17l5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
    shieldCheck: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6a5.5 5.5 0 0 0 1-8.8Z" /><path d="M3.8 12h4l2-4 3 8 2-4h5" /></>,
    brain: <><path d="M9.5 4.5A3.5 3.5 0 0 0 6 8a3.5 3.5 0 0 0-3 3.5A3.5 3.5 0 0 0 6 15a3.5 3.5 0 0 0 3.5 4.5A3.5 3.5 0 0 0 13 16V8a3.5 3.5 0 0 0-3.5-3.5Z" /><path d="M14.5 4.5A3.5 3.5 0 0 1 18 8a3.5 3.5 0 0 1 3 3.5A3.5 3.5 0 0 1 18 15a3.5 3.5 0 0 1-3.5 4.5A3.5 3.5 0 0 1 11 16V8a3.5 3.5 0 0 1 3.5-3.5Z" /><path d="M6 8h3M6 15h3M18 8h-3M18 15h-3" /></>,
    bone: <><path d="M4.5 10.5a2 2 0 1 1 0-4 2 2 0 0 1 3-2 2 2 0 1 1 3 3l5 5a2 2 0 1 1 3 3 2 2 0 1 1-2 3 2 2 0 1 1-4-1l-5-5a2 2 0 0 1-3-2Z" /></>,
    sparkle: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
  };

  return <svg {...common}>{icons[name] || icons.records}</svg>;
}
