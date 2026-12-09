import { intlMetadata } from "@/components/intl/meta";
import { HomePage } from "@/components/intl/pages/HomePage";
import { uk as t } from "@/content/uk";

export const metadata = intlMetadata(t, "home");

/** Ukrainian: the shared page in src/components/intl/pages/HomePage.tsx. */
export default function Page() {
  return <HomePage t={t} />;
}
