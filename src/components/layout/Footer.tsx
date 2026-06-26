import Link from "next/link";
import Logo from "./Logo";
import { nav, footer } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-sand/60">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <Logo />
          <p className="mt-1 font-body text-sm text-mocha">{footer.tagline}</p>
        </div>

        <ul className="flex items-center gap-7">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-body text-sm text-ink transition-colors hover:text-caramel"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-x pb-8">
        <p className="font-body text-xs text-mocha">{footer.copyright}</p>
      </div>
    </footer>
  );
}
