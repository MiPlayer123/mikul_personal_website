import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { FaChalkboardTeacher } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import { BsBank } from "react-icons/bs";
import a2r_lab from "@/public/a2r_lab.png";
import mywebsite from "@/public/mywebsite.png";
import byrds from "@/public/byrds.png";
import stocktrading from "@/public/stocktrading.png";
import robotV2 from "@/public/robotV2.png";
import ouResearch from "@/public/ouResearch.png";
import robotV1 from "@/public/robotV1_1.png";
import creditDeals from "@/public/creditDeals.png";
import robotArm from "@/public/robotArm.jpg";
import vex39k from "@/public/39k.jpg";
import pongirl from "@/public/pong_irl.png";
import dash from "@/public/dash.png";
import accumulator from "@/public/accumulator.png";
import rem from "@/public/rem.png";
import wagoo from "@/public/wagoo.png";
import wagooLending from "@/public/wagoo_lending.png";
import einkDashboard from "@/public/eink_dashboard.jpeg";
import setbuilder from "@/public/setbuilder.png";
import constellationClock from "@/public/constellation_clock.png";
import datavis from "@/public/datavis.png";
import keel from "@/public/keel.png";
import causalHealthBench from "@/public/causalhealthbench.png";
import loopwatt from "@/public/loopwatt.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  // {
  //   name: "Skills",
  //   hash: "#skills",
  // },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
  {
    name: "Blog",
    hash: "/blog",
  },
  {
    name: "Travel",
    hash: "/travel",
  },
] as const;

export const experiencesData = [
  {
    title: "Member of Technical Staff - Deeptune (acquired by Mercor)",
    location: "New York, NY",
    description:
      "First intern and early engineer building AI training gyms: simulation environments where AI agents practice real-world tasks to learn and improve over time.",
    icon: React.createElement(CgWorkAlt),
    date: "Sep 2025 - Aug 2026",
  },
  {
    title: "Co-Founder & CEO - Wagoo",
    location: "New York, NY",
    description:
      "Build the next generation of desktop and personal assistants. -> Pivoted into Wagoo Lending",
    icon: React.createElement(CgWorkAlt),
    date: "Jun 2025 - Present",
  },
  {
    title: "Founding Engineer - Conductor Labs",
    location: "New York, NY",
    description:
      "Front-end and back-end for agent orchestration for climate and industrial processes generation.",
    icon: React.createElement(CgWorkAlt),
    date: "Mar 2025 - Sep 2025",
  },
  {
    title: "Prompt Engineering Intern - Rilla",
    location: "New York, NY",
    description:
      "Generate accurate prompts for sales/ marketing rep tracker systems that align with client use cases.",
    icon: React.createElement(CgWorkAlt),
    date: "Sep 2024 - May 2025",
  },
  {
    title: "Digitization Intern - Magna International",
    location: "Troy, MI",
    description:
      "Implementing text-to-speech and speech-to-text algorithms using AWS and integrating them with Gen AI via AWS and Claude.",
    icon: React.createElement(CgWorkAlt),
    date: "May 2024 - Aug 2024",
  },
  {
    title: "Researcher @ The Accessible and Accelerated Robotics Lab (A²R Lab)",
    location: "Barnard Collge, Columbia University",
    description:
      "Developing and implementing open-source algorithms for dynamic motion planning and control. Now taking these algorithms and implementing them on the robot dog & robot arm hardware.",
    icon: React.createElement(FaReact),
    date: "Feb 2024 - Apr 2025",
  },
  {
    title: "Columbia University",
    location: "New York, NY",
    description:
      "Clubs: CU Formula Racing, CU Robotics Club - Battlebots, Columbia Space Initiative, Paragon Global Investments (Quant Division) ",
    icon: React.createElement(LuGraduationCap),
    date: "Sep 2023 - Present",
  },
  {
    title: "Cranbrook HUB",
    location: "Bloomfield Hills, MI",
    description:
      "Instructed Horizons-Upward Bound students in foundational robotics by guiding hands-on VEX robot construction and programming for individual teams.",
    icon: React.createElement(FaChalkboardTeacher),
    date: "Jun 2023 - Aug 2023",
  },
  {
    title: "Rockbridge Growth Equity",
    location: "Detroit, MI",
    description:
      "Interned at private equity firm, learning about and working on fundemental analysis of potential investments. Attended board meetings, and created company summaries.",
    icon: React.createElement(BsBank),
    date: "May 2023 - Jun 2023",
  },
  {
    title: "Intrepid Control Systems",
    location: "Troy, MI",
    description:
      "Drasically reduced hardware device startup time by improving GPS startup. Revamped low-level C code to store and access critical data.",
    icon: React.createElement(CgWorkAlt),
    date: "Jun 2022 - Aug 2022",
  },
  {
    title: "Intrepid Control Systems",
    location: "Troy, MI",
    description:
      "Expedited the PCB file generation process by creating a CI/CD pipeline in GitLab. Also included PCB validation, assembly, build, and BOM file generation.",
    icon: React.createElement(CgWorkAlt),
    date: "Jul 2021 - Sep 2021",
  },
  {
    title: "Student Researcher @ Oakland University",
    location: "Rochester Hills, MI",
    description:
      "Developed adversarial attack defense algorithms & ASV countermeasures using teacher/student and federated learning techniques. Published a comparative analysis of ASV methods.",
    icon: React.createElement(FaReact),
    date: "Jun 2020 - Dec 2022",
  },
] as const;

