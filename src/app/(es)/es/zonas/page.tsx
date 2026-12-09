import { intlMetadata } from "@/components/intl/meta";
import { AreasPage } from "@/components/intl/pages/AreasPage";
import { es as t } from "@/content/es";

export const metadata = intlMetadata(t, "areas");

/** Spanish: the shared page in src/components/intl/pages/AreasPage.tsx. */
export default function Page() {
  return <AreasPage t={t} />;
}
