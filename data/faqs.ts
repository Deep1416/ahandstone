import type { Faq } from "@/types";
import { returns, shipping } from "./site";

export const faqs: Faq[] = [
  { group: "Our jewellery", question: "Are your stones natural?", answer: "Yes. We use natural stones and crystals, so colour, veining and shape vary slightly from the photographs. Where a stone has been treated, such as stabilised turquoise, we say so on the product page." },
  { group: "Our jewellery", question: "Is every piece really one of a kind?", answer: "Every stone is. Designs may be repeated in small batches, but because each stone and wrap is different, no two finished pieces are identical." },
  { group: "Our jewellery", question: "Will the metal tarnish?", answer: "Our brass and copper pieces have a clear protective seal that makes them tarnish-resistant, not tarnish-proof. Keeping them dry and away from perfume will help the finish last." },
  { group: "Our jewellery", question: "Are the earrings safe for sensitive ears?", answer: "Our ear wires are nickel-free brass or 925 silver. If you react easily to metals, we suggest choosing a silver pair." },
  { group: "Orders & shipping", question: "How long does delivery take?", answer: `Orders are packed in ${shipping.dispatchDays} working days and usually arrive ${shipping.deliveryDays} working days after dispatch, depending on your pin code.` },
  { group: "Orders & shipping", question: "How much is shipping?", answer: `Shipping within India is a flat ₹${shipping.flatRate}, and free on orders of ₹${shipping.freeAbove.toLocaleString("en-IN")} or more.` },
  { group: "Orders & shipping", question: "Can I add a gift note?", answer: "Yes. Add your message in the gift note field at checkout and we will write it by hand on a card." },
  { group: "Care & returns", question: "How do I clean my jewellery?", answer: "Wipe it with a soft, dry cloth after wearing. Avoid soaking, ultrasonic cleaners and chemical dips, especially for pearls, turquoise, lapis and threaded pieces." },
  { group: "Care & returns", question: "What is your return policy?", answer: `Unworn pieces can be returned within ${returns.windowDays} days of delivery in their original packaging. Rakhis and custom pieces cannot be returned unless they arrive damaged.` },
  { group: "Care & returns", question: "My piece arrived damaged. What should I do?", answer: "Send us a photograph within 48 hours of delivery along with your order details, and we will arrange a repair, replacement or refund." },
];
