import { intlMetadata } from "@/components/intl/meta";
import { FaqPage } from "@/components/intl/pages/FaqPage";
import { fr as t } from "@/content/fr";

export const metadata = intlMetadata(t, "faq");

/** French: the shared page in src/components/intl/pages/FaqPage.tsx. */
export default function Page() {
  return <FaqPage t={t} />;
}
