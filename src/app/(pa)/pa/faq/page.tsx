import { intlMetadata } from "@/components/intl/meta";
import { FaqPage } from "@/components/intl/pages/FaqPage";
import { pa as t } from "@/content/pa";

export const metadata = intlMetadata(t, "faq");

/** Punjabi: the shared page in src/components/intl/pages/FaqPage.tsx. */
export default function Page() {
  return <FaqPage t={t} />;
}
