import { intlMetadata } from "@/components/intl/meta";
import { ManagePage } from "@/components/intl/pages/ManagePage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "bookManage");

/** Korean: the shared page in src/components/intl/pages/ManagePage.tsx. */
export default function Page() {
  return <ManagePage t={t} />;
}
