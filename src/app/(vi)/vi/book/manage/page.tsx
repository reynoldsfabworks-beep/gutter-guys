import { intlMetadata } from "@/components/intl/meta";
import { ManagePage } from "@/components/intl/pages/ManagePage";
import { vi as t } from "@/content/vi";

export const metadata = intlMetadata(t, "bookManage");

/** Vietnamese: the shared page in src/components/intl/pages/ManagePage.tsx. */
export default function Page() {
  return <ManagePage t={t} />;
}
