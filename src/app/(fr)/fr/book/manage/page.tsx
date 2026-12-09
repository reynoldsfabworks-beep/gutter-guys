import { intlMetadata } from "@/components/intl/meta";
import { ManagePage } from "@/components/intl/pages/ManagePage";
import { fr as t } from "@/content/fr";

export const metadata = intlMetadata(t, "bookManage");

/** French: the shared page in src/components/intl/pages/ManagePage.tsx. */
export default function Page() {
  return <ManagePage t={t} />;
}
