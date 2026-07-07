import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-sun-500 text-navy-900 hover:bg-sun-400 shadow-sm shadow-sun-900/20",
  secondary:
    "bg-navy-800 text-cream hover:bg-navy-700",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1fb959]",
  ghost:
    "bg-transparent text-navy-800 border border-navy-800/20 hover:bg-navy-800/5",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
  target?: never;
  rel?: never;
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-150 cursor-pointer hover:scale-[1.03] active:scale-[0.98]";

export function Button({
  children,
  variant = "primary",
  className = "",
  icon,
  href,
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    const { target, rel } = rest as ButtonAsLink;
    return (
      <Link href={href} target={target} rel={rel} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  const { onClick, type = "button" } = rest as ButtonAsButton;
  return (
    <button type={type} onClick={onClick} className={classes}>
      {icon}
      {children}
    </button>
  );
}
