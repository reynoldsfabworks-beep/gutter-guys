import { intlMetadata } from "@/components/intl/meta";
import { BookPage } from "@/components/intl/pages/BookPage";
import { fr as t } from "@/content/fr";

export const metadata = intlMetadata(t, "book");

/** French: the shared page in src/components/intl/pages/BookPage.tsx. */
export default function Page() {
  return <BookPage t={t} />;
}