export const projectsData = [
  {
    title: "Wagoo - Startup",
    description:
      "AI underwriting automation platform for lending teams. Reduces deal processing from 4 hours to under 3 minutes through AI processing.",
    tags: ["AI", "Fintech", "Automation", "Underwriting"],
    imageUrl: wagooLending,
    url: "https://wagoo.ai",
  },
  {
    title: "CausalHealthBench - NeurIPS Workshop",
    description:
      "A benchmark showing AI struggles to turn wearable data into safe health advice, and more data makes correlation more confidently wrong.",
    tags: ["NeurIPS Workshop", "LLM Eval", "Health AI"],
    imageUrl: causalHealthBench,
    url: "https://openreview.net/forum?id=9OZKEWoay7",
  },
  {
    title: "LoopWatt - Edge Robotics",
    description:
      "A controller that tunes a robot policy's compute and the Jetson's power state on the fly to cut energy per task.",
    tags: ["Robotics", "Edge AI", "Jetson", "Energy"],
    imageUrl: loopwatt,
    url: "https://sucrammal.github.io/loopwatt/",
  },
  {
    title: "Keel Financial OS",
    description:
      "AI-first personal and entity finance system of record. A deterministic double-entry ledger where AI suggests and never silently acts. Every change waits for your approval.",
    tags: ["Next.js", "AI", "Fintech", "Ledger", "Plaid"],
    imageUrl: keel,
    url: "https://keel.mikulsaravanan.com",
  },
];

