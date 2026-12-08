import { intlMetadata } from "@/components/intl/meta";
import { QuoteSentPage } from "@/components/intl/pages/QuoteSentPage";
import { tl as t } from "@/content/tl";

export const metadata = intlMetadata(t, "quoteSent");

/** Tagalog: the shared page in src/components/intl/pages/QuoteSentPage.tsx. */
export default function Page() {
  return <QuoteSentPage t={t} />;
}
