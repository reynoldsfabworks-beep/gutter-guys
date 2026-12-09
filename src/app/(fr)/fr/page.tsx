import { intlMetadata } from "@/components/intl/meta";
import { HomePage } from "@/components/intl/pages/HomePage";
import { fr as t } from "@/content/fr";

export const metadata = intlMetadata(t, "home");

/** French: the shared page in src/components/intl/pages/HomePage.tsx. */
export default function Page() {
  return <HomePage t={t} />;
}