export const pastProjectsData = [
  {
    title: "Turing Test Visualization",
    description:
      "Scrollytelling data viz across 486 conversations exploring how LLMs communicate with humans and other AIs. Thesis: the harder an AI tries to seem human, the more it gives itself away.",
    tags: ["Python", "D3.js", "Three.js", "LLMs", "Data Viz"],
    imageUrl: datavis,
    url: "https://miplayer123.github.io/turing-test-data-pipeline/",
  },
  {
    title: "E-Ink Dashboard",
    description:
      "Color e-ink digital dashboard and picture frame for displaying calendars, weather, photos, and more.",
    tags: ["E-Ink", "Raspberry Pi", "Python", "Hardware"],
    imageUrl: einkDashboard,
    url: "",
  },
  {
    title: "Wagoo v0",
    description:
      "Original desktop assistant that pivoted into a voice-first personal assistant. Building Jarvis and the future of the operating system for AI.",
    tags: ["Electron", "React", "Voice", "LLMs"],
    imageUrl: wagoo,
    url: "https://wagoo.ai/voice",
  },

  {
    title: "A²R Lab",
    description:
      "The A²R Lab develops algorithms for dynamic motion planning and control of robots. I am the link betwen software and the robot dog hardware.",
    tags: ["Python", "C", "Robotics", "Motion Planning", "Algorithms"],
    imageUrl: a2r_lab,
    url: "https://a2r-lab.org/",
  },
  {
    title: "Rem - Startup",
    description:
      "Rem is an AI-powered social dream journal that boosts mental health by helping you reflect, connect, and explore your subconscious through shared dream insights.",
    tags: ["Supabase", "React", "Full Stack", "AI", "Design"],
    imageUrl: rem,
    url: "https://www.lucidrem.com/",
  },
  {
    title: "HV Enclosure - FSAE",
    description:
      "I am creating and testing the High Voltate enclosure (accumulator) for our FSAE 2025 car.",
    tags: ["Solidworks", "FEA", "Manufacturing", "Design"],
    imageUrl: accumulator,
    url: "https://fsae.engineering.columbia.edu/",
  },
  {
    title: "Dash - Startup",
    description:
      "Co-founded with Samay to apply technology to protect families by develoiping a distraction detection system for drivers.",
    tags: ["Startup", "Computer-Vision", "App Dev", "AI", ],
    imageUrl: dash,
    url: "https://dash-demo-web.vercel.app/",
  },
  {
    title: "Pong IRL",
    description:
      "Team project by Aryan, Julia, Samay, and Wesley to create a real-life pong game using motors and physical conrol.",
    tags: ["Arduion", "Stepper", " Electronics", "C", "Engineering"],
    imageUrl: pongirl,
    url: "https://www.youtube.com/watch?v=HaI8qRW8Zmc",
  },
  {
    title: "Stock Trading",
    description:
      "Analyzing stocks programmatically to pinpoint the best moments for buying and selling strategically.",
    tags: ["Python", "Data Analytics", "Stock Indicators", "PyTorch", "ML"],
    imageUrl: stocktrading,
    url: "",
  },
  {
    title: "BYRDS",
    description:
      "A natural disaster response aid that helps responders find critical information and location to save lives.",
    tags: ["Python", "GPT4-V", "OpenAI Clips", "Figma", "Tkinter"],
    imageUrl: byrds,
    url: "https://github.com/julialding/imagine/tree/main",
  },
  {
    title: "Air Cleaning Robot v2",
    description:
      "This is v2 of my novel autonomous robot with a complete redesign, new ROS navigation stack, and better performance.",
    tags: ["ROS", "CAD", "CFD", "Sesnors", "Autonomus Robot", "CV"],
    imageUrl: robotV2,
    url: "https://github.com/MiPlayer123/better_air_bot",
  },
  {
    title: "Audio Forensics Research",
    description:
      "Developed adversarial attack defense algorithms & ASV countermeasures using teacher/student and federated learning techniques.",
    tags: ["Python", "Deep Learing", "PyTorch", "Research", "ASV"],
    imageUrl: ouResearch,
    url: "https://www.researchgate.net/scientific-contributions/Mikul-Saravanan-2232381117",
  },
  {
    title: "Air Cleaning Robot v1",
    description:
      "A novel multipurpose air-handling robot that purifies, humidifies, and disinfects the air evenly within a room or rooms.",
    tags: ["CAD", "CFD", "Electronics", "Air Quality", "Python"],
    imageUrl: robotV1,
    url: "https://youtu.be/qHCJDDwnEOc",
  },
  {
    title: "Credit Deals",
    description:
      "Project website that manages all Credit Card deals from Visa (API), MasterCard (soon), and custom deals so you know which credit card to use when.",
    tags: ["HTML", "CSS", "PHP", "MySQL", "API"],
    imageUrl: creditDeals,
    url: "https://github.com/MiPlayer123/CreditDeals",
  },{
    title: "Personal Website",
    description:
      "I created this website to showcase all my projects, big and small, and learn web dev!",
    tags: ["React", "Next.js", "Tailwind", "TypeScript"],
    imageUrl: mywebsite,
    url: "https://github.com/MiPlayer123/mikul_personal_website",
  },
  {
    title: "6-Axis Robot Arm",
    description:
      "Designed, constructed, and programmed a low-cost and lightweight robot arm with novel dynamic soft gripper.",
    tags: [],
    imageUrl: robotArm,
    url: "https://youtu.be/VcGS_pkGSuc",
  },
  
  {
    title: "VEX Robotics - 39K",
    description:
      "VEX Robotics team 39K Rest in Pieces. Led the team to be one of the top perorming teams in the world for 4+ years, working on all aspects of the robot.",
    tags: ["VEX", "Robotics", "CAD", "C++", "PID"],
    imageUrl: vex39k,
    url: "https://www.youtube.com/vspuzzler",
  },
];

import { StaticImageData } from "next/image";

export type ShowcaseItem = {
  title: string;
  description: string;
  url: string;
  imageUrl: StaticImageData | null;
};

export const showcaseData: ShowcaseItem[] = [
  {
    title: "SetBuilder",
    description:
      "DJ set builder with 9K+ tracks, filterable by BPM, key, energy, and mood.",
    url: "https://set-builder.vercel.app/",
    imageUrl: setbuilder,
  },
  {
    title: "Constellation Clock",
    description:
      "Abstract constellation clock visualization built with p5.js.",
    url: "https://miplayer123.github.io/Constellation-Clock/",
    imageUrl: constellationClock,
  },
  {
    title: "VANS: Visual Analogy Network Solver",
    description:
      "Deep learning system for solving visual IQ puzzles (Raven's Progressive Matrices) at human-level accuracy.",
    url: "https://github.com/MiPlayer123/VANS",
    imageUrl: null,
  },
  {
    title: "Digital Song of the Future",
    description:
      "Perihelion Drift: a 3:20 melodic-house track synthesized from scratch in Python. Just raw math turned into music.",
    url: "https://github.com/MiPlayer123/digital-song-of-the-future",
    imageUrl: null,
  },
];

export const skillsData = [
  "Python",
  "Java",
  "C++",
  "C",
  "PyTorch",
  "Machine Learning",
  "React",
  "Next.js",
  "Git",
  "ROS",
  "HTML",
  "PHP",
  "CAD",
  "Simulation",
  "Figma",
  "Robotics",
  "Algorithms",
  "Electronics",
  "Microsoft Office",
  "Data Analysis",
  "Presentation",
  "Passionate",
  "Problem Solver",
  "Adaptive",
  "Collaborative",

] as const;