import { intlMetadata } from "@/components/intl/meta";
import { ServicesPage } from "@/components/intl/pages/ServicesPage";
import { fr as t } from "@/content/fr";

export const metadata = intlMetadata(t, "services");

/** French: the shared page in src/components/intl/pages/ServicesPage.tsx. */
export default function Page() {
  return <ServicesPage t={t} />;
}
