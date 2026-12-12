/** Ilustrasi flat bernuansa pastel (SVG inline, tanpa aset eksternal). */

export function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 170" className={className} role="img" aria-label="Ilustrasi laptop dengan kaca pembesar">
      <rect x="40" y="18" width="180" height="116" rx="10" fill="#fff" stroke="#C7CEFF" strokeWidth="3" />
      <rect x="50" y="28" width="160" height="96" rx="6" fill="#EEF0FF" />
      <rect x="60" y="40" width="52" height="8" rx="4" fill="#C7CEFF" />
      <rect x="60" y="56" width="90" height="6" rx="3" fill="#DDE1FF" />
      <rect x="64" y="96" width="12" height="20" rx="3" fill="#8FE3C0" />
      <rect x="82" y="84" width="12" height="32" rx="3" fill="#7C83FD" />
      <rect x="100" y="90" width="12" height="26" rx="3" fill="#FFC9B5" />
      <rect x="118" y="76" width="12" height="40" rx="3" fill="#6FD6D6" />
      <path d="M20 134h220l-14 14a8 8 0 0 1-6 3H40a8 8 0 0 1-6-3z" fill="#DDE1FF" />
      <circle cx="190" cy="92" r="26" fill="#fff" fillOpacity=".85" stroke="#7C83FD" strokeWidth="5" />
      <path d="m184 92 5 5 10-11" fill="none" stroke="#1F6F54" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m209 111 20 22" stroke="#7C83FD" strokeWidth="9" strokeLinecap="round" />
      <circle cx="244" cy="40" r="4" fill="#FFC9B5" />
      <circle cx="26" cy="60" r="3" fill="#8FE3C0" />
      <path d="M250 70l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#C7CEFF" />
    </svg>
  );
}

export function EmptyIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Belum ada pencarian">
      <ellipse cx="100" cy="116" rx="70" ry="8" fill="#EEF0FF" />
      <rect x="45" y="22" width="110" height="72" rx="9" fill="#fff" stroke="#C7CEFF" strokeWidth="3" />
      <rect x="53" y="30" width="94" height="56" rx="5" fill="#EEF0FF" />
      <circle cx="96" cy="56" r="14" fill="none" stroke="#7C83FD" strokeWidth="4" />
      <path d="m106 66 12 12" stroke="#7C83FD" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 94h140l-9 10H39z" fill="#DDE1FF" />
      <circle cx="160" cy="26" r="4" fill="#FFC9B5" />
      <circle cx="38" cy="40" r="3" fill="#8FE3C0" />
    </svg>
  );
}

export function NotFoundIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 130" className={className} role="img" aria-label="Laptop tidak ditemukan">
      <ellipse cx="100" cy="116" rx="70" ry="8" fill="#FFECEC" />
      <rect x="45" y="22" width="110" height="72" rx="9" fill="#fff" stroke="#FFB9B9" strokeWidth="3" />
      <rect x="53" y="30" width="94" height="56" rx="5" fill="#FFF1EE" />
      <circle cx="86" cy="54" r="3.5" fill="#A33A3A" />
      <circle cx="114" cy="54" r="3.5" fill="#A33A3A" />
      <path d="M86 74q14-12 28 0" fill="none" stroke="#A33A3A" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M30 94h140l-9 10H39z" fill="#FFD9D9" />
      <path d="M160 22l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#FFC9B5" />
    </svg>
  );
}
