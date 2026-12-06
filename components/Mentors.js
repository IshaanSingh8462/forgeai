"use client";

import { motion } from "framer-motion";
import PeopleGrid, { GroupLabel } from "./PeopleGrid";

const Icons = {
  Users: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Target: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  Heart: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  ),
};

const benefits = [
  { icon: Icons.Users, text: "Inspire the next generation of AI builders" },
  { icon: Icons.Target, text: "Share your experience and expertise" },
  { icon: Icons.Heart, text: "Make a real impact in just a few hours" },
];

// ─────────────────────────────────────────────────────────────
// MENTORS — one object per person. Add/remove entries freely,
// the grid re-flows automatically (currently 8).
//   image:    path under /public, e.g. "/mentors/jane-doe.jpg"
//             (leave "" to show initials instead of a photo)
//   linkedin: full profile URL, or "" to hide the LinkedIn button
// ─────────────────────────────────────────────────────────────
const mentors = [
  {
    name: "Sachin Gurjar",
    title: "AI Researcher - Apexlayer Technologies",
    image: "/mentors/SachinGurjar-mentor.jpg",
    bio: "Sachin Gurjar is an AI researcher and the founder of quickcommercemap.com, which maps quick-commerce dark stores across India and several other countries. He has three IEEE papers published and four more accepted, and serves on the programme committee of IEEE ICA 2026. Before starting his own company he worked as a full-stack and blockchain engineer.",
    linkedin: "https://linkedin.com/in/sachingurjar",
  },
  {
    name: "Anudeep Bonagiri",
    title: "CEO & Co-founder - Cruze Maps",
    image: "/mentors/AnudeepBonagiri-mentor.png",
    bio: "Anudeep Bonagiri is the CEO and Co-founder of Cruze Maps, a fleet traffic optimization startup that uses physics-informed neural networks and multi-agent reinforcement learning to eliminate phantom traffic jams for commercial fleets. He studies Computer Science and Neuroscience at UTSA, where he conducts AI research at the CARE AI Laboratory on LLM evaluation and multi-agent systems. He is a winner of HackRice and the Draper Data Science Competition.",
    linkedin: "https://www.linkedin.com/in/anudeep-bonagiri/",
  },
  {
    name: "Sai Prasad Saladi",
    title: "Senior Software Engineer / Technology Leader - U.S. Bank",
    image: "/mentors/SaiPrasadSaladi-mentor.png",
    bio: "Sai Prasad Saladi is a technology leader and senior software engineer with over 12 years of experience designing, developing, and modernizing enterprise-scale software platforms across financial services, digital payments, and marketing technology domains. Sai is recognized for significant research contributions and technical expertise in artificial intelligence, cloud-native engineering, and full-stack development. He is passionate about driving engineering excellence, cross-functional collaboration, and leveraging emerging technologies to deliver high-impact solutions.",
    linkedin: "https://www.linkedin.com/in/sai-saladi",
  },
  {
    name: "Swapneswar Sundar Ray",
    title: "Assistant Vice President | Principal Machine Learning Engineer - U.S. Bank",
    image: "/mentors/SwapneswarSundarRay-mentor.png",
    bio: "Swapneswar Sundar Ray is an AI and software engineering leader specializing in enterprise AI, generative AI, agentic systems, cloud platforms, API architecture, cybersecurity, and responsible AI. He is an IEEE Senior Member, published author, conference reviewer, speaker, and experienced judge who has evaluated more than 100 technology and innovation submissions.",
    linkedin: "https://www.linkedin.com/in/swapneswarsundarray/",
  },
  {
    name: "Ujwal Suresh Vanjare",
    title: "Software Engineer - BNSF Railway",
    image: "/mentors/UjwalSureshVanjare-mentor.png",
    bio: "Ujwal is a Software Engineer at BNSF Railway with 3+ years of experience in backend engineering, cloud infrastructure, distributed systems, and AI. He is an AWS-certified engineer, active hackathon builder and winner across AI, cloud, and security, and has experience judging hackathons and mentoring 500+ students as a Graduate Teaching Assistant at UNC Charlotte.",
    linkedin: "https://www.linkedin.com/in/ujwalvanjare/",
  },
  {
    name: "Saiprasad Charudatta Shrikhande",
    title: "Senior Manager - Cognizant Technology Solutions",
    image: "/mentors/SaiprasadCharudattaShrikhande-mentor.png",
    bio: "Saiprasad Charudatta Shrikhande is a wireless communications, cybersecurity, and cloud networking expert with over 17 years of experience designing, validating, and securing complex technology systems. His expertise spans 5G, Wi‑Fi, IoT, AI-driven analytics, and network automation, and he actively contributes to the technology community as an IEEE journal reviewer, hackathon judge, and mentor.",
    linkedin: "https://www.linkedin.com/in/saiprasad-shrikhande-081b3b9b"
  },
  {
    name: "Pragati Ingole",
    title: "Data Analyst - Options For Learning",
    image: "/mentors/PragatiIngole-mentor.png",
    bio: "Pragati Ingole is an AI & Data Analytics professional specializing in data-driven strategy, data management, reporting, and process optimization across the education and retail sectors. With a strong focus on transforming complex data into actionable business insights, she applies analytics to support strategic decision-making, improve operational performance, and identify opportunities for innovation. Her interests span AI-powered analytics, data strategy, business intelligence, and the practical application of emerging technologies to real-world challenges. Drawing on cross-industry experience, she brings both an analytical and business-focused perspective to evaluating innovative solutions considering not only the strength of the technology and data, but also its usability, scalability, impact, and potential to solve meaningful problems.",
    linkedin: "https://www.linkedin.com/in/pragatiingole/"
  },
    {
    name: "Tanya Kapoor",
    title: "Business Analyst - Sheladia Associates, Inc.",
    image: "/mentors/TanyaKapoor-mentor.png",
    bio: "---",
    linkedin: "https://www.linkedin.com/in/tanyakapoor24"
  },
    {
    name: "Shivakrishna Vangala",
    title: "Principal Architect - T-Mobile",
    image: "/mentors/ShivakrishnaVangala-mentor.png",
    bio: "Shiva is a Principal Architect at T-Mobile with 15+ years of experience across large-scale enterprise architecture, cloud, distributed systems, AI/data platforms, cybersecurity, IoT, and telecommunications. Based in the Seattle area, he has led complex technology transformation initiatives and also contributes to the broader technology community through hackathon judging, technical peer review, and mentoring.",
    linkedin: "https://www.linkedin.com/in/shivakrishna-v-07777314"
  },
    {
    name: "Zeeshan Ali",
    title: "KMP Developer & AI Engineer - Freelancer",
    image: "/mentors/ZeeshanAli-mentor.png",
    bio: "I am a KMP Mobile Apps developer with nearly 5 years of experience. I also have expertise in AI Engineering and ML/DL. I have worked as lead KMP developer at Feres - an Ethiopian leading ride hailing platform with over a million downloads and nearly 100K daily active users. Currently I am pursuing Masters in Computer Science.",
    linkedin: "https://linkedin.com/in/devscion"
  },
    {
    name: "Ganesh Harke",
    title: "Vice President, Technology - Citi",
    image: "/mentors/GaneshHarke-mentor.png",
    bio: "Ganesh Harke is a technology leader with 18+ years of experience building low-latency distributed systems and real-time data pipelines for trading. His focus is on distributed architecture and agentic AI systems, including runtime guardrails and human oversight for autonomous systems in regulated environments. He holds an MS in Financial Engineering and is a member of the FINOS Technical Oversight Committee.",
    linkedin: "https://www.linkedin.com/in/harkeganesh"
  },
    {
    name: "Karthik Uppala",
    title: "Founder - ProjectAAL",
    image: "/mentors/KarthikUppala-judge.png",
    bio: "Karthik Uppala is a Computer Science student at the University at Buffalo and a student founder focused on AI, software, and entrepreneurship. He is the founder of ProjectAAL and has experience building startups, organizing hackathons, developing technical projects, and working in growth and marketing. He enjoys turning ideas into real products, learning quickly, and building solutions that solve practical problems.",
    linkedin: "https://www.linkedin.com/in/karthik-uppala-8a09a036b/",
  },
];

export default function Mentors() {
  return (
    <div id="mentors" className="mb-28">
      <GroupLabel>Past mentors</GroupLabel>
      <div className="max-w-4xl mx-auto">
        <PeopleGrid
          people={mentors}
          desktop={3}
          tablet={3}
          cellHeight="sm:h-[232px]"
          hoverWidth="sm:w-[400px]"
          gridClass="sm:grid-cols-3"
        />
      </div>
    </div>
  );
}
