import { ordersEnabled } from "@/lib/orders";
import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Price } from "@/components/products/Price";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductGrid } from "@/components/products/ProductGrid";
import { PurchasePanel } from "@/components/products/PurchasePanel";
import { TrackProduct } from "@/components/analytics/Track";
import { RecentlyViewed } from "@/components/products/RecentlyViewed";
import { Reviews } from "@/components/products/Reviews";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { returns, shipping } from "@/data/site";
import { getCategory, getProduct, getProducts, getRelatedProducts, toCard } from "@/lib/catalog";
import { productSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getProducts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? pageMetadata({ ...product.seo, path: `/product/${product.slug}`, image: product.images[0] }) : {};
}

const Panel = ({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) => (
  <details open={open} className="group">
    <summary className="flex min-h-14 items-center justify-between font-serif text-[1.4rem] font-semibold text-teal">
      {title}<Plus className="size-5 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
    </summary>
    <div className="space-y-2 pb-5">{children}</div>
  </details>
);

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const isRakhi = product.category === "rakhis";

  return (
    <>
      <Breadcrumbs items={[{ name: "Shop", path: "/shop" }, { name: category.name, path: `/shop/${category.slug}` }, { name: product.name, path: `/product/${product.slug}` }]} />
      <div className="wrap grid gap-8 pb-16 pt-3 sm:pt-6 lg:grid-cols-2 lg:gap-16 lg:pb-24">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <h1 className="text-[2.5rem] sm:text-[3.4rem]">{product.name}</h1>
          <p className="mb-4 mt-2 text-lg">{product.summary}</p>
          <Price price={product.price} compareAtPrice={product.compareAtPrice} large />
          <p className="mb-4 text-[0.95rem] text-brown-deep">Inclusive of all taxes.{!ordersEnabled && " Sample price for demonstration."}</p>
          <PurchasePanel product={toCard(product)} />
          <div className="mt-8 space-y-4 text-[1.1rem]">{product.description.map((d) => <p key={d}>{d}</p>)}</div>
          <div className="mt-7 divide-y divide-line border-y border-line">
            <Panel title="Materials and stone" open>
              <p><strong>Metal:</strong> {product.materialNote}</p>
              <p><strong>{product.stone}:</strong> {product.stoneNote}</p>
            </Panel>
            <Panel title="Dimensions" open>
              <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-1">
                {product.dimensions.map((d) => <div key={d.label} className="contents"><dt className="text-brown-deep">{d.label}</dt><dd>{d.value}</dd></div>)}
              </dl>
            </Panel>
            <Panel title="Shipping and returns">
              <p>Packed in {shipping.dispatchDays} working days, then {shipping.deliveryDays} working days to reach you. Shipping is {formatPrice(shipping.flatRate)}, or free above {formatPrice(shipping.freeAbove)}.</p>
              <p>{isRakhi ? "Rakhis cannot be returned unless they arrive damaged." : `Return unworn pieces within ${returns.windowDays} days of delivery.`} Read the <Link href="/shipping-policy" className="link">shipping</Link> and <Link href="/return-policy" className="link">return</Link> policies.</p>
            </Panel>
            <Panel title="Care instructions">
              <ul className="list-disc space-y-1 pl-5 marker:text-teal">
                <li>Keep it away from water, perfume and sunscreen.</li>
                <li>Wipe with a soft dry cloth after wearing.</li>
                <li>{isRakhi ? "Do not soak the thread. Re-tie or trim it as it softens." : "Store it on its own, in a pouch or lined box."}</li>
              </ul>
              <p><Link href="/journal/caring-for-brass-copper-and-silver" className="link">Read the full care guide</Link></p>
            </Panel>
          </div>
        </div>
      </div>
      <Reviews slug={product.slug} name={product.name} />
      <section className="wrap section" aria-labelledby="related-heading">
        <h2 id="related-heading" className="mb-7 text-4xl">You may also like</h2>
        <ProductGrid products={getRelatedProducts(product).map(toCard)} />
        <p className="mt-8">Or browse all <Link href={`/shop/${category.slug}`} className="link">{category.heading.toLowerCase()}</Link>.</p>
      </section>
      <RecentlyViewed current={product.slug} />
      <TrackProduct slug={product.slug} name={product.name} price={product.price} category={product.category} />
      <JsonLd data={productSchema(product, category.name)} />
    </>
  );
}
