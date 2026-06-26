import Button from "@/components/ui/Button";
import FramedPortrait from "@/components/ui/FramedPortrait";
import Reveal from "@/components/ui/Reveal";
import { site, home } from "@/lib/content";

export default function Hero() {
  return (
    <section className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-8">
      {/* texto à esquerda — como no wireframe */}
      <div className="order-2 lg:order-1">
        <Reveal>
          <p className="font-display text-base font-semibold text-espresso">
            {home.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-4 font-display text-display font-bold leading-tight text-espresso sm:text-display-lg">
            {home.titleLead}{" "}
            <span className="text-caramel">{home.titleName}</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 font-display text-xl font-semibold text-bronze sm:text-2xl">
            {home.subtitle}
          </p>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-5 max-w-md font-body text-base leading-relaxed text-mocha">
            {home.body}
          </p>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-9">
            <Button href={home.cta.href}>{home.cta.label}</Button>
          </div>
        </Reveal>
      </div>

      {/* retrato à direita */}
      <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
        <FramedPortrait src={site.photo.src} alt={site.photo.alt} size="lg" />
      </div>
    </section>
  );
}
