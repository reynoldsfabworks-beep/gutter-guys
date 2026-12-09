import { intlMetadata } from "@/components/intl/meta";
import { QuotePage } from "@/components/intl/pages/QuotePage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "quote");

/** Korean: the shared page in src/components/intl/pages/QuotePage.tsx. */
export default function Page() {
  return <QuotePage t={t} />;
}
