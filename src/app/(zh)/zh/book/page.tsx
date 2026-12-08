import { intlMetadata } from "@/components/intl/meta";
import { BookPage } from "@/components/intl/pages/BookPage";
import { zh as t } from "@/content/zh";

export const metadata = intlMetadata(t, "book");

/** Chinese: the shared page in src/components/intl/pages/BookPage.tsx. */
export default function Page() {
  return <BookPage t={t} />;
}
