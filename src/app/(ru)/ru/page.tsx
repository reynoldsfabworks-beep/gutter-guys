import { intlMetadata } from "@/components/intl/meta";
import { HomePage } from "@/components/intl/pages/HomePage";
import { ru as t } from "@/content/ru";

export const metadata = intlMetadata(t, "home");

/** Russian: the shared page in src/components/intl/pages/HomePage.tsx. */
export default function Page() {
  return <HomePage t={t} />;
}
