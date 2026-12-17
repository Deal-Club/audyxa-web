import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SLPageView } from "@/components/serveur-local/sl-page";
import { SITE_URL } from "@/lib/site-config";
import { GLPI_PAGES, GLPI_SECTION, getGlpiPage, glpiHref } from "@/lib/glpi";

export const dynamicParams = false;

export function generateStaticParams() {
  return GLPI_PAGES.map((p) => ({ slug: p.path ? p.path.split("/") : [] }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const page = getGlpiPage(((await params).slug ?? []).join("/"));
  if (!page) return {};
  const url = `${SITE_URL}${glpiHref(page.path)}`;
  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    alternates: { canonical: glpiHref(page.path) },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url,
      type: "website",
      images: [{ url: `${SITE_URL}${page.hero.src}`, width: page.hero.width, height: page.hero.height, alt: page.hero.alt }],
    },
    twitter: { card: "summary_large_image", title: page.seoTitle, description: page.metaDescription },
  };
}

export default async function GlpiPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const page = getGlpiPage(((await params).slug ?? []).join("/"));
  if (!page) notFound();
  return <SLPageView page={page} section={GLPI_SECTION} />;
}
