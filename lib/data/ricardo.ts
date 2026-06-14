import { site, education } from "@/lib/data/site";
import { nikaysPastryProject, peclaticeResidenceProject, peclaticeResidenceUpgradedProject } from "@/lib/data/sharedProjects";

export const ricardo = {
  slug: "ricardo" as const,
  fullName: site.fullName,
  name: site.name,
  title: site.title,
  intro:
    "A 21-year-old computer technician and BSCS student from Roxas City, Capiz, combining hands-on repair expertise with web development and digital solutions.",
  profileImage: site.profileImage,
  email: site.email,
  phone: site.phone,
  phoneHref: site.phoneHref,
  location: site.location,
  social: site.social,
  about: {
    personalBackground:
      "I'm Ricardo B. Abao Jr., a professionally taught computer technician from Brgy. Cagay, Roxas City, Capiz. My passion for technology started early and has grown into expertise in hardware diagnostics, software troubleshooting, and website development.",
    educationalBackground: `${education.degree} at ${education.school} (${education.year}). ${education.location}.`,
    careerGoals:
      "To become a trusted IT professional and web developer who delivers reliable technical solutions, builds modern digital experiences, and helps clients solve real hardware and software problems.",
    interestsAndHobbies: [
      "Computer hardware repair and troubleshooting",
      "Building and maintaining websites",
      "Learning new programming tools and frameworks",
      "Exploring technology trends and digital innovation",
    ],
  },
  skillsPage: {
    programmingLanguages: ["HTML", "CSS", "JavaScript", "PHP", "SQL"],
    frameworksAndLibraries: ["Laravel", "Next.js", "React", "Bootstrap"],
    databaseTechnologies: ["MySQL", "SQLite"],
    developmentTools: ["Git", "GitHub", "VS Code", "XAMPP", "Figma"],
  },
  projects: [
    nikaysPastryProject,
    peclaticeResidenceProject,
    peclaticeResidenceUpgradedProject,
  ],
} as const;
