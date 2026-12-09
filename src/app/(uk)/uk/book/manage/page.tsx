import { intlMetadata } from "@/components/intl/meta";
import { ManagePage } from "@/components/intl/pages/ManagePage";
import { uk as t } from "@/content/uk";

export const metadata = intlMetadata(t, "bookManage");

/** Ukrainian: the shared page in src/components/intl/pages/ManagePage.tsx. */
export default function Page() {
  return <ManagePage t={t} />;
}
