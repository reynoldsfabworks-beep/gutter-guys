import { intlMetadata } from "@/components/intl/meta";
import { FaqPage } from "@/components/intl/pages/FaqPage";
import { es as t } from "@/content/es";

export const metadata = intlMetadata(t, "faq");

/** Spanish: the shared page in src/components/intl/pages/FaqPage.tsx. */
export default function Page() {
  return <FaqPage t={t} />;
}
