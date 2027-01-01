import Image from "next/image";
import Link from "next/link";
import { InstagramIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { pickProducts } from "@/lib/catalog";

const picks: [slug: string, shot: number][] = [
  ["banyan-turquoise-cuff", 1], ["forest-labradorite-pendant", 2], ["noor-pearl-jhumkas", 2],
  ["violet-hour-amethyst-earrings", 1], ["ember-garnet-ring", 1], ["monsoon-lapis-bracelet", 1],
];

export const InstagramGallery = () => (
  <section aria-labelledby="gallery-heading" className="pb-14 sm:pb-20">
    <Reveal className="wrap">
      <SectionHeading id="gallery-heading" title="From Our Worktable" text="Close-ups from the studio. Tap a photo to see the piece." />
      <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
        {picks.map(([slug, shot]) => {
          const [product] = pickProducts([slug]);
          const image = product.images[shot];
          return (
            <li key={slug}>
              <Link href={`/product/${slug}`} aria-label={product.name} className="group relative block aspect-square overflow-hidden rounded-lg">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 200px, 31vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-7 text-center">
        <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-2"><InstagramIcon /> Follow along on Instagram</a>
      </p>
    </Reveal>
  </section>
);
