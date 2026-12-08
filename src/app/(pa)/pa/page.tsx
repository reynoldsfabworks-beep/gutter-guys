import { intlMetadata } from "@/components/intl/meta";
import { HomePage } from "@/components/intl/pages/HomePage";
import { pa as t } from "@/content/pa";

export const metadata = intlMetadata(t, "home");

/** Punjabi: the shared page in src/components/intl/pages/HomePage.tsx. */
export default function Page() {
  return <HomePage t={t} />;
}
