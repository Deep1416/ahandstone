import type { Category } from "@/types";

const img = (slug: string, alt: string, shot = 1) => ({ src: `/images/products/${slug}-${shot}.webp`, alt });

export const categories: Category[] = [
  {
    slug: "bracelets",
    name: "Bracelets",
    singular: "bracelet",
    heading: "Handmade Bracelets",
    intro:
      "Beaded strands, raw crystal chips and hand-twisted cuffs. Each of our handmade bracelets is strung or shaped by one person from start to finish, using natural stones we choose bead by bead.",
    image: img("meadow-aventurine-bracelet", "Handmade green aventurine bracelet with brass links"),
    guide: [
      { heading: "Finding your size", body: "Wrap a strip of paper around your wrist, mark where it meets and add 1.5 cm. Most of our beaded bracelets measure 17 to 17.5 cm and suit wrists of 15.5 to 16.5 cm. Cuffs adjust with a gentle squeeze." },
      { heading: "How to wear them", body: "Two or three bracelets in related tones look more considered than a full stack of contrasts. Try green aventurine beside a plain metal cuff, or lapis next to your watch." },
    ],
    relatedArticles: ["how-to-layer-handmade-jewellery", "caring-for-brass-copper-and-silver"],
    seo: { title: "Handmade Bracelets with Natural Stones", description: "Shop handmade bracelets in aventurine, lapis, amethyst and rose quartz, joined by hand in brass and copper. Made in small batches in India." },
  },
  {
    slug: "pendants",
    name: "Pendants",
    singular: "pendant",
    heading: "Handmade Pendants",
    intro:
      "One stone, one frame, one chain. Our handmade pendants begin with a crystal that catches our eye, and the metal is shaped to fit it. That is why no two are quite alike.",
    image: img("teal-river-pendant", "Teal teardrop pendant on a brass chain"),
    guide: [
      { heading: "Choosing a chain length", body: "A 45 cm chain rests at the collarbone and works with most necklines. At 50 cm the pendant sits a little lower, which flatters high necks, collared shirts and kurtas." },
      { heading: "Raw or polished?", body: "Raw stones such as our wrapped amethyst have texture and an untamed outline. Polished cabochons like moonstone and labradorite show glow and flash. Neither is better; it depends whether you love shape or light." },
    ],
    relatedArticles: ["beginners-guide-to-natural-stones", "how-to-layer-handmade-jewellery"],
    seo: { title: "Handmade Crystal Pendants & Necklaces", description: "Handmade pendants with moonstone, labradorite, amethyst, carnelian and apatite, set in brass, copper and silver. Each stone is one of a kind." },
  },
  {
    slug: "chains",
    name: "Chains",
    singular: "chain",
    heading: "Handmade Chains",
    intro:
      "A good chain works on its own and gives a favourite pendant somewhere to hang. Here is how to pick the right length and metal for the way you dress.",
    image: img("teal-river-pendant", "Teal teardrop pendant on a brass chain", 3),
    guide: [
      { heading: "Finding your length", body: "A 45 cm chain rests at the collarbone and suits most necklines. A 50 cm chain sits a little lower and works well over kurtas and collared shirts. Drape a piece of string first to see which you prefer." },
      { heading: "Matching a pendant", body: "Check that the loop on your pendant is wide enough for the chain to pass through. Keep the metals the same for a calm look, and choose a sturdier chain for a heavier stone." },
    ],
    relatedArticles: ["how-to-layer-handmade-jewellery", "caring-for-brass-copper-and-silver"],
    seo: { title: "Handmade Chains for Pendants & Layering", description: "Handmade chains from AHandstone, with simple advice on choosing a length, matching a metal to your pendant and layering more than one." },
  },
  {
    slug: "earrings",
    name: "Earrings",
    singular: "pair of earrings",
    heading: "Handmade Earrings",
    intro:
      "From raw amethyst drops to pearl-fringed jhumkas. We keep our handmade earrings light, balance every pair by hand and use nickel-free ear wires so you can wear them all day.",
    image: img("violet-hour-amethyst-earrings", "Raw amethyst drop earrings wrapped in brass"),
    guide: [
      { heading: "Weight matters", body: "Every pair here weighs under 10 g per ear. For long days choose the moonstone drops or slim hoops, and keep the jhumkas for celebrations." },
      { heading: "For sensitive ears", body: "Our ear wires are nickel-free brass or 925 silver. If your ears react easily, choose a silver pair and wipe the wires clean before wearing." },
    ],
    relatedArticles: ["festive-jewellery-for-indian-celebrations", "caring-for-brass-copper-and-silver"],
    seo: { title: "Handmade Earrings: Drops, Hoops & Jhumkas", description: "Lightweight handmade earrings from India: raw crystal drops, beaded hoops and pearl jhumkas with nickel-free brass or 925 silver hooks." },
  },
  {
    slug: "rings",
    name: "Rings",
    singular: "ring",
    heading: "Handmade Rings",
    intro:
      "Twisted wire bands, small claws and stones with character. Our handmade rings are adjustable by a size or two, so they fit real hands on real days.",
    image: img("ember-garnet-ring", "Oval garnet ring with a twisted brass band"),
    guide: [
      { heading: "Measuring your ring size", body: "Measure the inside diameter of a ring that already fits. 16.5 mm is roughly an Indian size 12 and 17.8 mm is about a 16. Fingers swell in the heat, so measure in the evening if you can." },
      { heading: "Stones for daily wear", body: "Garnet, citrine and lapis cope well with everyday life. Fluorite is softer; it is beautiful, but take it off before washing dishes or lifting weights." },
    ],
    relatedArticles: ["beginners-guide-to-natural-stones", "from-wire-to-ring-how-we-make-it"],
    seo: { title: "Handmade Rings with Natural Gemstones", description: "Adjustable handmade rings in twisted brass, copper and 925 silver with garnet, moonstone, citrine, lapis and fluorite. Artisan-made in India." },
  },
  {
    slug: "rakhis",
    name: "Rakhis",
    singular: "rakhi",
    heading: "Handmade Rakhis",
    intro:
      "Rakhis made to be kept, not put away after a day. Natural stone, sealed metal and hand-twisted cotton thread, designed to be worn long after Raksha Bandhan.",
    image: img("neel-lapis-rakhi", "Lapis bead rakhi on orange thread"),
    guide: [
      { heading: "Choosing for your brother", body: "If he rarely wears jewellery, the three-bead lapis or single rudraksha rakhi is an easy first step. For someone who loves an occasion, go for the marigold or pearl flower." },
      { heading: "Turning a rakhi into a bracelet", body: "After the festival, trim the thread and tie a sliding knot. The cord softens with wear and the stones will outlast it; you can always re-thread them." },
    ],
    relatedArticles: ["festive-jewellery-for-indian-celebrations", "from-wire-to-ring-how-we-make-it"],
    seo: { title: "Handmade Rakhis with Natural Stones", description: "Handmade rakhis with lapis, carnelian, pearl and rudraksha on hand-twisted cotton thread. Made to be worn well beyond Raksha Bandhan." },
  },
];
