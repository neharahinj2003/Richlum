// lucide-react no longer ships brand/logo icons, so these are small
// hand-drawn SVGs kept consistent with the rest of the icon sizing (stroke-based, 24x24 viewBox).

export const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14 21v-7h2.5l.5-3H14V9.2c0-.9.3-1.5 1.6-1.5H17V5.1C16.6 5 15.6 4.9 14.5 4.9c-2.3 0-3.9 1.4-3.9 4v2.1H8v3h2.6v7H14Z" />
  </svg>
);

export const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <line x1="7.5" y1="10" x2="7.5" y2="17" />
    <circle cx="7.5" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    <path d="M11.5 17v-4.2c0-1.5 1-2.4 2.3-2.4 1.3 0 2.2.9 2.2 2.4V17" />
  </svg>
);

export const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 19l1.1-3.3A7.5 7.5 0 1 1 10 18l-4 1Z" />
    <path d="M9.2 9.6c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.5.2.5.7 1.5.7 1.6.1.1.1.3 0 .4-.1.2-.2.3-.3.4-.2.2-.3.3-.1.6.2.3.8 1.2 1.7 1.9.9.7 1.4.8 1.6.9.2.1.4.1.5-.1.2-.2.6-.7.8-1 .2-.2.4-.2.6-.1l1.4.7c.2.1.4.2.4.3.1.4.1.8-.1 1.2-.2.5-1.1 1-1.6 1.1-.4.1-.9.2-2.9-.6-2.5-1-4.1-3.6-4.2-3.8-.1-.2-.9-1.2-.9-2.3 0-1.1.6-1.6.8-1.8Z" fill="currentColor" stroke="none" />
  </svg>
);
