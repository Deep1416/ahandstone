import { DemoAccount } from "@/components/account/DemoAccount";
import { FirebaseAccount } from "@/components/account/FirebaseAccount";
import { RecentlyViewed } from "@/components/products/RecentlyViewed";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { firebaseEnabled } from "@/lib/firebase";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Your Account", description: "Sign in or create your AHandstone account.", path: "/account", noindex: true });

export default function AccountPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Account", path: "/account" }]} />
      <PageHeader title="Your account" />
      <div className="wrap pb-16">{firebaseEnabled ? <FirebaseAccount /> : <DemoAccount />}</div>
      <RecentlyViewed />
    </>
  );
}
