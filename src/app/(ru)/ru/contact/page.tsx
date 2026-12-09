import { intlMetadata } from "@/components/intl/meta";
import { ContactPage } from "@/components/intl/pages/ContactPage";
import { ru as t } from "@/content/ru";

export const metadata = intlMetadata(t, "contact");

/** Russian: the shared page in src/components/intl/pages/ContactPage.tsx. */
export default function Page() {
  return <ContactPage t={t} />;
}
