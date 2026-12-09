import { intlMetadata } from "@/components/intl/meta";
import { AboutPage } from "@/components/intl/pages/AboutPage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "about");

/** Korean: the shared page in src/components/intl/pages/AboutPage.tsx. */
export default function Page() {
  return <AboutPage t={t} />;
}
