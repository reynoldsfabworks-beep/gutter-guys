import { intlMetadata } from "@/components/intl/meta";
import { BookPage } from "@/components/intl/pages/BookPage";
import { hi as t } from "@/content/hi";

export const metadata = intlMetadata(t, "book");

/** Hindi: the shared page in src/components/intl/pages/BookPage.tsx. */
export default function Page() {
  return <BookPage t={t} />;
}
