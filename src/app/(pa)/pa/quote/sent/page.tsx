import { intlMetadata } from "@/components/intl/meta";
import { QuoteSentPage } from "@/components/intl/pages/QuoteSentPage";
import { pa as t } from "@/content/pa";

export const metadata = intlMetadata(t, "quoteSent");

/** Punjabi: the shared page in src/components/intl/pages/QuoteSentPage.tsx. */
export default function Page() {
  return <QuoteSentPage t={t} />;
}
