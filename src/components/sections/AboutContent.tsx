import Button from "@/components/ui/Button";
import FramedPortrait from "@/components/ui/FramedPortrait";
import Reveal from "@/components/ui/Reveal";
import { site, about } from "@/lib/content";

export default function AboutContent() {
  return (
    <section className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
      {/* retrato à esquerda — composição espelhada da Home */}
      <div className="flex justify-center lg:justify-start">
        <FramedPortrait src={site.photo.src} alt={site.photo.alt} size="lg" />
      </div>

      {/* texto à direita */}
      <div>
        <Reveal>
          <h1 className="font-display text-display-sm font-semibold text-caramel sm:text-display">
            {about.heading}
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-4 font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
            {about.subtitle}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-6 space-y-4">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="font-body text-base leading-relaxed text-mocha">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9">
            <Button href={about.cta.href}>{about.cta.label}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
