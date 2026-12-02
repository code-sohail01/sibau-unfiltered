import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeaturePreview } from "@/components/feature-preview";
import { previews, type PreviewSlug } from "@/lib/previews";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(previews).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preview = previews[slug as PreviewSlug];
  return {
    title: preview
      ? `${preview.title} | SIBAU Unfiltered`
      : "Page not found | SIBAU Unfiltered",
  };
}

export default async function PreviewRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(slug in previews)) notFound();
  return <FeaturePreview slug={slug as PreviewSlug} />;
}
