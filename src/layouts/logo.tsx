import { cn } from "@/lib/utils";

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export function Logo({ className, ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className={cn("text-primary", className)}
      {...props}
    >
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path
        d="M9 22V10h2.6l3.4 7.6L18.4 10H21v12h-2.4v-7.4l-2.9 6.4h-1.4l-2.9-6.4V22H9Z"
        fill="white"
      />
    </svg>
  );
}
