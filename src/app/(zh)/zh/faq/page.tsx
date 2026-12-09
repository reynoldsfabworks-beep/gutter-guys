import { intlMetadata } from "@/components/intl/meta";
import { FaqPage } from "@/components/intl/pages/FaqPage";
import { zh as t } from "@/content/zh";

export const metadata = intlMetadata(t, "faq");

/** Chinese: the shared page in src/components/intl/pages/FaqPage.tsx. */
export default function Page() {
  return <FaqPage t={t} />;
}
