import { ReactNode, AnchorHTMLAttributes } from "react";

interface IconCtaProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function IconCta({
  children,
  icon,
  className = "",
  ...props
}: IconCtaProps) {
  return (
    <a
      className={`group inline-flex items-center gap-2 font-medium text-primary transition-all duration-300 hover:gap-3 hover:text-primary/80 ${className}`}
      {...props}
    >
      {children}
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </a>
  );
}
