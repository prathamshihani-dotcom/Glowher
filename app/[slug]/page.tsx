import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GlowherPageTemplate from "@/components/GlowherPageTemplate";
import { glowherLandingPages, getGlowherLandingPage } from "@/lib/landingPages";

const BASE_URL = "https://glowher.yogher.in";

export const dynamicParams = false;

export function generateStaticParams() {
  return glowherLandingPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getGlowherLandingPage(params.slug);
  if (!page) return {};
  const url = `${BASE_URL}/${page.slug}/`;
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    keywords: null,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      images: [`${BASE_URL}/brand/glowher-logo.png`],
    },
  };
}

export default function LandingPage({ params }: { params: { slug: string } }) {
  const page = getGlowherLandingPage(params.slug);
  if (!page) notFound();
  return <GlowherPageTemplate page={page} />;
}
