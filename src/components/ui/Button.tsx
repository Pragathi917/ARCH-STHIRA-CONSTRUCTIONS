import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "gold" | "outlined" | "text";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

type LinkButtonProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: "bg-gold text-forest-dark hover:bg-gold-light border border-gold font-medium",
  outlined:
    "bg-transparent text-current border border-gold hover:bg-gold/10 font-medium",
  text: "bg-transparent text-gold hover:text-gold-light underline underline-offset-4 border border-transparent px-2",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm tracking-wide rounded-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer";

function stripBaseProps<T extends BaseProps>(obj: T): Omit<T, keyof BaseProps> {
  const copy = { ...obj };
  delete (copy as Partial<BaseProps>).variant;
  delete (copy as Partial<BaseProps>).className;
  delete (copy as Partial<BaseProps>).children;
  return copy;
}

/**
 * Reusable action button that renders a Next.js Link, external anchor, or native button
 * with a minimum 44px tap target.
 */
export function Button(props: ButtonProps) {
  const { variant = "gold", className = "", children } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if (typeof props.href === "string") {
    const { href, ...rest } = stripBaseProps(props);
    const isExternal =
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:");

    if (isExternal) {
      return (
        <a href={href} className={classes} {...rest}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...rest } = stripBaseProps(props);

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
