import { intlMetadata } from "@/components/intl/meta";
import { ContactPage } from "@/components/intl/pages/ContactPage";
import { fr as t } from "@/content/fr";

export const metadata = intlMetadata(t, "contact");

/** French: the shared page in src/components/intl/pages/ContactPage.tsx. */
export default function Page() {
  return <ContactPage t={t} />;
}
