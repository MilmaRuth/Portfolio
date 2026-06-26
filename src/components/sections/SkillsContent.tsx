import SectionHeading from "@/components/ui/SectionHeading";
import SkillBar from "@/components/ui/SkillBar";
import Reveal from "@/components/ui/Reveal";
import { skills } from "@/lib/content";

export default function SkillsContent() {
  return (
    <section className="container-x py-16 sm:py-24">
      <Reveal>
        <SectionHeading eyebrow="O que faço" title={skills.heading}>
          {skills.subtitle}
        </SectionHeading>
      </Reveal>

      <Reveal delay={80}>
        <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-mocha">
          {skills.intro}
        </p>
      </Reveal>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {skills.groups.map((group, gi) => (
          <Reveal key={group.title} delay={120 + gi * 80}>
            <div className="h-full rounded-card border border-sand/70 bg-bg p-8">
              <h2 className="font-display text-lg font-semibold text-espresso">
                {group.title}
              </h2>
              <span className="mt-2 block h-px w-12 bg-caramel" />
              <div className="mt-7 space-y-6">
                {group.items.map((item) => (
                  <SkillBar key={item.name} name={item.name} level={item.level} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
