// Shared visual pieces: logo mark, icons, masked product image.
export const LogoMark = () => (
  <svg viewBox="0 0 40 26" aria-hidden="true">
    <g fill="#3dff6e">
      <rect x="0" y="0" width="6" height="6" /><rect x="8" y="5" width="6" height="6" /><rect x="16" y="10" width="6" height="6" />
      <rect x="8" y="15" width="6" height="6" /><rect x="0" y="20" width="6" height="6" /><rect x="24" y="5" width="6" height="6" />
      <rect x="32" y="0" width="6" height="6" /><rect x="24" y="15" width="6" height="6" /><rect x="32" y="20" width="6" height="6" />
    </g>
  </svg>
);

const I = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const Icon = {
  search: () => <I><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></I>,
  bag: () => <I><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></I>,
  user: () => <I><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></I>,
  admin: () => <I><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></I>,
  left: () => <I><path d="M15 5l-7 7 7 7" /></I>,
  right: () => <I><path d="M9 5l7 7-7 7" /></I>,
  close: () => <I><path d="M6 6l12 12M18 6 6 18" /></I>,
};

export const ProductImg = ({ src, filter, className = 'th' }) => (
  <div className={className}>
    <img className="mask-img" src={src} alt="" draggable="false" style={{ filter: filter || 'none' }} />
  </div>
);
