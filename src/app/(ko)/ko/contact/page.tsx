import { intlMetadata } from "@/components/intl/meta";
import { ContactPage } from "@/components/intl/pages/ContactPage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "contact");

/** Korean: the shared page in src/components/intl/pages/ContactPage.tsx. */
export default function Page() {
  return <ContactPage t={t} />;
}
