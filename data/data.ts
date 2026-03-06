// data.ts — Debashreta Bose Portfolio Data

export const personalInfo = {
  name: "Debashreta Bose",
  tagline: "MCA Gen AI Student · Full Stack Developer · Creative Coder",
  summary:
    "An organized and motivated individual, eager to utilize time management and organizational skills across diverse settings. Seeking entry-level opportunities to enhance abilities while contributing to company growth.",
  email: "debashretabose@gmail.com",
  phone: "8777065017",
  location: "Kolkata, India, 700096",
  linkedin: "https://www.linkedin.com/in/debashreta-bose-282053286",
  github: "", // add if available
  avatar: "/avatar.jpg", // place your photo here in /public
};

export const education = [
  {
    degree: "MCA (Gen AI)",
    institution: "SRM IST",
    period: "2025 – 2027",
    score: null,
    status: "Ongoing",
  },
  {
    degree: "BCA",
    institution: "Future Institute of Engineering and Management",
    period: "2022 – 2025",
    score: "75.83%",
    status: "Completed",
  },
  {
    degree: "WBCHSE (Class XII)",
    institution: "Jadavpur Vidyapith",
    period: "2020 – 2022",
    score: "84.5%",
    status: "Completed",
  },
  {
    degree: "WBBSE (Class X)",
    institution: "United Missionary Girls' High School",
    period: "2020",
    score: "72.42%",
    status: "Completed",
  },
];

export const experience = [
  {
    role: "Intern – PHP Developer",
    company: "Euphoria Genex",
    period: "Jul 2023 – Jan 2024",
    description:
      "Trained in PHP and independently developed a fully functional tourism website, gaining hands-on experience in backend scripting and web development.",
    tech: ["PHP", "HTML", "CSS"],
  },
];

export const skills = {
  languages: ["PHP", "Python", "JavaScript", "C", "Java"],
  web: ["HTML", "CSS"],
  tools: ["Microsoft Office", "Google Docs", "Google Sheets"],
  learning: ["Next.js", "React", "Gen AI / LLMs"],
};

export const projects = [
  {
    title: "Tourism Website",
    description:
      "A fully functional tourism website built during internship at Euphoria Genex. Designed and developed using PHP with dynamic content and responsive UI.",
    tech: ["PHP", "HTML", "CSS"],
    link: "", // add live link or GitHub if available
    image: "/projects/tourism.png",
  },
  // Add more projects here as you build them
];

export const hobbies = [
  { label: "Reading", icon: "📚" },
  { label: "Hiking", icon: "🥾" },
  { label: "Rock Climbing", icon: "🧗" },
  { label: "Digital Art & Illustrations", icon: "🎨" },
  { label: "Art & Craft", icon: "✂️" },
  { label: "Script Editing", icon: "📝" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];