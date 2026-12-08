import { intlMetadata } from "@/components/intl/meta";
import { HomePage } from "@/components/intl/pages/HomePage";
import { zh as t } from "@/content/zh";

export const metadata = intlMetadata(t, "home");

/** Chinese: the shared page in src/components/intl/pages/HomePage.tsx. */
export default function Page() {
  return <HomePage t={t} />;
}
