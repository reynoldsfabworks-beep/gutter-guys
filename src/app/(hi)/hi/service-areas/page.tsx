import { intlMetadata } from "@/components/intl/meta";
import { AreasPage } from "@/components/intl/pages/AreasPage";
import { hi as t } from "@/content/hi";

export const metadata = intlMetadata(t, "areas");

/** Hindi: the shared page in src/components/intl/pages/AreasPage.tsx. */
export default function Page() {
  return <AreasPage t={t} />;
}
