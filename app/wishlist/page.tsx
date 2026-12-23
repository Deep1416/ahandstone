import { WishlistView } from "@/components/products/WishlistView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Your Wishlist", description: "Handmade pieces you have saved on this device.", path: "/wishlist", noindex: true });

export default function WishlistPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Wishlist", path: "/wishlist" }]} />
      <PageHeader title="Your wishlist" />
      <div className="wrap pb-20"><WishlistView /></div>
    </>
  );
}
