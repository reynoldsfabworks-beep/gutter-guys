import { intlMetadata } from "@/components/intl/meta";
import { BookPage } from "@/components/intl/pages/BookPage";
import { ru as t } from "@/content/ru";

export const metadata = intlMetadata(t, "book");

/** Russian: the shared page in src/components/intl/pages/BookPage.tsx. */
export default function Page() {
  return <BookPage t={t} />;
}
