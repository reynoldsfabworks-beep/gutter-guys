import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { titleSuffix } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `Page not found${titleSuffix}` },
  robots: { index: false, follow: true },
};

/** For a page that calls notFound(), e.g. a guide that does not exist. */
export default function NotFound() {
  return <NotFoundContent />;
}
