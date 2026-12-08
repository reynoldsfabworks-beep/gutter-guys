import { intlMetadata } from "@/components/intl/meta";
import { QuoteSentPage } from "@/components/intl/pages/QuoteSentPage";
import { ar as t } from "@/content/ar";

export const metadata = intlMetadata(t, "quoteSent");

/** Arabic: the shared page in src/components/intl/pages/QuoteSentPage.tsx. */
export default function Page() {
  return <QuoteSentPage t={t} />;
}
