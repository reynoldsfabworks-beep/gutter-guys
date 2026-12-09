import { intlMetadata } from "@/components/intl/meta";
import { AboutPage } from "@/components/intl/pages/AboutPage";
import { vi as t } from "@/content/vi";

export const metadata = intlMetadata(t, "about");

/** Vietnamese: the shared page in src/components/intl/pages/AboutPage.tsx. */
export default function Page() {
  return <AboutPage t={t} />;
}
