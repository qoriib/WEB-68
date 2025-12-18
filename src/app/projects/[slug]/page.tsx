import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";

export default function ProjectDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const project = getProjectBySlug(params.slug);
  if (!project) return notFound();

  return (
    <Container className="py-12 md:py-20">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">{project.type}</p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {project.title}
          </h1>
          <p className="leading-relaxed text-muted-foreground">{project.shortDescription}</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground">
              <span className="text-foreground">{project.role}</span>
              {" · "}
              {project.team}
              {" · "}
              {project.period}
            </div>
            <div className="flex flex-wrap gap-2">
              {project.links.liveDemo ? (
                <Button asChild>
                  <a href={project.links.liveDemo} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                </Button>
              ) : null}
              {project.links.repo ? (
                <Button asChild variant="secondary">
                  <a href={project.links.repo} target="_blank" rel="noreferrer">
                    Repository
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2 md:p-8">
            <h2 className="text-lg font-semibold tracking-tight">Overview</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <div>
                <p className="font-medium text-foreground">Problem</p>
                <p className="mt-1 leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Solution</p>
                <p className="mt-1 leading-relaxed">{project.solution}</p>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-7">
              <p className="text-sm font-medium">Key Features</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 md:p-7">
              <p className="text-sm font-medium">My Contribution</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {project.contribution.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold tracking-tight">Challenges & Learnings</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {project.challenges.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold tracking-tight">Outcome</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {project.outcome.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>

        <div className="pt-4">
          <Button asChild variant="secondary">
            <Link href="/projects">Kembali ke Projects</Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}
