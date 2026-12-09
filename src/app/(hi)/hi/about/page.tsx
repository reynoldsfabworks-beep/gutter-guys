import { intlMetadata } from "@/components/intl/meta";
import { AboutPage } from "@/components/intl/pages/AboutPage";
import { hi as t } from "@/content/hi";

export const metadata = intlMetadata(t, "about");

/** Hindi: the shared page in src/components/intl/pages/AboutPage.tsx. */
export default function Page() {
  return <AboutPage t={t} />;
}
