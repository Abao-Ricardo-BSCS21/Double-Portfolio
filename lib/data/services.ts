export type Service = {
  icon: string;
  title: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    icon: "💻",
    title: "Desktop Computer Repair",
    description:
      "Complete diagnostic and repair services for desktop computers, including hardware replacement, system upgrades, and performance optimization.",
    features: ["Hardware Diagnostics", "Component Replacement", "System Upgrades"],
  },
  {
    icon: "📱",
    title: "Laptop Computer Repair",
    description:
      "Specialized repair services for laptops, including screen replacement, keyboard repair, battery replacement, and motherboard diagnostics.",
    features: ["Screen Replacement", "Battery Services", "Keyboard Repair"],
  },
  {
    icon: "📞",
    title: "Cellphone Repair",
    description:
      "Professional mobile device repair services including screen replacement, battery replacement, charging port repair, and software issues.",
    features: ["Screen Replacement", "Battery Replacement", "Software Issues"],
  },
  {
    icon: "🖨️",
    title: "Printer Repair",
    description:
      "Expert printer repair and maintenance services, including troubleshooting, cleaning, part replacement, and network configuration.",
    features: ["Maintenance & Cleaning", "Part Replacement", "Network Setup"],
  },
  {
    icon: "🌐",
    title: "Website Development",
    description:
      "Professional website development services including custom web design, responsive layouts, modern UI/UX, and ongoing website maintenance and updates.",
    features: ["Custom Web Design", "Responsive Development", "Website Maintenance"],
  },
  {
    icon: "📰",
    title: "Content & Editorial",
    description:
      "Professional writing, editing, and storytelling for campus publications, digital media, and professional communications.",
    features: ["Technical Writing", "Editorial Management", "Public Speaking"],
  },
  {
    icon: "🔬",
    title: "Research & Analysis",
    description:
      "Investigative research and data-driven analysis for academic projects, publications, and evidence-based decision making.",
    features: ["Data Analysis", "Investigative Research", "Critical Thinking"],
  },
  {
    icon: "🚀",
    title: "Project & Product Development",
    description:
      "Collaborative product development from ideation and design thinking through prototyping and delivery.",
    features: ["Design Thinking", "Project Management", "Prototyping"],
  },
  {
    icon: "⚙️",
    title: "Workflow Automation",
    description:
      "Custom web systems for content publishing, staff coordination, e-commerce, and business workflow automation.",
    features: ["Process Automation", "Web Applications", "Team Coordination"],
  },
];
