"use client";

import { useMemo, useState } from "react";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { cn } from "@/components/utils";
import { getProjectTypes, projects } from "@/data/projects";
import type { ProjectType } from "@/data/types";

export default function ProjectsClient() {
  const types = getProjectTypes();
  const [active, setActive] = useState<ProjectType | "All">("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.type === active);
  }, [active]);

  return (
    <Container className="py-12 md:py-20">
      <SectionHeading
        title="Projects"
        description="Daftar project dengan filter sederhana berdasarkan kategori."
      />

      <div className="mt-8 -mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <div className="flex w-max items-center gap-2 pb-2 md:w-auto md:flex-wrap">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(t)}
              className={cn(
                "whitespace-nowrap rounded-full border border-border px-4 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                active === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-muted"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Tidak ada project untuk kategori ini.
        </div>
      ) : null}
    </Container>
  );
}
