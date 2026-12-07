interface IllustrationProps {
  kind:
    | 'decay'
    | 'sensitivity'
    | 'gums'
    | 'broken'
    | 'hygiene'
    | 'discoloration';
}

export function DentalProblemIllustration({kind}: IllustrationProps) {
  const baseProps = {
    viewBox: '0 0 80 80',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: 'w-14 h-14',
    'aria-hidden': true as const,
  };

  switch (kind) {
    case 'decay':
      return (
        <svg {...baseProps}>
          <rect width="80" height="80" rx="14" fill="#F0FDFA" />
          <path
            d="M27 24C21.5 24 18 29 18.5 35.5C19 41.5 22.5 47.5 25 56C26 59.5 28.5 60.5 30.5 57.5L35 49.5C37 46 43 46 45 49.5L49.5 57.5C51.5 60.5 54 59.5 55 56C57.5 47.5 61 41.5 61.5 35.5C62 29 58.5 24 53 24C48.5 24 44.5 26.5 40 26.5C35.5 26.5 31.5 24 27 24Z"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
          <circle cx="48" cy="34" r="5" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.8" />
          <path d="M46 34H50M48 32V36" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'sensitivity':
      return (
        <svg {...baseProps}>
          <rect width="80" height="80" rx="14" fill="#F0FDFA" />
          <path
            d="M27 25C21.5 25 18 30 18.5 36.5C19 42 22.5 48 25 56.5C26 60 28.5 61 30.5 58L35 50C37 46.5 43 46.5 45 50L49.5 58C51.5 61 54 60 55 56.5C57.5 48 61 42 61.5 36.5C62 30 58.5 25 53 25C48.5 25 44.5 27.5 40 27.5C35.5 27.5 31.5 25 27 25Z"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
          <path
            d="M42 15L37 22H43L38 29"
            stroke="#D97706"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15 24L20 27M65 24L60 27" stroke="#0D9488" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'gums':
      return (
        <svg {...baseProps}>
          <rect width="80" height="80" rx="14" fill="#F0FDFA" />
          <path
            d="M14 48C21 44 26 42 32 45C36 47 44 47 48 45C54 42 59 44 66 48V60H14V48Z"
            fill="#CCFBF1"
            stroke="#0F766E"
            strokeWidth="2"
          />
          <rect
            x="23"
            y="24"
            width="15"
            height="22"
            rx="6"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
          <rect
            x="42"
            y="24"
            width="15"
            height="22"
            rx="6"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
        </svg>
      );
    case 'broken':
      return (
        <svg {...baseProps}>
          <rect width="80" height="80" rx="14" fill="#F0FDFA" />
          <path
            d="M27 24C21.5 24 18 29 18.5 35.5C19 41.5 22.5 47.5 25 56C26 59.5 28.5 60.5 30.5 57.5L35 49.5C37 46 43 46 45 49.5L49.5 57.5C51.5 60.5 54 59.5 55 56C57.5 47.5 61 41.5 61.5 35.5C62 29 58.5 24 53 24L47 32L42 27L38 35L32 25.5C30 24.5 28.5 24 27 24Z"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M42 27L38 35L45 40"
            stroke="#D97706"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'hygiene':
      return (
        <svg {...baseProps}>
          <rect width="80" height="80" rx="14" fill="#F0FDFA" />
          <path
            d="M22 50H58"
            stroke="#0F766E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="24" y="42" width="16" height="8" rx="2" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.8" />
          <path d="M27 42V36M31 42V36M35 42V36M38 42V36" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="52" cy="27" r="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <path d="M52 24V30M49 27H55" stroke="#0D9488" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'discoloration':
      return (
        <svg {...baseProps}>
          <rect width="80" height="80" rx="14" fill="#F0FDFA" />
          <path
            d="M27 24C21.5 24 18 29 18.5 35.5C19 41.5 22.5 47.5 25 56C26 59.5 28.5 60.5 30.5 57.5L35 49.5C37 46 43 46 45 49.5L49.5 57.5C51.5 60.5 54 59.5 55 56C57.5 47.5 61 41.5 61.5 35.5C62 29 58.5 24 53 24C48.5 24 44.5 26.5 40 26.5C35.5 26.5 31.5 24 27 24Z"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
          <path d="M28 36H52" stroke="#99F6E4" strokeWidth="3" strokeLinecap="round" />
          <path d="M57 18V24M54 21H60" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
