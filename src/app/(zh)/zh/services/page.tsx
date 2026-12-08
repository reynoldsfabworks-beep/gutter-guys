import { intlMetadata } from "@/components/intl/meta";
import { ServicesPage } from "@/components/intl/pages/ServicesPage";
import { zh as t } from "@/content/zh";

export const metadata = intlMetadata(t, "services");

/** Chinese: the shared page in src/components/intl/pages/ServicesPage.tsx. */
export default function Page() {
  return <ServicesPage t={t} />;
}
