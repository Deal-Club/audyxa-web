import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/page-title";
import { CallToAction } from "@/components/call-to-action";
import { SLPageView } from "@/components/serveur-local/sl-page";
import { SITE_URL } from "@/lib/site-config";
import { SL_BASE, SL_PAGES, getSLPage, slHref, slPagesOfKind } from "@/lib/serveur-local";
import { QUOTE_HREF } from "@/lib/serveur-local/contact";

export const dynamicParams = false;

/** Page de liste des articles : /serveur-local/articles */
const ARTICLES_PATH = "articles";
const ARTICLES_TITLE = "Articles et guides sur le serveur local en entreprise";
const ARTICLES_SEO_TITLE = "Serveur local : articles et guides | Audyxa";
const ARTICLES_DESCRIPTION =
  "Guides Audyxa pour choisir, installer et protéger un serveur local en entreprise au Bénin et en Afrique francophone : matériel, logiciels, sauvegarde, données.";

export function generateStaticParams() {
  return [...SL_PAGES.map((p) => ({ slug: p.path ? p.path.split("/") : [] })), { slug: [ARTICLES_PATH] }];
}

function pathFrom(slug?: string[]): string {
  return (slug ?? []).join("/");
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const path = pathFrom((await params).slug);
  if (path === ARTICLES_PATH) {
    return {
      title: { absolute: ARTICLES_SEO_TITLE },
      description: ARTICLES_DESCRIPTION,
      alternates: { canonical: slHref(ARTICLES_PATH) },
      openGraph: { title: ARTICLES_SEO_TITLE, description: ARTICLES_DESCRIPTION, url: `${SITE_URL}${slHref(ARTICLES_PATH)}`, type: "website", images: [{ url: `${SITE_URL}${getSLPage("")!.hero.src}`, alt: getSLPage("")!.hero.alt }] },
    };
  }
  const page = getSLPage(path);
  if (!page) return {};
  const url = `${SITE_URL}${slHref(page.path)}`;
  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    alternates: { canonical: slHref(page.path) },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url,
      type: page.kind === "article" ? "article" : "website",
      images: [{ url: `${SITE_URL}${page.hero.src}`, width: page.hero.width, height: page.hero.height, alt: page.hero.alt }],
    },
    twitter: { card: "summary_large_image", title: page.seoTitle, description: page.metaDescription },
  };
}

function ArticlesIndex() {
  const articles = slPagesOfKind("article");
  return (
    <main>
      <PageTitle
        title={ARTICLES_TITLE}
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Serveur local", href: SL_BASE }, { label: "Articles" }]}
        currentPath={slHref(ARTICLES_PATH)}
      />
      <section className="pt-[50px] pb-[60px]">
        <div className="auto-container">
          <p className="mx-auto mb-10 max-w-[900px] text-[18px] leading-8 text-theme-1">
            Ces guides répondent aux questions que se posent les organisations avant d&apos;installer un serveur dans leurs locaux :
            faut-il choisir un serveur local ou le cloud, quel matériel retenir, quels logiciels héberger, comment sauvegarder et
            comment respecter la protection des données. Pour un projet précis, consultez notre{" "}
            <Link href={SL_BASE} className="font-semibold text-theme-2 hover:underline">
              page installation de serveur local au Bénin
            </Link>
            .
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.path}
                href={slHref(a.path)}
                className="group overflow-hidden rounded-[14px] border border-[#e2e2e2] bg-white transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
              >
                <Image src={a.hero.src} alt={a.hero.alt} width={a.hero.width} height={a.hero.height} sizes="(min-width: 1024px) 380px, 100vw" className="aspect-[16/10] h-auto w-full object-cover" />
                <div className="p-6">
                  <h2 className="mb-2 text-[18px] font-extrabold text-theme-1 group-hover:text-theme-2">{a.title}</h2>
                  <p className="mb-0 text-sm leading-6 text-body-text">{a.metaDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CallToAction title={<>Un projet de serveur local ? Parlons-en.</>} ctaHref={QUOTE_HREF} ctaLabel="Demander un devis" />
    </main>
  );
}

export default async function ServeurLocalPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const path = pathFrom((await params).slug);
  if (path === ARTICLES_PATH) return <ArticlesIndex />;
  const page = getSLPage(path);
  if (!page) notFound();
  return <SLPageView page={page} />;
}
