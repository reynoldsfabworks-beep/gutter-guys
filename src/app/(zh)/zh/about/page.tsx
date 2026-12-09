import { intlMetadata } from "@/components/intl/meta";
import { AboutPage } from "@/components/intl/pages/AboutPage";
import { zh as t } from "@/content/zh";

export const metadata = intlMetadata(t, "about");

/** Chinese: the shared page in src/components/intl/pages/AboutPage.tsx. */
export default function Page() {
  return <AboutPage t={t} />;
}
