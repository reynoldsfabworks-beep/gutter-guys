import { intlMetadata } from "@/components/intl/meta";
import { ManagePage } from "@/components/intl/pages/ManagePage";
import { zh as t } from "@/content/zh";

export const metadata = intlMetadata(t, "bookManage");

/** Chinese: the shared page in src/components/intl/pages/ManagePage.tsx. */
export default function Page() {
  return <ManagePage t={t} />;
}
