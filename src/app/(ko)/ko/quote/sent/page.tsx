import { intlMetadata } from "@/components/intl/meta";
import { QuoteSentPage } from "@/components/intl/pages/QuoteSentPage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "quoteSent");

/** Korean: the shared page in src/components/intl/pages/QuoteSentPage.tsx. */
export default function Page() {
  return <QuoteSentPage t={t} />;
}
