import { intlMetadata } from "@/components/intl/meta";
import { AreasPage } from "@/components/intl/pages/AreasPage";
import { ru as t } from "@/content/ru";

export const metadata = intlMetadata(t, "areas");

/** Russian: the shared page in src/components/intl/pages/AreasPage.tsx. */
export default function Page() {
  return <AreasPage t={t} />;
}
