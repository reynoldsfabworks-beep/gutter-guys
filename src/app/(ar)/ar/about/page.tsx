import { intlMetadata } from "@/components/intl/meta";
import { AboutPage } from "@/components/intl/pages/AboutPage";
import { ar as t } from "@/content/ar";

export const metadata = intlMetadata(t, "about");

/** Arabic: the shared page in src/components/intl/pages/AboutPage.tsx. */
export default function Page() {
  return <AboutPage t={t} />;
}
