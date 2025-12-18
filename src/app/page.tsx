import Link from "next/link";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { getFeaturedProjects } from "@/data/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-12 md:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">{profile.headline}</p>
                <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                  {profile.name}
                </h1>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  {profile.summary}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/projects">Lihat Projects</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/contact">Kontak Saya</Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {profile.topSkills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-medium">Quick Info</p>
              <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
                <div className="flex items-center justify-between gap-3">
                  <span>Lokasi</span>
                  <span className="text-foreground">{profile.location}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Fokus</span>
                  <span className="text-foreground">{profile.focus}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>Kontak</span>
                  <span className="text-foreground">{profile.email}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-12 md:py-20">
          <SectionHeading
            title="Tentang Saya"
            description="Ringkasan singkat tentang latar belakang dan fokus saya."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-muted-foreground leading-relaxed">
                  {profile.aboutShort}
                </p>
                <div className="mt-5">
                  <Button asChild variant="secondary">
                    <Link href="/about">Baca Selengkapnya</Link>
                  </Button>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-medium">Link</p>
              <div className="mt-4 grid gap-2 text-sm">
                <a className="text-muted-foreground hover:text-foreground" href={profile.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="text-muted-foreground hover:text-foreground" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="text-muted-foreground hover:text-foreground" href={profile.links.email}>
                  Email
                </a>
                <a className="text-muted-foreground hover:text-foreground" href={profile.links.cv}>
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-muted/30">
        <Container className="py-12 md:py-20">
          <SectionHeading
            title="Featured Projects"
            description="Beberapa project pilihan yang merepresentasikan kemampuan saya."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="secondary">
              <Link href="/projects">Lihat Semua Projects</Link>
            </Button>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-12 md:py-20">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
                  Punya pertanyaan atau ingin kolaborasi?
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Kirim pesan melalui form kontak. Saya akan merespons secepat mungkin.
                </p>
              </div>
              <Button asChild>
                <Link href="/contact">Buka Halaman Contact</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
