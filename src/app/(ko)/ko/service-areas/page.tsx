import { intlMetadata } from "@/components/intl/meta";
import { AreasPage } from "@/components/intl/pages/AreasPage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "areas");

/** Korean: the shared page in src/components/intl/pages/AreasPage.tsx. */
export default function Page() {
  return <AreasPage t={t} />;
}
