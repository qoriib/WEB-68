import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/types";
import { cn } from "@/components/utils";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group relative rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-muted-foreground">
              {project.type}
            </span>
            <span className="text-xs text-muted-foreground">{project.period}</span>
          </div>

          <h3 className="mt-3 line-clamp-2 text-lg font-semibold tracking-tight md:text-xl">
            {project.title}
          </h3>
        </div>

        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {project.shortDescription}
      </p>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
        <span className="rounded-full border border-border bg-background px-2.5 py-1">
          {project.role}
        </span>
        <span className="rounded-full border border-border bg-background px-2.5 py-1">
          {project.team}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.techStack.slice(0, 4).map((t) => (
          <span
            key={t}
            className="rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}
