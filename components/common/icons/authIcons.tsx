import React from "react";

/**
 * Hand-drawn inline SVG icons for the auth screens, matching the Figma line
 * style (~24px, simple strokes). Colour follows the current text color, so the
 * parent controls it (dark inside inputs, white on the auth back button).
 */

type IconProps = { className?: string };

const SVG: React.FC<React.SVGProps<SVGSVGElement>> = ({ children, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {children}
  </svg>
);

const cls = (className?: string) => `w-6 h-6 shrink-0 ${className ?? ""}`;

export const IdCardIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <circle cx="8" cy="11" r="2" />
    <path d="M5.4 16c0-1.7 5.2-1.7 5.2 0" />
    <line x1="13.5" y1="10" x2="18" y2="10" />
    <line x1="13.5" y1="13.5" x2="17" y2="13.5" />
  </SVG>
);

export const UserIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <circle cx="12" cy="8" r="3.4" />
    <path d="M5.5 19.5c0-3.6 3-5.6 6.5-5.6s6.5 2 6.5 5.6" />
  </SVG>
);

export const EmailIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M4 7.5l8 5.5 8-5.5" />
  </SVG>
);

export const PhoneIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <path d="M6.4 3.5h2.7l1.4 3.8-2 1.4a12 12 0 0 0 5.4 5.4l1.4-2 3.8 1.4v2.7c0 1-.9 1.9-1.9 1.8A15.8 15.8 0 0 1 4.6 5.4C4.5 4.4 5.4 3.5 6.4 3.5z" />
  </SVG>
);

export const BuildingIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <path d="M6 20.5V4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16" />
    <line x1="3.5" y1="20.5" x2="20.5" y2="20.5" />
    <line x1="9" y1="7.5" x2="10.5" y2="7.5" />
    <line x1="13.5" y1="7.5" x2="15" y2="7.5" />
    <line x1="9" y1="11" x2="10.5" y2="11" />
    <line x1="13.5" y1="11" x2="15" y2="11" />
    <path d="M10 20.5v-3.5h4v3.5" />
  </SVG>
);

export const EyeIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </SVG>
);

export const EyeOffIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <path d="M9.6 5.9A9.4 9.4 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a15.6 15.6 0 0 1-3 3.6" />
    <path d="M6.2 7.3A15.6 15.6 0 0 0 2.5 12S6 18.2 12 18.2c1.4 0 2.6-.3 3.7-.8" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    <line x1="3.5" y1="3.5" x2="20.5" y2="20.5" />
  </SVG>
);

// "بازگشت" back arrow — RTL return arrow.
export const BackArrowIcon: React.FC<IconProps> = ({ className }) => (
  <SVG className={cls(className)} aria-hidden>
    <path d="M10 7l-5 5 5 5" />
    <path d="M5 12h10a4 4 0 0 1 0 8h-1" />
  </SVG>
);
