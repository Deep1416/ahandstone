import { FacebookIcon, InstagramIcon, PinterestIcon } from "@/components/ui/icons";
import { site } from "@/data/site";

/** Only networks with a profile link in data/site.ts are shown. */
export const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "Pinterest", href: site.social.pinterest, Icon: PinterestIcon },
].filter((s) => s.href);

const digits = site.contact.whatsapp.replace(/\D/g, "");
export const whatsappLink = `https://wa.me/${digits}`;
