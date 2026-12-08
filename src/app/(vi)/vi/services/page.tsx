import { intlMetadata } from "@/components/intl/meta";
import { ServicesPage } from "@/components/intl/pages/ServicesPage";
import { vi as t } from "@/content/vi";

export const metadata = intlMetadata(t, "services");

/** Vietnamese: the shared page in src/components/intl/pages/ServicesPage.tsx. */
export default function Page() {
  return <ServicesPage t={t} />;
}
