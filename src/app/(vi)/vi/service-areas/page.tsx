import { intlMetadata } from "@/components/intl/meta";
import { AreasPage } from "@/components/intl/pages/AreasPage";
import { vi as t } from "@/content/vi";

export const metadata = intlMetadata(t, "areas");

/** Vietnamese: the shared page in src/components/intl/pages/AreasPage.tsx. */
export default function Page() {
  return <AreasPage t={t} />;
}
