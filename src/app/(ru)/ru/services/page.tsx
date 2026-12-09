import { intlMetadata } from "@/components/intl/meta";
import { ServicesPage } from "@/components/intl/pages/ServicesPage";
import { ru as t } from "@/content/ru";

export const metadata = intlMetadata(t, "services");

/** Russian: the shared page in src/components/intl/pages/ServicesPage.tsx. */
export default function Page() {
  return <ServicesPage t={t} />;
}
