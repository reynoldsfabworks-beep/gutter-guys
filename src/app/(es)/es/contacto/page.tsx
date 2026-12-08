import { intlMetadata } from "@/components/intl/meta";
import { ContactPage } from "@/components/intl/pages/ContactPage";
import { es as t } from "@/content/es";

export const metadata = intlMetadata(t, "contact");

/** Spanish: the shared page in src/components/intl/pages/ContactPage.tsx. */
export default function Page() {
  return <ContactPage t={t} />;
}
