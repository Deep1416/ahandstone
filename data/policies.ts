import { customerReviews } from "./reviews";
import { analyticsEnabled } from "@/lib/analytics";
import { ordersEnabled } from "@/lib/orders";
import { firebaseEnabled } from "@/lib/firebase";
import { emailEnabled } from "@/lib/server/email-enabled";
import { returns, shipping } from "./site";

export interface Policy {
  title: string;
  path: string;
  intro: string;
  seoDescription: string;
  sections: { heading: string; body: string[] }[];
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const policies = {
  shipping: {
    title: "Shipping Policy",
    path: "/shipping-policy",
    intro: "How long your piece takes to reach you, and what it costs.",
    seoDescription: `Anjanneya shipping within India: flat ${inr(shipping.flatRate)}, free above ${inr(shipping.freeAbove)}, with dispatch and delivery times explained.`,
    sections: [
      { heading: "Where we ship", body: ["We currently ship to addresses within India. For international requests, please write to us before ordering."] },
      { heading: "Cost", body: [`Shipping is a flat ${inr(shipping.flatRate)} per order. Orders of ${inr(shipping.freeAbove)} or more ship free.`] },
      { heading: "Timing", body: [`Orders are packed within ${shipping.dispatchDays} working days. Delivery usually takes a further ${shipping.deliveryDays} working days, and may be longer for remote pin codes or during festivals.`] },
      { heading: "Lost or delayed parcels", body: ["If tracking has not moved for five working days, contact us and we will follow up with the courier for you."] },
    ],
  },
  returns: {
    title: "Return Policy",
    path: "/return-policy",
    intro: "If something is not right, we want to put it right.",
    seoDescription: `Return unworn Anjanneya jewellery within ${returns.windowDays} days of delivery. See which pieces qualify, how refunds work and what to do about damage.`,
    sections: [
      { heading: "Returns", body: [`You can return unworn pieces within ${returns.windowDays} days of delivery, in their original packaging.`, "Custom orders and earrings with a broken hygiene seal cannot be returned unless they arrive damaged."] },
      { heading: "Damaged pieces", body: ["Send a photograph within 48 hours of delivery. We will offer a repair, replacement or full refund, and cover the return postage."] },
      { heading: "Natural variation", body: ["Differences in colour, veining and shape are part of natural stone and handwork. They are not treated as defects, but unworn pieces can still be returned within the window above."] },
      { heading: "Refunds", body: ["Once a return reaches us and is checked, refunds go back to the original payment method within 7 working days. Original shipping charges are not refunded unless the piece was damaged."] },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    path: "/privacy-policy",
    intro: "What this website stores, and what it does not.",
    seoDescription: "How the Anjanneya website handles your information, including what is kept in your browser and what is and is not collected.",
    sections: [
      { heading: "What is stored in your browser", body: ["Your cart, wishlist, recently viewed pieces and optional display name are saved in your browser’s local storage. They stay on your device. Clearing your browser data removes them."] },
      ...(firebaseEnabled
        ? [{ heading: "If you create an account", body: ["Accounts are optional. Sign-in is provided by Firebase Authentication, a Google service. It stores your name, email address, sign-in method, sign-in times and, if you use one, a securely hashed password. We never see your password.", "You can delete your account at any time from the account page. Your cart and wishlist are not linked to it.", ...(ordersEnabled ? ["Orders you place while signed in are linked to your account so you can see them there. Deleting your account does not delete past orders, so contact us if you want those removed too."] : [])] }]
        : []),
      ...(analyticsEnabled
        ? [{ heading: "Analytics cookies", body: ["If you accept, we use Google Analytics to see which pages and pieces are popular, how visitors find us, and what is added to the cart or ordered. It sets cookies whose names begin with _ga and sends Google details such as the page address, your searches here, your device type and your approximate location.", "We do not send Google your name, email address, phone number, delivery address or payment reference, and we do not use it for advertising.", "If you choose No thanks, Google Analytics is never loaded. You can change your mind at any time with Cookie choices at the bottom of every page."] }]
        : []),
      ...(emailEnabled
        ? [{ heading: "When you send us a message", body: ["The contact form sends your name, email address and message to our Gmail inbox, a Google service. We use them only to answer you. The website itself keeps no copy. To have your message deleted, contact us."] }]
        : []),
      ...(ordersEnabled
        ? [
            { heading: "When you place an order", body: ["We collect your name, email address, mobile number, delivery address, any gift note, what you bought and your UPI reference number. We use them to check your payment, deliver your order and contact you about it.", "Orders are stored in Google Cloud Firestore and order emails are sent through Gmail, both Google services. We share your name, address and phone number with the courier who delivers your parcel.", "You pay in your own UPI app. This website never sees your UPI PIN or bank account details. Until you finish checking out, your details are also kept in your browser tab.", "To ask for a copy of your order details, or to have them deleted, contact us. We may need to keep some records for tax purposes."] },
            { heading: "What we do not collect", body: [`${analyticsEnabled ? "We use no advertising trackers" : "We use no analytics or advertising trackers"}. Details typed into the ${emailEnabled ? "newsletter form" : "contact and newsletter forms"} are checked in your browser and then discarded.`] },
          ]
        : [
            { heading: "What we do not collect", body: [`This demo store has no order database${analyticsEnabled ? " or advertising trackers" : ", analytics or advertising trackers"}. Details typed into the ${emailEnabled ? "newsletter" : "contact, newsletter"} and checkout forms are checked in your browser and then discarded.`] },
            { heading: "When the store goes live", body: ["Taking real orders will mean collecting names, addresses and contact details, and sharing them with payment and delivery partners. This policy must be updated to describe that before launch."] },
          ]),
      { heading: "Links to other sites", body: ["Our social media links lead to services with their own privacy policies."] },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    path: "/terms-and-conditions",
    intro: "The ground rules for using this website.",
    seoDescription: "Terms for using the Anjanneya website, covering orders, handmade variation, intellectual property and liability.",
    sections: [
      ordersEnabled
        ? { heading: "Orders and payment", body: ["You pay by UPI and send us the payment reference. Your order is accepted once we have checked that the full amount has arrived and emailed you to confirm.", "If a piece has already sold, or we cannot send it, we will refund you in full."] }
        : { heading: "About this website", body: [`This is a demonstration store. Products, prices${customerReviews.length ? " and stock levels" : ", stock levels and reviews"} are samples. No contract of sale is formed by using the demo checkout.`] },
      { heading: "Handmade products", body: ["Each piece is made by hand with natural materials. Photographs are a close guide, not an exact match, and measurements may vary slightly."] },
      { heading: "Stone traditions", body: ["Any reference to the traditional meaning of a stone is cultural. We make no medical or healing claims."] },
      { heading: "Our content", body: ["The Anjanneya name, sparrow illustration, photographs and text belong to the brand and may not be reused without permission."] },
      { heading: "Changes", body: ["These terms may be updated from time to time. The version on this page is the current one."] },
    ],
  },
} satisfies Record<string, Policy>;
