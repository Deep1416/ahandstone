import { getImageProps } from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Spark, Sprig } from "@/components/ui/icons";

const alt = "Copper ring with a sea-green fluorite crystal resting on sandstone, with teal fabric and dried flowers behind";

/** Art-directed hero: a square crop under the text on phones, a wide scene behind it from tablet up. */
export function HeroSection() {
  const { props: { srcSet: wide } } = getImageProps({ src: "/images/scenes/hero-wide.webp", alt, width: 2200, height: 1000, sizes: "100vw" });
  const { props: { srcSet: tall, ...img } } = getImageProps({ src: "/images/scenes/hero-tall.webp", alt, width: 1100, height: 1100, sizes: "100vw" });

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-[#e6d6c1] md:h-[clamp(21.5rem,45vw,54rem)]">
      <div className="relative z-10 md:absolute md:inset-0">
        <Sprig className="absolute -left-7 bottom-6 hidden h-[78%] text-[#8d9478] md:block" />
        <div className="flex h-full flex-col justify-center px-[clamp(1rem,4vw,2.5rem)] pb-6 pt-8 md:py-0 md:pl-[9vw]">
          <h1 id="hero-heading" className="text-5xl md:text-[min(5.2vw,6.25rem)] font-medium leading-[0.98] tracking-tight">
            Little Things,<br />Big Stories
          </h1>
          <p className="mt-4 max-w-[17em] font-serif text-[1.4rem] font-medium leading-snug md:max-w-[27vw] md:text-[clamp(1.2rem,2.1vw,2.1rem)]">Handcrafted jewellery for your everyday chapters.</p>
          <ButtonLink href="/shop" className="mt-6 self-start px-8 text-lg">
            Shop the Collection <Spark />
          </ButtonLink>
        </div>
      </div>
      <picture>
        <source media="(min-width: 768px)" srcSet={wide} sizes="100vw" />
        <source srcSet={tall} sizes="100vw" />
        <img {...img} alt={alt} loading="eager" fetchPriority="high" className="aspect-[1/0.88] w-full object-cover object-bottom md:absolute md:inset-0 md:aspect-auto md:h-full md:object-[70%_center]" />
      </picture>
    </section>
  );
}
