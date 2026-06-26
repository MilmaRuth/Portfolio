import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "./ContactForm";
import { contact } from "@/lib/content";

export default function ContactContent() {
  return (
    <section className="container-x py-16 sm:py-24">
      <Reveal>
        <SectionHeading eyebrow="Vamos falar" title={contact.heading}>
          {contact.subtitle}
        </SectionHeading>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* coluna de informação */}
        <Reveal delay={80}>
          <div>
            <dl className="space-y-6">
              {contact.details.map((d) => (
                <div key={d.label}>
                  <dt className="font-body text-eyebrow uppercase tracking-[0.16em] text-mocha">
                    {d.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg text-espresso">
                    {d.href ? (
                      <a href={d.href} className="transition-colors hover:text-caramel">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <p className="font-body text-eyebrow uppercase tracking-[0.16em] text-mocha">
                Redes
              </p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {contact.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-btn border border-sand px-4 py-2 font-body text-sm text-espresso transition-colors hover:border-caramel hover:text-caramel"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* formulário */}
        <Reveal delay={160}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
