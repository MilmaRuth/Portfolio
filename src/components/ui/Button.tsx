import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "ghost";

const base =
  "inline-flex items-center justify-center rounded-btn px-7 py-3 font-body text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none";

const variants: Record<Variant, string> = {
  // botão preenchido castanho-café (Contacta-me / Download CV / Enviar)
  solid:
    "bg-coffee text-cream shadow-soft hover:bg-espresso hover:-translate-y-0.5 active:translate-y-0",
  // alternativa discreta, contornada
  ghost: "border border-sand text-espresso hover:border-caramel hover:text-caramel",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkButton = CommonProps & { href: string };
type NativeButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export default function Button(props: LinkButton | NativeButton) {
  const { variant = "solid", className = "", children } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if (props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, href: _h, ...rest } = props;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
