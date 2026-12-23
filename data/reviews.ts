export interface CustomerReview {
  /** First name, or how the customer is happy to be named. */
  name: string;
  /** Their own words. */
  text: string;
  /** City, if they are happy to share it. */
  place?: string;
  /** 1 to 5, only if the customer gave a rating. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** The last part of the product's web address, for example "teal-river-pendant". Also shows the review on that page. */
  product?: string;
}

/**
 * REAL CUSTOMER REVIEWS, newest first. Add only words a real customer gave you and agreed to share.
 * Once there is one here, every sample review disappears from the site.
 *
 * Copy this between the square brackets and fill it in:
 *   { name: "First name", place: "City", rating: 5, product: "teal-river-pendant", text: "What they said." },
 */
export const customerReviews: CustomerReview[] = [
];

/**
 * SAMPLE CONTENT for layout only. These are not real customers, are labelled as samples
 * wherever they appear, and are never included in structured data.
 */
export const testimonials: CustomerReview[] = [
  { name: "Ananya (sample)", place: "Pune", rating: 5, product: "first-light-fluorite-ring", text: "The stone is even prettier in daylight. You can tell someone took their time with it." },
  { name: "Rohan (sample)", place: "Delhi", rating: 5, product: "neel-lapis-rakhi", text: "My sister tied this on me in August and I still have it on my wrist." },
  { name: "Meera (sample)", place: "Jaipur", rating: 5, product: "noor-pearl-jhumkas", text: "Light, balanced, and the pearls make the sweetest little sound when I turn my head." },
  { name: "Kavya (sample)", place: "Bengaluru", rating: 4, product: "teal-river-pendant", text: "The colour is a touch deeper than on my screen, and I like it more for that." },
  { name: "Farah (sample)", place: "Lucknow", rating: 5, product: "meadow-aventurine-bracelet", text: "I wear it to work most days. It is comfortable and goes with all my cotton kurtas." },
  { name: "Nikhil (sample)", place: "Mumbai", rating: 4, product: "monsoon-lapis-bracelet", text: "Bought as a gift for my mother. It took a few days to arrive, but she loves the blue." },
];

export const sampleReviews = [
  { author: "Sample review", title: "Lovely everyday piece", body: "Comfortable, well finished and arrived in a pretty box. The colour is a touch deeper than on my screen, which I like.", rating: 5 },
  { author: "Sample review", title: "Beautiful, with a small wait", body: "Took a few days to dispatch because it is made by hand. Worth it. The details look better up close than in photos.", rating: 4 },
];
