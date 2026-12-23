import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story: Artisan Jewellery Made by Hand",
  description: "Meet AHandstone: what our name means, why a sparrow is our symbol, and how we make artisan jewellery with natural stones and honest metals.",
  path: "/about",
  image: { src: "/images/scenes/story.webp", alt: "Handmade bracelet and garnet ring on sandstone" },
});

const materials = [
  { name: "Natural stones", text: "Aventurine, amethyst, moonstone, lapis and more, chosen one at a time. We tell you when a stone has been treated." },
  { name: "Brass", text: "Warm, golden and strong. Sealed with a clear coat so it resists tarnish." },
  { name: "Copper", text: "Soft enough to twist and wrap by hand, with a rosy colour that suits green and purple stones." },
  { name: "925 silver", text: "Used where a stone wants a cooler frame, and for anyone with sensitive skin." },
];

const promises = [
  "One person makes your piece from start to finish.",
  "We work in small batches and never mass-produce.",
  "We describe stones honestly and make no healing claims.",
  "Small marks of the hand stay in. They are the point.",
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <div className="wrap grid items-center gap-8 pb-14 pt-4 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pb-24">
        <div>
          <h1 className="text-[2.7rem] sm:text-6xl">Small things, made with care</h1>
          <p className="mt-5 text-lg">AHandstone is a handmade jewellery brand from India. We make bracelets, pendants, earrings, rings and rakhis from natural stones and simple metals, for people who like to know that a real pair of hands was involved.</p>
          <p className="mt-4 text-lg">We believe jewellery should live with you: on the bus, at your desk, at your cousin’s wedding. Not in a locker.</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card">
          <Image src="/images/scenes/story.webp" alt="Green aventurine bracelet and a garnet ring on sandstone beside dried flowers" fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 660px, 92vw" className="object-cover" />
        </div>
      </div>

      <section className="bg-cream section" aria-labelledby="name-heading">
        <Reveal className="wrap max-w-4xl! text-center">
          <h2 id="name-heading" className="text-4xl sm:text-5xl">A hand. A stone.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg">Read our name slowly and it tells you everything: <em>a hand</em> and <em>a stone</em>. One brings patience, the other brings millions of years. Our work is simply introducing them to each other.</p>
        </Reveal>
      </section>

      <section className="on-teal bg-teal text-cream section" aria-labelledby="sparrow-heading">
        <Reveal className="wrap grid items-center gap-8 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <Image src="/images/brand/sparrow.svg" alt="Illustration of an Indian house sparrow on a branch" width={248} height={192} className="mx-auto w-64 md:w-full md:max-w-sm" />
          <div>
            <h2 id="sparrow-heading" className="text-4xl text-cream sm:text-5xl">Why a sparrow?</h2>
            <p className="mt-5 text-lg text-cream/90">The house sparrow, <em>gauraiya</em>, once nested in the eaves of nearly every Indian home. It is not a grand bird. It is brown, busy and easy to overlook, until you stop and notice how finely every feather is marked.</p>
            <p className="mt-4 text-lg text-cream/90">Sparrows build with what they find, one twig at a time. That felt like the right companion for a brand that makes small things carefully.</p>
          </div>
        </Reveal>
      </section>

      <section className="wrap section grid gap-9 lg:grid-cols-2 lg:gap-16" aria-labelledby="craft-heading">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card lg:order-2">
          <Image src="/images/scenes/craft.webp" alt="Copper and brass wire coils with loose crystals on a linen worktable" fill sizes="(min-width: 1024px) 600px, 92vw" className="object-cover" />
        </div>
        <div>
          <h2 id="craft-heading" className="text-4xl sm:text-5xl">How we work</h2>
          <p className="mt-5 text-lg">We start with the stone and let it decide. A raw amethyst might need a loose copper web. A moonstone wants a quiet rim. We twist, wrap, file and polish at the bench, and stop when the piece feels finished rather than when it looks identical to the last one.</p>
          <p className="mt-4 text-lg">Curious about the details? <Link href="/journal/from-wire-to-ring-how-we-make-it" className="link">Follow a ring from wire to finish</Link>.</p>
        </div>
      </section>

      <section className="bg-cream section" aria-labelledby="materials-heading">
        <div className="wrap">
          <h2 id="materials-heading" className="text-4xl sm:text-5xl">What we use</h2>
          <dl className="mt-7 grid gap-x-14 sm:grid-cols-2">
            {materials.map((m) => <div key={m.name} className="border-t border-line py-5"><dt className="font-serif text-2xl font-semibold text-teal">{m.name}</dt><dd className="mt-1">{m.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="wrap section max-w-4xl! text-center" aria-labelledby="promise-heading">
        <h2 id="promise-heading" className="text-4xl sm:text-5xl">Our commitment to handmade</h2>
        <ul className="mt-7 space-y-3 font-serif text-2xl font-medium leading-snug">{promises.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/shop">Shop the collection</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Say hello</ButtonLink>
        </div>
      </section>
    </>
  );
}
