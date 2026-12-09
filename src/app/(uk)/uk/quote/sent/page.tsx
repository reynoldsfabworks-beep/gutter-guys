import { intlMetadata } from "@/components/intl/meta";
import { QuoteSentPage } from "@/components/intl/pages/QuoteSentPage";
import { uk as t } from "@/content/uk";

export const metadata = intlMetadata(t, "quoteSent");

/** Ukrainian: the shared page in src/components/intl/pages/QuoteSentPage.tsx. */
export default function Page() {
  return <QuoteSentPage t={t} />;
}
