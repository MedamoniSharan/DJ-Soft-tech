interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = 'h-4 w-4' }: TechLogoProps) {
  switch (name) {
    case 'React.js':
    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#087EA4"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#087EA4"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0F172A" />
          <path
            d="M8.5 16V8L16.5 18.2"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.5 8V13" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2C7.8 2 8 3.8 8 3.8V6.2H12.2V7H6.4C6.4 7 3 6.6 3 11.5C3 16.4 5.9 16.2 5.9 16.2H7.6V13.8C7.6 13.8 7.5 11 10.4 11H14.6C14.6 11 16.8 11 16.8 8.8V4.6C16.8 4.6 17.2 2 12 2ZM9.8 3.7C10.3 3.7 10.7 4.1 10.7 4.6C10.7 5.1 10.3 5.5 9.8 5.5C9.3 5.5 8.9 5.1 8.9 4.6C8.9 4.1 9.3 3.7 9.8 3.7Z"
            fill="#3776AB"
          />
          <path
            d="M12 22C16.2 22 16 20.2 16 20.2V17.8H11.8V17H17.6C17.6 17 21 17.4 21 12.5C21 7.6 18.1 7.8 18.1 7.8H16.4V10.2C16.4 10.2 16.5 13 13.6 13H9.4C9.4 13 7.2 13 7.2 15.2V19.4C7.2 19.4 6.8 22 12 22ZM14.2 20.3C13.7 20.3 13.3 19.9 13.3 19.4C13.3 18.9 13.7 18.5 14.2 18.5C14.7 18.5 15.1 18.9 15.1 19.4C15.1 19.9 14.7 20.3 14.2 20.3Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 17C8 17 6.5 18 9 18.5C11.8 19 14.2 18.8 16.5 18C16.5 18 17.4 18.6 18.5 18.9C13.8 20.9 5.5 19.8 8 17Z"
            fill="#5382A1"
          />
          <path
            d="M7.2 14.2C7.2 14.2 5.5 15.4 8.2 15.8C11.3 16.2 13.9 16.1 16.5 15.3C16.5 15.3 17.2 15.8 18 16C12.8 17.7 5.2 16.7 7.2 14.2Z"
            fill="#5382A1"
          />
          <path
            d="M13.5 10.5C14.8 9 13.2 7.2 12 6C10.9 4.9 11.4 3.4 12.6 2.5C10.5 3.6 9.6 5.4 10.9 7C12.1 8.4 13.2 9.4 12 11.2L13.5 10.5Z"
            fill="#E76F00"
          />
          <path
            d="M17.5 12.2C19.2 12.2 20 13.4 18.9 14.6C17.8 15.7 16.5 15.3 16.5 15.3"
            stroke="#5382A1"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            fill="#339933"
          />
          <path
            d="M9.5 15V9L14.5 15V9"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'OpenAI APIs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#0F172A" strokeWidth="1.6" />
          <path
            d="M12 5.5L17.6 8.8V15.2L12 18.5L6.4 15.2V8.8L12 5.5Z"
            stroke="#0F172A"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="2.2" fill="#0F172A" />
        </svg>
      );

    case 'PyTorch':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.9 7.1C19.6 9.8 19.6 14.2 16.9 16.9C14.2 19.6 9.8 19.6 7.1 16.9C4.4 14.2 4.4 9.8 7.1 7.1L12 2.2V5.8L9 8.8C7.3 10.5 7.3 13.3 9 15C10.7 16.7 13.5 16.7 15.2 15C16.9 13.3 16.9 10.5 15.2 8.8L16.9 7.1Z"
            fill="#EE4C2C"
          />
          <circle cx="15.2" cy="5.5" r="1.4" fill="#EE4C2C" />
        </svg>
      );

    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="11" rx="7.5" ry="7" fill="#336791" />
          <path
            d="M8.5 10.5C8.5 9.5 9.5 8.5 10.8 8.5C12.1 8.5 13.2 9.5 13.2 10.5V16.5C13.2 18.2 14.5 19.5 16 19.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="10" cy="10.2" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12 2.5 17 7.5 17 13C17 16.8 14.4 19.5 12 21.5C9.6 19.5 7 16.8 7 13C7 7.5 12 2.5 12 2.5Z"
            fill="#47A248"
          />
          <path d="M12 6V21.5" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 14.5C8.5 17.2 15.5 17.2 19 14.5"
            stroke="#FF9900"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M17.5 13.5L19.8 14.2L18.8 16.5"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11L8 6.5L9.5 11M7 9.8H9M11.2 6.5L12.2 11L13.2 7.8L14.2 11L15.2 6.5"
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Microsoft Azure':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M10.5 4L4 17.5H9.2L13.5 8.5L10.5 4Z" fill="#0078D4" />
          <path d="M13.2 5.5L9.5 14.5H15.5L12.5 19H20L13.2 5.5Z" fill="#005BA1" />
        </svg>
      );

    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M13.5 3L5 11.5L7.6 14.1L18.7 3H13.5Z" fill="#42A5F5" />
          <path d="M13.5 11.2L9 15.7L13.5 20.2H18.7L14.2 15.7L18.7 11.2H13.5Z" fill="#0D47A1" />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="9" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="9.5" y="9" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="13" y="9" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="9.5" y="5.7" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="13" y="5.7" width="2.8" height="2.6" rx="0.4" fill="#2496ED" />
          <path
            d="M3 13H19.5C20.5 13 21.5 12 22 11C21.2 10.6 20 10.8 19.5 11.5C19 12.2 18.5 12.5 18.5 12.5C18.5 12.5 18 18 11 18C5.5 18 3.2 15.2 3 13Z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'Kubernetes':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L20 6.8V16.2L12 21.5L4 16.2V6.8L12 2.5Z"
            fill="#326CE5"
          />
          <circle cx="12" cy="12" r="3.2" stroke="#FFFFFF" strokeWidth="1.5" />
          <path
            d="M12 5.5V8.8M12 15.2V18.5M6.5 9L9.2 10.5M14.8 13.5L17.5 15M17.5 9L14.8 10.5M9.2 13.5L6.5 15"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Power BI':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="13" width="3.5" height="7" rx="0.8" fill="#E6A100" />
          <rect x="10.2" y="9" width="3.5" height="11" rx="0.8" fill="#F2C811" />
          <rect x="16" y="4.5" width="3.5" height="15.5" rx="0.8" fill="#F5D949" />
        </svg>
      );

    case 'Tableau':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3V9M9 6H15" stroke="#E97627" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 15V21M9 18H15" stroke="#1F77B4" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5.5 9V15M2.5 12H8.5" stroke="#2CA02C" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18.5 9V15M15.5 12H21.5" stroke="#D62728" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'OAuth 2.0':
    case 'MFA':
    case 'Encryption':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L19 5.5V11.5C19 16 15.9 19.9 12 21.5C8.1 19.9 5 16 5 11.5V5.5L12 2.5Z"
            fill="#1D4ED8"
          />
          <path
            d="M9.5 12L11.2 13.7L14.8 10"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Selenium':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#43B02A" />
          <path
            d="M8.5 12.5L11 15L16 9.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Jest':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#99425B" />
          <path
            d="M8 10L12 16L16 10"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Playwright':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 7C4 5.3 5.3 4 7 4H17C18.7 4 20 5.3 20 7V13C20 17 16.4 20 12 20C7.6 20 4 17 4 13V7Z" fill="#2EAD33" />
          <circle cx="9.5" cy="10.5" r="1.2" fill="#FFFFFF" />
          <circle cx="14.5" cy="10.5" r="1.2" fill="#FFFFFF" />
          <path d="M9.5 14.5C10.5 15.5 13.5 15.5 14.5 14.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8" fill="#1D4ED8" />
        </svg>
      );
  }
}
