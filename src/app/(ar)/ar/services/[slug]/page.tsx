import type { Metadata } from "next";
import {
  ServiceDetailPage,
  serviceDetailMetadata,
  serviceDetailParams,
} from "@/components/intl/pages/ServiceDetailPage";
import { ar as t } from "@/content/ar";

// The whole page depends on the slug, so a shared App Shell would be empty.
export const instant = false;

export function generateStaticParams() {
  return serviceDetailParams(t);
}

export async function generateMetadata({
  params,
}: PageProps<"/ar/services/[slug]">): Promise<Metadata> {
  return serviceDetailMetadata(t, (await params).slug);
}

/** Arabic: the shared page in src/components/intl/pages/ServiceDetailPage.tsx. */
export default async function Page({
  params,
}: PageProps<"/ar/services/[slug]">) {
  return <ServiceDetailPage t={t} slug={(await params).slug} />;
}
