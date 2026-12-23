import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { title: "Choose the stone", text: "We pick each crystal by eye, for colour, character and the way it holds light." },
  { title: "Shape the metal", text: "Brass, copper or silver wire is softened, twisted and wrapped to fit that one stone." },
  { title: "Finish by hand", text: "Every end is filed smooth, polished and sealed so it stays bright for longer." },
];

export const CraftStory = () => (
  <section aria-labelledby="craft-heading" className="on-teal bg-teal text-cream section">
    <Reveal className="wrap grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-[4/3] overflow-hidden rounded-card">
        <Image src="/images/scenes/craft.webp" alt="Coils of copper and brass wire beside a finished fluorite ring and loose natural stones" fill sizes="(min-width: 1024px) 600px, 92vw" className="object-cover" />
      </div>
      <div>
        <h2 id="craft-heading" className="text-4xl text-cream sm:text-5xl">Made slowly, one piece at a time</h2>
        <p className="mt-4 max-w-xl text-lg text-cream/90">The stone always comes first. We never cut it to suit a setting; we build the setting around it. That is why no two AHandstone pieces are the same.</p>
        <ol className="mt-7 divide-y divide-teal-light/30">
          {steps.map((s) => (
            <li key={s.title} className="grid gap-x-6 py-4 sm:grid-cols-[12rem_1fr]">
              <h3 className="text-2xl text-cream">{s.title}</h3>
              <p className="text-cream/90">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <ButtonLink href="/about" variant="light">Read our story</ButtonLink>
          <Link href="/journal/from-wire-to-ring-how-we-make-it" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">See how a ring is made</Link>
        </div>
      </div>
    </Reveal>
  </section>
);
