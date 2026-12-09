import { intlMetadata } from "@/components/intl/meta";
import { ServicesPage } from "@/components/intl/pages/ServicesPage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "services");

/** Korean: the shared page in src/components/intl/pages/ServicesPage.tsx. */
export default function Page() {
  return <ServicesPage t={t} />;
}
