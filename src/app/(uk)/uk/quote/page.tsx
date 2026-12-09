import { intlMetadata } from "@/components/intl/meta";
import { QuotePage } from "@/components/intl/pages/QuotePage";
import { uk as t } from "@/content/uk";

export const metadata = intlMetadata(t, "quote");

/** Ukrainian: the shared page in src/components/intl/pages/QuotePage.tsx. */
export default function Page() {
  return <QuotePage t={t} />;
}
