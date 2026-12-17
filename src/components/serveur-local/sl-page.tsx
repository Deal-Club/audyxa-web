import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageTitle } from "@/components/page-title";
import { SectionTitle } from "@/components/section-title";
import { CallToAction } from "@/components/call-to-action";
import { RichText } from "@/components/rich-text";
import { AUTHOR_URL, SITE_LOGO_URL, SITE_URL } from "@/lib/site-config";
import { PHONE_DISPLAY, PHONE_HREF, QUOTE_HREF, whatsappHref } from "@/lib/serveur-local/contact";
import { getSLPage, slBreadcrumbs, slHref } from "@/lib/serveur-local";
import type { SLBlock, SLImage, SLPage } from "@/lib/serveur-local/types";

function Figure({ image, priority = false }: { image: SLImage; priority?: boolean }) {
  return (
    <figure className="mb-0">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-auto w-full rounded-[14px] object-cover"
      />
      {image.credit ? (
        <figcaption className="mt-2 text-xs leading-5 text-body-text">
          Photo d&apos;illustration :{" "}
          {image.sourceUrl ? (
            <a href={image.sourceUrl} rel="nofollow noopener" target="_blank" className="underline hover:text-theme-2">
              {image.credit}
            </a>
          ) : (
            image.credit
          )}
          {image.license ? (
            <>
              ,{" "}
              {image.licenseUrl ? (
                <a href={image.licenseUrl} rel="license nofollow noopener" target="_blank" className="underline hover:text-theme-2">
                  {image.license}
                </a>
              ) : (
                image.license
              )}
            </>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Paramètres propres à une section (Serveur local, GLPI...). */
export interface SLSection {
  getPage: (path: string) => SLPage | undefined;
  href: (path: string) => string;
  breadcrumbs: (page: SLPage) => { label: string; href?: string }[];
  serviceType: string;
  relatedTitle: string;
  ctaTitle: ReactNode;
}

export const SL_SECTION: SLSection = {
  getPage: getSLPage,
  href: slHref,
  breadcrumbs: slBreadcrumbs,
  serviceType: "Installation et maintenance de serveur local en entreprise",
  relatedTitle: "Serveur local : pages et guides liés",
  ctaTitle: (
    <>
      Un serveur local à installer,
      <br className="hidden min-[600px]:block" />
      remplacer ou sécuriser ?
    </>
  ),
};

function ContactButtons({ page }: { page: SLPage }) {
  const wa = whatsappHref(`Bonjour Audyxa, je souhaite un devis pour : ${page.navLabel}.`);
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Link
        href={QUOTE_HREF}
        className="inline-flex items-center gap-2 rounded-[10px] bg-theme-2 px-6 py-3 text-base font-extrabold text-white transition-colors hover:bg-theme-2-dark"
      >
        <i className="fa fa-file-text-o" aria-hidden /> Demander un devis
      </Link>
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[10px] bg-[#1f8f4e] px-6 py-3 text-base font-extrabold text-white transition-opacity hover:opacity-90"
        >
          <i className="fa fa-whatsapp" aria-hidden /> WhatsApp
        </a>
      ) : null}
      <a
        href={PHONE_HREF}
        className="inline-flex items-center gap-2 rounded-[10px] border border-theme-1 px-6 py-3 text-base font-extrabold text-theme-1 transition-colors hover:border-theme-2 hover:text-theme-2"
      >
        <i className="fa fa-phone" aria-hidden /> {PHONE_DISPLAY}
      </a>
    </div>
  );
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  return `${d} ${months[m - 1]} ${y}`;
}

function Block({ block }: { block: SLBlock }) {
  return (
    <div className="mb-10 border-b border-[#e2e2e2] pb-10 last:mb-0 last:border-b-0 last:pb-0">
      <h2 className="mb-4 text-[22px] font-extrabold text-theme-1 [@media(min-width:768px)]:text-[26px]">
        {block.heading}
      </h2>
      {block.paragraphs?.map((p, i) => (
        <p key={i} className="mb-4 text-base leading-8 text-body-text last:mb-0">
          <RichText text={p} />
        </p>
      ))}
      {block.bullets?.length ? (
        <ul className="mt-4 mb-0 list-disc space-y-2 pl-6 text-base leading-7 text-body-text">
          {block.bullets.map((b, i) => (
            <li key={i}>
              <RichText text={b} />
            </li>
          ))}
        </ul>
      ) : null}
      {block.steps?.length ? (
        <ol className="mt-5 mb-0 space-y-4 pl-0">
          {block.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-theme-2 text-sm font-extrabold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="mb-1 text-[17px] font-extrabold text-theme-1">{s.title}</h3>
                <p className="mb-0 text-base leading-7 text-body-text">
                  <RichText text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {block.table ? (
        <div className="mt-6 overflow-x-auto rounded-[12px] border border-[#e2e2e2]">
          {block.table.caption ? (
            <p className="mb-0 border-b border-[#e2e2e2] bg-theme-3 px-5 py-3 text-sm font-semibold text-theme-1">
              {block.table.caption}
            </p>
          ) : null}
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-theme-1">
                {block.table.headers.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-extrabold text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.table.rows.map((row, r) => (
                <tr key={r} className="border-b border-[#e2e2e2] last:border-b-0 even:bg-theme-3/40">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 align-top text-body-text">
                      {c === 0 ? <strong className="text-theme-1">{cell}</strong> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {block.products?.length ? (
        <ul className="mt-6 mb-0 list-none space-y-6 pl-0">
          {block.products.map((p) => (
            <li key={p.name} className="rounded-[14px] border border-[#e2e2e2] p-5 [@media(min-width:768px)]:p-6">
              <h3 className="mb-1 text-[19px] font-extrabold text-theme-1">
                {p.name}
              </h3>
              <p className="mb-3 text-sm font-semibold text-theme-2">
                {p.vendor} · {p.category}
              </p>
              <dl className="mb-3 grid grid-cols-1 gap-y-2 text-sm">
                {p.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-semibold text-theme-1">{k}</dt>
                    <dd className="mb-0 break-words text-body-text">
                      {v.startsWith("http") ? (
                        <a href={v} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 hover:text-theme-2">
                          documentation officielle
                        </a>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mb-2 text-base leading-7 text-body-text">
                <strong className="text-theme-1">Pour qui : </strong>
                {p.bestFor}
              </p>
              <p className="mb-2 text-sm text-body-text">
                <strong className="text-theme-1">Prix : </strong>
                {p.price}
              </p>
              <p className="mb-0 text-xs text-body-text">
                Source :{" "}
                <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 hover:text-theme-2">
                  page officielle {p.vendor}
                </a>{" "}
                (consultée le {formatDate(p.consultedOn)})
              </p>
            </li>
          ))}
        </ul>
      ) : null}
      {block.image ? (
        <div className="mt-6">
          <Figure image={block.image} />
        </div>
      ) : null}
    </div>
  );
}

export function SLPageView({ page, section = SL_SECTION }: { page: SLPage; section?: SLSection }) {
  const url = `${SITE_URL}${section.href(page.path)}`;
  const isArticle = page.kind === "article";
  const related = page.related.map((p) => section.getPage(p)).filter((p): p is SLPage => Boolean(p));

  const mainJsonLd = isArticle
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: page.title,
        description: page.metaDescription,
        image: `${SITE_URL}${page.hero.src}`,
        author: { "@type": "Person", name: "Paul Maxime Dossou", url: AUTHOR_URL },
        publisher: { "@type": "Organization", name: "Audyxa", url: SITE_URL, logo: { "@type": "ImageObject", url: SITE_LOGO_URL } },
        datePublished: page.updated,
        dateModified: page.updated,
        inLanguage: "fr",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
      }
    : {
        "@context": "https://schema.org",
        "@type": "Service",
        name: page.title,
        serviceType: section.serviceType,
        description: page.metaDescription,
        url,
        image: `${SITE_URL}${page.hero.src}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: (page.areaServed ?? ["Bénin"]).map((name) => ({ "@type": "Place", name })),
      };

  const faqJsonLd = page.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
        })),
      }
    : null;

  return (
    <main>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(mainJsonLd) }} />
      {faqJsonLd ? (
        <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      ) : null}

      <PageTitle title={page.title} breadcrumbs={section.breadcrumbs(page)} currentPath={section.href(page.path)} />

      {/* Réponse directe + appel à l'action */}
      <section className="pt-[50px] pb-[40px]">
        <div className="auto-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              {page.kicker ? (
                <span className="mb-4 inline-block text-[13px] font-bold tracking-[0.2em] text-theme-2 uppercase">
                  {page.kicker}
                </span>
              ) : null}
              <p className="mb-0 text-[19px] leading-9 text-theme-1">{page.answer}</p>
              {isArticle ? (
                <p className="mt-3 mb-0 text-sm text-body-text">
                  Par{" "}
                  <Link href="/auteur/paul-maxime-dossou" className="font-semibold text-theme-1 hover:text-theme-2">
                    Paul Maxime Dossou
                  </Link>{" "}
                  · mis à jour le {formatDate(page.updated)}
                </p>
              ) : null}
              <ContactButtons page={page} />
            </div>
            <Figure image={page.hero} priority />
          </div>
        </div>
      </section>

      {/* Contenu */}
      <section className="bg-theme-3 pt-[50px] pb-[50px]">
        <div className="auto-container">
          <div className="mx-auto max-w-[900px] rounded-[16px] bg-white p-6 [@media(min-width:768px)]:p-12">
            {page.blocks.map((block) => (
              <Block key={block.heading} block={block} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {page.faq.length ? (
        <section className="pt-[60px] pb-[50px]">
          <div className="auto-container">
            <SectionTitle subTitle="Questions fréquentes" title="Vos questions sur ce sujet" className="mb-[40px] max-w-[820px]" />
            <div className="grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-2">
              {page.faq.map((item) => (
                <details
                  key={item.question}
                  className="group h-fit rounded-[10px] border border-[#e2e2e2] bg-white px-6 py-5 open:shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
                >
                  <summary className="cursor-pointer list-none text-[17px] font-bold text-theme-1 marker:content-none">
                    <span className="flex items-center justify-between gap-4">
                      {item.question}
                      <i className="fa fa-angle-down shrink-0 text-theme-2 transition-transform duration-300 group-open:rotate-180" />
                    </span>
                  </summary>
                  <p className="mt-3 mb-0 text-base leading-7 text-body-text">
                    <RichText text={item.answer} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Sources */}
      {page.sources?.length ? (
        <section className="pb-[40px]">
          <div className="auto-container">
            <div className="mx-auto max-w-[900px] rounded-[14px] border border-[#e2e2e2] p-6">
              <h2 className="mb-3 text-[18px] font-extrabold text-theme-1">Sources consultées</h2>
              <ul className="mb-0 space-y-2 pl-5 text-sm leading-6 text-body-text">
                {page.sources.map((s) => (
                  <li key={s.url} className="list-disc">
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 hover:text-theme-2">
                      {s.label}
                    </a>{" "}
                    (consulté le {formatDate(s.consultedOn)})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {/* Pages liées */}
      {related.length ? (
        <section className="bg-theme-3 pt-[50px] pb-[50px]">
          <div className="auto-container">
            <SectionTitle subTitle="Voir aussi" title={section.relatedTitle} className="mb-[40px] max-w-[760px]" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.path}
                  href={section.href(r.path)}
                  className="group rounded-[14px] border border-[#e2e2e2] bg-white p-6 transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
                >
                  {r.kicker ? (
                    <span className="mb-1 block text-xs font-bold tracking-[0.14em] text-theme-2 uppercase">{r.kicker}</span>
                  ) : null}
                  <span className="font-semibold text-theme-1 group-hover:text-theme-2">{r.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CallToAction
        title={section.ctaTitle}
        ctaHref={QUOTE_HREF}
        ctaLabel="Demander un devis"
      />
    </main>
  );
}
