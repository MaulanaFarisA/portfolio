import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd, creativeWorkJsonLd, ogImage } from "@/components/JsonLd";
import { getProjectBySlug, isPublishable, projects } from "@/content/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.filter(isPublishable).map((project) => ({ slug: project.slug }));
}

/** §8.2 Case study meta + §8.3 CreativeWork JSON-LD. */
export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!isPublishable(project)) return {};
  const title = `${project.title} - Maulana Faris Al Ghifari`;
  const description = project.description;
  return {
    title,
    description,
    alternates: { canonical: `https://maulana.app/work/${project.slug}` },
    openGraph: {
      title,
      description,
      url: `https://maulana.app/work/${project.slug}`,
      locale: "en_US",
      type: "article",
      images: [{ url: ogImage(), width: 1200, height: 630 }],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!isPublishable(project)) notFound();

  const published = projects.filter(isPublishable);
  const index = published.findIndex((item) => item.slug === slug);
  const next = published[(index + 1) % published.length];
  const sections = [
    ["problem", "The challenge", project.problem],
    ["constraints", "Working within limits", project.constraints],
    ["decision", "A decision I made", project.decision],
    ["solution", "What I built", project.solution],
    ["outcome", "How it went", project.outcome],
    ["reflection", "What I took away", project.reflection],
  ];

  return (
    <article className="case-study">
      <JsonLd data={creativeWorkJsonLd(project)} />
      <header className="case-study__head">
        <Link href="/work" className="case-back">← All work</Link>
        <h1 className="page-title">{project.title}</h1>
        <div className="case-meta">
          <span>{project.role}</span>
          <span>{project.year}{project.archived && " · Archived"}</span>
        </div>
        <p className="case-intro">{project.overview}</p>
        {project.link && (
          <a className="neo-pixel-btn" href={project.link} target="_blank" rel="noopener noreferrer">
            {project.link.startsWith("https://github.com/") ? "View on GitHub" : "Visit website"} ↗
          </a>
        )}
      </header>

      {project.image && (
        <figure className="case-gallery">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.image} alt={project.imageAlt} width={1600} height={1000} />
          {project.archived && <figcaption>Homepage from the {project.year} edition</figcaption>}
        </figure>
      )}

      <ul className="case-stack" aria-label="Technologies used">
        {project.stack.map(item => <li className="case-stack__item" key={item}>{item}</li>)}
      </ul>

      {sections.map(([key, heading, text]) => text && (
        <section className="case-section" data-case-section={key} key={key}>
          <h2 className="case-section__title">{heading}</h2>
          <p className="case-section__body">{text}</p>
        </section>
      ))}

      {published.length > 1 && (
        <Link className="case-next" href={`/work/${next.slug}`}>
          <span className="case-section__title">Next project</span>
          {next.title} →
        </Link>
      )}
    </article>
  );
}
