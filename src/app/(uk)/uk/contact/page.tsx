import { intlMetadata } from "@/components/intl/meta";
import { ContactPage } from "@/components/intl/pages/ContactPage";
import { uk as t } from "@/content/uk";

export const metadata = intlMetadata(t, "contact");

/** Ukrainian: the shared page in src/components/intl/pages/ContactPage.tsx. */
export default function Page() {
  return <ContactPage t={t} />;
}
