export const profile = {
  name: "Krish",
  bio: "Over time, I've grown into building across software and hardware. I work with teams to define features and ship products end to end.",
};

export const projects = [
  {
    title: "0xLatch",
    description: "Hardware wallet and approval gateway for AI agents",
    href: "https://github.com/krish858/0xLatch",
  },
  {
    title: "xGate",
    description: "Pay-per-use crypto payments for APIs and WebSockets",
    href: "https://github.com/krish858/xGate",
  },
  {
    title: "anomaly_detection",
    description: "ML firewall that flags malicious HTTP requests",
    href: "https://github.com/krish858/anomaly_detection",
  },
];

export const skills = [
  {
    group: "Backend",
    items: ["Node", "Express", "Hono", "Prisma", "PostgreSQL", "MongoDB"],
  },
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Bash", "Python", "Java", "C++"],
  },
  {
    group: "Frontend",
    items: ["React", "React Native", "Vite", "Next.js"],
  },
  {
    group: "DevOps",
    items: [
      "Git",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "AWS",
      "Nginx",
      "Cloudflare Workers",
    ],
  },
];

export const links = {
  github: "https://github.com/krish858",
  linkedin: "https://www.linkedin.com/in/krishpandey858/",
  x: "https://x.com/krshbuilds",
  email: "mailto:krishdevcontact@gmail.com",
  resume: `${import.meta.env.BASE_URL}Krish_Pandey_Resume.pdf`,
};
