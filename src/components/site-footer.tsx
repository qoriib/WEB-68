import { profile } from "@/data/profile";
import { Container } from "@/components/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium">{profile.name}</p>
            <p className="text-sm text-muted-foreground">
              {profile.headline} · {profile.location}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a className="text-muted-foreground hover:text-foreground" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="text-muted-foreground hover:text-foreground" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="text-muted-foreground hover:text-foreground" href={profile.links.email}>
              Email
            </a>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
