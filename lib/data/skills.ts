export type SkillCategory = {
  icon: string;
  title: string;
  items: string[];
};

export const homeSkills: SkillCategory[] = [
  {
    icon: "💻",
    title: "Hardware Repair",
    items: [
      "Desktop Computer Repair",
      "Laptop Computer Repair",
      "Component Replacement & Upgrades",
      "Hardware Diagnostics",
      "System Assembly",
    ],
  },
  {
    icon: "📱",
    title: "Device Repair",
    items: [
      "Cellphone Repair",
      "Printer Repair & Maintenance",
      "Device Troubleshooting",
      "Software Installation",
      "Data Recovery",
    ],
  },
  {
    icon: "🛠️",
    title: "Technical Support",
    items: [
      "Problem Solving",
      "System Diagnostics",
      "Technical Consultation",
      "Customer Service",
      "Remote Support",
    ],
  },
  {
    icon: "💾",
    title: "Software Solutions",
    items: [
      "OS Installation & Configuration",
      "Software Troubleshooting",
      "Virus & Malware Removal",
      "System Optimization",
      "Backup & Recovery",
    ],
  },
  {
    icon: "🌐",
    title: "Website Development",
    items: [
      "Frontend Development",
      "Responsive Web Design",
      "HTML, CSS & JavaScript",
      "Website Maintenance",
      "UI/UX Design",
    ],
  },
];

export const aboutSkills: { title: string; items: string[] }[] = [
  {
    title: "Hardware Repair",
    items: [
      "Desktop Computer Repair",
      "Laptop Computer Repair",
      "Component Replacement",
      "Hardware Diagnostics",
    ],
  },
  {
    title: "Device Repair",
    items: ["Cellphone Repair", "Printer Repair", "Device Troubleshooting", "Software Installation"],
  },
  {
    title: "Technical Skills",
    items: ["Problem Solving", "System Diagnostics", "Technical Support", "Customer Service"],
  },
  {
    title: "Website Development",
    items: [
      "Frontend Development",
      "Responsive Web Design",
      "HTML, CSS & JavaScript",
      "Website Maintenance",
    ],
  },
];
