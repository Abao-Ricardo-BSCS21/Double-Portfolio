export type PersonSlug = "ricardo" | "joshua";

export type PersonProject = {
  title: string;
  description: string;
  technologies: readonly string[];
  image: string;
  year?: string;
};

export type PersonProfile = {
  slug: PersonSlug;
  fullName: string;
  name: string;
  title: string;
  intro: string;
  profileImage: string;
  email: string;
  phone: string;
  phoneHref?: string;
  location: string;
  social: {
    github: string;
    linkedin?: string;
    instagram?: string;
    facebook?: string;
  };
  about: {
    personalBackground: string;
    educationalBackground: string;
    careerGoals: string;
    interestsAndHobbies: readonly string[];
  };
  skillsPage: {
    programmingLanguages: readonly string[];
    frameworksAndLibraries: readonly string[];
    databaseTechnologies: readonly string[];
    developmentTools: readonly string[];
  };
  projects: readonly PersonProject[];
};

export const personNavItems = [
  { segment: "", label: "Home" },
  { segment: "about", label: "About" },
  { segment: "skills", label: "Skills" },
  { segment: "projects", label: "Projects" },
  { segment: "contact", label: "Contact" },
] as const;
