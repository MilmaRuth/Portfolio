import Link from "next/link";
import { site } from "@/lib/content";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${site.logo.first} ${site.logo.accent} — início`}
      className="font-display text-2xl font-bold tracking-tight text-espresso"
    >
      {site.logo.first}
      <span className="text-caramel"> {site.logo.accent}</span>
    </Link>
  );
}
