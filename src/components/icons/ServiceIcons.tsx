export function ServiceIcons({
  type,
  className = "h-7 w-7 text-primary",
}: {
  type: string;
  className?: string;
}) {
  const iconClass = className;

  switch (type) {
    case "shirt":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M8 3l-2 4v14h12V7l-2-4H8z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 3l4 3 4-3M12 6v3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "laundry":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="2" width="18" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="13" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 5h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "scissors":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M8.5 7.5L20 3M8.5 16.5L20 21M14 12H20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "carpet":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="8" width="18" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5 8V6a2 2 0 012-2h10a2 2 0 012 2v2M7 18v2M12 18v2M17 18v2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9 12l1.5 1.5L13 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "delivery":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M1 6h13v9H1V6zM14 9h4l3 4v2h-7V9z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="6" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 11v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "iron":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 14h16l-2 4H6l-2-4zM6 14l3-8h6l3 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9 10h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "curtains":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 4v16M20 4v16M4 4c2 0 4 2 8 2s6-2 8-2M4 20c2 0 4-2 8-2s6 2 8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "leather":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M8 4h8l2 5v9a2 2 0 01-2 2H8a2 2 0 01-2-2V9l2-5z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M10 9h4M9 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "bridal":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 4l2.5 4H19l-3 3 1.5 5.5L12 14.5 6.5 16.5 8 11 5 8h4.5L12 4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bedding":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 12h18v7H3v-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M3 12V9a2 2 0 012-2h5v5H3zM14 7h5a2 2 0 012 2v3h-7V7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M7 19v2M17 19v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "jacket":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 3l-2 4v14h10V7l-2-4H9z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9 3l3 2 3-2M12 8v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 12h8M8 16h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "express":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "hotel":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 10V20h16V10M2 20h20M8 10V6a2 2 0 012-2h4a2 2 0 012 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 14h6M9 17h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "office":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 8h6M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "care":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21s-6-4.5-6-9a4 4 0 017.2-2.8L12 11l.8-1.8A4 4 0 0118 12c0 4.5-6 9-6 9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 11v4M10 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "fitness":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9v6M18 9v6M6 12H4V9h2v3zM20 12h-2V9h2v3zM6 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "housing":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "school":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4L2 9l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "salon":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 7.5L20 3M8.5 16.5L20 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "industry":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 20h18M6 20V10l4-3v13M14 20V6l4 3v11" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M10 9h1M10 12h1M10 15h1M18 10h1M18 13h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
