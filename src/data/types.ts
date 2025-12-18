export type ProjectType = "Academic" | "Personal" | "Client";

export type SocialLinks = {
  github: string;
  linkedin: string;
  email: string;
  cv: string;
};

export type Profile = {
  name: string;
  headline: string;
  summary: string;
  aboutShort: string;
  aboutLong: string[];
  location: string;
  focus: string;
  email: string;
  topSkills: string[];
  links: SocialLinks;
};

export type SkillCategory = "Frontend" | "Backend" | "Tools" | "Other";

export type Skill = {
  name: string;
  category: SkillCategory;
  level: "Beginner" | "Intermediate" | "Advanced";
};

export type Experience = {
  id: string;
  title: string;
  org: string;
  period: string;
  location?: string;
  highlights: string[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  type: ProjectType;
  shortDescription: string;
  period: string;
  role: string;
  team: string;
  techStack: string[];
  gallery: string[];
  problem: string;
  solution: string;
  features: string[];
  contribution: string[];
  challenges: string[];
  outcome: string[];
  links: {
    liveDemo?: string;
    repo?: string;
    docs?: string;
  };
  featured?: boolean;
};
