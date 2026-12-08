import { intlMetadata } from "@/components/intl/meta";
import { BookPage } from "@/components/intl/pages/BookPage";
import { es as t } from "@/content/es";

export const metadata = intlMetadata(t, "book");

/** Spanish: the shared page in src/components/intl/pages/BookPage.tsx. */
export default function Page() {
  return <BookPage t={t} />;
}
