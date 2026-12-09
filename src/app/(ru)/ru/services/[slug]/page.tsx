import type { Metadata } from "next";
import {
  ServiceDetailPage,
  serviceDetailMetadata,
  serviceDetailParams,
} from "@/components/intl/pages/ServiceDetailPage";
import { ru as t } from "@/content/ru";

// The whole page depends on the slug, so a shared App Shell would be empty.
export const instant = false;

export function generateStaticParams() {
  return serviceDetailParams(t);
}

export async function generateMetadata({
  params,
}: PageProps<"/ru/services/[slug]">): Promise<Metadata> {
  return serviceDetailMetadata(t, (await params).slug);
}

/** Russian: the shared page in src/components/intl/pages/ServiceDetailPage.tsx. */
export default async function Page({
  params,
}: PageProps<"/ru/services/[slug]">) {
  return <ServiceDetailPage t={t} slug={(await params).slug} />;
}
