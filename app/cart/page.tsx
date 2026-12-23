import { CartView } from "@/components/cart/CartView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Your Cart", description: "Review the handmade pieces in your AHandstone cart.", path: "/cart", noindex: true });

export default function CartPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Cart", path: "/cart" }]} />
      <PageHeader title="Your cart" />
      <div className="wrap pb-20"><CartView /></div>
    </>
  );
}
