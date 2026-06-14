import { nikaysPastryProject, peclaticeResidenceProject } from "@/lib/data/sharedProjects";

export const joshua = {
  name: "Joshua Quitoy",
  location: "Roxas City, Philippines",
  degree: "Bachelor of Science in Computer Science",
  email: "joshuaquitoy22@gmail.com",
  phone: "09123456789",
  profileImage: "/joshua/profile.png",
  about:
    "Computer Science student and campus journalist passionate about the intersection of technology, narrative, and impact. I bridge the gap between complex research and public understanding, aiming to develop and communicate innovations that solve tangible, real-world problems. Driven by curiosity and a commitment to evidence-based solutions.",
  beyondCoding: [
    "Campus journalism has shaped me into a more efficient problem solver by teaching me to prioritize solutions that place the user first. Through investigative reporting and editorial work, I've learned to listen deeply, understand diverse perspectives, and communicate complex ideas clearly.",
    "It has allowed me to work with different people with different personalities. Learning how to work with people with different work ethics and processes allowed me to set boundaries in how a project should be done.",
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/joshuaquitoy",
    github: "https://github.com/jquitoy",
    instagram: "https://www.instagram.com/joshuaquitoy",
    facebook: "https://www.facebook.com/joshuaquitoy",
  },
} as const;

export const joshuaOrganizations = [
  { role: "Managing Editor for Finance and Property", org: "The Hillside Echo", year: "2026" },
  { role: "Associate Editor for Online Activities", org: "The Hillside Echo", year: "2025" },
  { role: "Editorial Assistant", org: "The Hillside Echo", year: "2024" },
  { role: "Editor-in-Chief", org: "The Hillside Echo - Senior", year: "2023" },
  { role: "Staff Writer", org: "The Hillside Echo - Senior", year: "2022" },
  { role: "Staff Writer", org: "The Hillside Echo - Junior", year: "2019" },
] as const;

export const joshuaSkills = [
  {
    title: "Technical Development",
    items: ["Python", "SQL", "Git", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Research & Analysis",
    items: ["Research", "Data Analysis", "Investigative Research", "Critical Thinking"],
  },
  {
    title: "Communication & Storytelling",
    items: ["Technical Writing", "Storytelling", "Editing", "Public Speaking", "Interviewing"],
  },
  {
    title: "Innovation & Project Leadership",
    items: ["Product Development", "Project Management", "Design Thinking", "Prototyping"],
  },
  {
    title: "Core Professional Skills",
    items: ["Problem Solving", "Creative Problem Solving", "Collaboration", "Team Leadership"],
  },
] as const;

export const joshuaProjects = [
  {
    title: "Online Activities Management System",
    description:
      "A comprehensive workflow automation tool designed to streamline content publishing and staff coordination for online activities. The system provides an intuitive dashboard for managing posts, scheduling content, assigning tasks to team members, and tracking the progress of online campaigns and activities.",
    year: "2025",
    technologies: ["Django", "Python", "HTML", "DaisyUI", "MySQL", "JavaScript"],
    image: "/projects/online-activities-management-system.png",
  },
] as const;

export const joshuaCertificates = [
  { title: "First Place, Feature Writing (English)", event: "PIA VI COPRE 2025" },
  { title: "First Place, Best Layout Tabloid", event: "PIA VI COPRE 2025" },
  { title: "First Place, Research Presenter", event: "SHS Colloquium 2023" },
  { title: "Best Research", event: "SHS Colloquium 2023" },
  { title: "Second Place, Code Debugging", event: "CCS Week 2025" },
  { title: "Second Place, Mobile Journalism", event: "25th Word Cup" },
] as const;

export const joshuaAwards = [
  { title: "Academic Awardee", year: "2024 • 2025" },
  { title: "Model Student Awardee", year: "2024 • 2025" },
  { title: "Journalism Awardee", year: "2024 • 2025" },
] as const;

export const joshuaAcademicWork = [
  {
    title: "Ignite Bootcamp",
    year: "2025",
    subtitle: "Venture Idea Development - Philippines",
    role: "Team Leader / Pitcher",
    description:
      "Pitched PaQueuePo — an AI-powered solution to queues, turning time wasted into time created.",
  },
] as const;

export const joshuaMemberships = [
  "The Hillside Echo",
  "Mentor's Circle",
  "PostScript",
] as const;

export const joshuaHighlights = [
  {
    icon: "🎓",
    title: "Education",
    description: "Bachelor of Science in Computer Science at Filamer Christian University",
  },
  {
    icon: "📰",
    title: "Expertise",
    description:
      "Campus journalist and Managing Editor at The Hillside Echo with editorial leadership since 2019",
  },
  {
    icon: "💡",
    title: "Approach",
    description:
      "Bridging technology, narrative, and impact through curiosity and evidence-based solutions",
  },
] as const;

export const joshuaAboutParagraphs = [
  joshua.about,
  joshua.beyondCoding[0],
  joshua.beyondCoding[1],
] as const;

export const joshuaPersonalInfo = [
  { label: "Full Name:", value: "Joshua Quitoy" },
  { label: "Location:", value: "Roxas City, Philippines" },
  { label: "Education:", value: "Bachelor of Science in Computer Science" },
  { label: "University:", value: "Filamer Christian University" },
  { label: "Email:", value: joshua.email },
  { label: "Phone:", value: joshua.phone },
] as const;

export const joshuaProfile = {
  slug: "joshua" as const,
  fullName: joshua.name,
  name: joshua.name,
  title: joshua.degree,
  intro:
    "Computer Science student and campus journalist passionate about technology, narrative, and building solutions that create real-world impact.",
  profileImage: joshua.profileImage,
  email: joshua.email,
  phone: joshua.phone,
  location: joshua.location,
  social: joshua.social,
  about: {
    personalBackground: joshua.about,
    educationalBackground:
      "Bachelor of Science in Computer Science at Filamer Christian University, Roxas City, Philippines.",
    careerGoals:
      "To develop and communicate innovations that solve tangible problems by combining software development, research, and storytelling.",
    interestsAndHobbies: [
      "Campus journalism and editorial leadership",
      "Investigative research and feature writing",
      "Web development and project prototyping",
      "Public speaking and collaborative team projects",
    ],
  },
  skillsPage: {
    programmingLanguages: ["Python", "SQL", "HTML", "CSS", "JavaScript"],
    frameworksAndLibraries: ["Git", "Responsive Web Design", "UI Prototyping"],
    databaseTechnologies: ["SQL", "Data Analysis"],
    developmentTools: ["Git", "GitHub", "VS Code", "Figma", "Design Thinking"],
  },
  projects: [
    nikaysPastryProject,
    peclaticeResidenceProject,
    {
      title: "Online Activities Management System",
      description:
        "A comprehensive workflow automation tool designed to streamline content publishing and staff coordination for online activities. The system provides an intuitive dashboard for managing posts, scheduling content, assigning tasks to team members, and tracking the progress of online campaigns and activities.",
      technologies: ["Django", "Python", "HTML", "DaisyUI", "MySQL", "JavaScript"],
      image: "/projects/online-activities-management-system.png",
      year: "2025",
    },
  ],
} as const;
