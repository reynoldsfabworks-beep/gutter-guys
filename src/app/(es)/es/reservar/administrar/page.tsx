import { intlMetadata } from "@/components/intl/meta";
import { ManagePage } from "@/components/intl/pages/ManagePage";
import { es as t } from "@/content/es";

export const metadata = intlMetadata(t, "bookManage");

/** Spanish: the shared page in src/components/intl/pages/ManagePage.tsx. */
export default function Page() {
  return <ManagePage t={t} />;
}
