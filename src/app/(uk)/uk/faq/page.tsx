import { intlMetadata } from "@/components/intl/meta";
import { FaqPage } from "@/components/intl/pages/FaqPage";
import { uk as t } from "@/content/uk";

export const metadata = intlMetadata(t, "faq");

/** Ukrainian: the shared page in src/components/intl/pages/FaqPage.tsx. */
export default function Page() {
  return <FaqPage t={t} />;
}
