import { cn } from '@/src/lib/utils';

type SvgIconProps = {
  className?: string;
  size?: number;
};

function SvgIcon({ className, size = 24, children }: SvgIconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function BasketIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path
        d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z"
        fill="currentColor"
      />
      <path d="M9 9V17H11V9H9ZM13 9V17H15V9H13Z" fill="currentColor" />
    </SvgIcon>
  );
}

export function CheckRingIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </SvgIcon>
  );
}

export function MoneyIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="2" />
      <path d="M6 9H6.01M18 15H18.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}

export function StarIcon({ filled = true, ...props }: SvgIconProps & { filled?: boolean }) {
  return (
    <SvgIcon {...props}>
      <path
        d="M12 2L14.9 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L9.1 8.26L12 2Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

export function UserLightIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M5 20C5 16.13 8.13 13 12 13C15.87 13 19 16.13 19 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}

export function MapIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
    </SvgIcon>
  );
}

export function PhoneIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path
        d="M6.5 3H9.5L11 8L8.5 9.5C9.57 11.84 11.16 13.43 13.5 14.5L15 12L20 13.5V16.5C20 17.05 19.55 17.5 19 17.5C10.72 17.5 4 10.78 4 2.5C4 1.95 4.45 1.5 5 1.5H6.5V3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

export function ChevronLeftIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M14 6L8 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </SvgIcon>
  );
}

export function FormIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} size={props.size ?? 48}>
      <rect x="6" y="4" width="12" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M9 9H15M9 13H15M9 17H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}

export function SendIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} size={props.size ?? 48}>
      <path d="M4 12L20 4L12 20L11 13L4 12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </SvgIcon>
  );
}

export function DoneRingIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} size={props.size ?? 48}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </SvgIcon>
  );
}

export function ArchiveAddIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} size={props.size ?? 48}>
      <rect x="5" y="8" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M9 5H15V8H9V5ZM12 12V18M9 15H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </SvgIcon>
  );
}
