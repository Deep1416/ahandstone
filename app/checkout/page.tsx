import { TrackCheckout } from "@/components/analytics/Track";
import { DemoCheckout } from "@/components/checkout/DemoCheckout";
import { QrCheckout } from "@/components/checkout/QrCheckout";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { ordersEnabled } from "@/lib/orders";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: ordersEnabled ? "Checkout" : "Demo Checkout", description: ordersEnabled ? "Enter your delivery details and pay by UPI." : "A demonstration checkout. No payment is taken and no order is placed.", path: "/checkout", noindex: true });

export default function CheckoutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Cart", path: "/cart" }, { name: "Checkout", path: "/checkout" }]} />
      <TrackCheckout />
      <PageHeader title="Checkout" />
      <div className="wrap pb-20">{ordersEnabled ? <QrCheckout /> : <DemoCheckout />}</div>
    </>
  );
}
