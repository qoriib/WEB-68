import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experiences";
import { skills } from "@/data/skills";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  const byCategory = skills.reduce<Record<string, typeof skills>>((acc, s) => {
    acc[s.category] ||= [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <Container className="py-12 md:py-20">
      <SectionHeading
        title="About Me"
        description="Profil, skill, dan pengalaman untuk kebutuhan akademik dan profesional."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 className="text-lg font-semibold tracking-tight">Ringkasan</h3>
            <div className="mt-4 space-y-4 text-muted-foreground">
              {profile.aboutLong.map((p, idx) => (
                <p key={idx} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 className="text-lg font-semibold tracking-tight">Pengalaman</h3>
            <div className="mt-5 space-y-5">
              {experiences.map((exp) => (
                <div key={exp.id} className="rounded-xl border border-border bg-background p-5">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="font-medium">{exp.title}</p>
                      <p className="text-sm text-muted-foreground">{exp.org}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {exp.period}{exp.location ? ` · ${exp.location}` : ""}
                    </div>
                  </div>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold tracking-tight">Info</h3>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center justify-between gap-3">
                <span>Nama</span>
                <span className="text-foreground">{profile.name}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Lokasi</span>
                <span className="text-foreground">{profile.location}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Fokus</span>
                <span className="text-foreground">{profile.focus}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Email</span>
                <span className="text-foreground">{profile.email}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold tracking-tight">Skills</h3>
            <div className="mt-4 space-y-5">
              {Object.entries(byCategory).map(([cat, items]) => (
                <div key={cat}>
                  <p className="text-sm font-medium">{cat}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s.name}
                        className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </Container>
  );
}
