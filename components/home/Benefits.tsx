import { Gem, Hand, Leaf, Sparkle } from "lucide-react";

const benefits = [
  { Icon: Hand, lines: ["Handmade", "with Love"] },
  { Icon: Gem, lines: ["Natural Stones", "& Crystals"] },
  { Icon: Leaf, lines: ["One-of-One", "Pieces"] },
  { Icon: Sparkle, lines: ["Timeless &", "Tarnish-Resistant"] },
];

export const Benefits = () => (
  <section aria-label="Why AHandstone" className="wrap py-9 sm:py-14">
    <ul className="grid grid-cols-2 gap-y-7 lg:grid-cols-4 lg:divide-x lg:divide-teal/50">
      {benefits.map(({ Icon, lines }) => (
        <li key={lines[0]} className="flex items-center gap-3 sm:justify-center sm:gap-5">
          <Icon className="size-8 shrink-0 stroke-[1.1] text-teal sm:size-11" aria-hidden="true" />
          <p className="font-serif text-[1.15rem] font-semibold leading-tight sm:text-[1.4rem]">{lines[0]}<br />{lines[1]}</p>
        </li>
      ))}
    </ul>
  </section>
);
