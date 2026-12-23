import { notFound } from "next/navigation";
import { OwnerOrders } from "@/components/orders/OwnerOrders";
import { PageHeader } from "@/components/ui/PageHeader";
import { ordersEnabled } from "@/lib/orders";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Shop Orders", description: "Private page for the shop owner.", path: "/admin/orders", noindex: true });

export default function OrdersPage() {
  if (!ordersEnabled) notFound();
  return (
    <>
      <PageHeader title="Shop orders" />
      <div className="wrap pb-20"><OwnerOrders /></div>
    </>
  );
}
