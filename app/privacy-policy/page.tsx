import { PolicyPage } from "@/components/layout/PolicyPage";
import { policies } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";

const policy = policies.privacy;
export const metadata = pageMetadata({ title: policy.title, description: policy.seoDescription, path: policy.path });

export default function PrivacyPolicyPage() {
  return <PolicyPage policy={policy} />;
}
