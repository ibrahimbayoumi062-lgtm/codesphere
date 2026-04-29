"use client";

import { useState } from "react";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RoadmapStep {
  title: string;
  description: string;
  skills: string[];
  courses: string[];
  duration: string;
}

const roadmaps: Record<string, { title: string; color: string; icon: string; steps: RoadmapStep[] }> = {
  webdev: {
    title: "Web Developer",
    color: "from-blue-500 to-cyan-500",
    icon: "🌐",
    steps: [
      { title: "HTML & CSS Fundamentals", description: "Learn the building blocks of the web", skills: ["HTML5", "CSS3", "Responsive Design", "Flexbox", "Grid"], courses: ["HTML & CSS Fundamentals"], duration: "4-6 weeks" },
      { title: "JavaScript Essentials", description: "Add interactivity to web pages", skills: ["Variables", "Functions", "DOM", "Events", "Async/Await"], courses: ["JavaScript Essentials"], duration: "6-8 weeks" },
      { title: "Frontend Frameworks", description: "Build modern web applications", skills: ["React", "Next.js", "State Management", "API Integration"], courses: [], duration: "8-10 weeks" },
      { title: "Backend Development", description: "Build servers and APIs", skills: ["Node.js", "Express", "REST APIs", "Databases", "Authentication"], courses: [], duration: "8-10 weeks" },
      { title: "Full-Stack Projects", description: "Build complete applications", skills: ["Deployment", "CI/CD", "Testing", "Performance"], courses: [], duration: "Ongoing" },
    ],
  },
  ai: {
    title: "AI Engineer",
    color: "from-purple-500 to-pink-500",
    icon: "🤖",
    steps: [
      { title: "Python Mastery", description: "Master Python programming", skills: ["Python Basics", "Data Structures", "OOP", "Libraries"], courses: ["Python for Beginners", "Advanced Python"], duration: "6-8 weeks" },
      { title: "Mathematics for AI", description: "Learn the math behind AI", skills: ["Linear Algebra", "Calculus", "Probability", "Statistics"], courses: [], duration: "6-8 weeks" },
      { title: "Machine Learning", description: "Understand ML algorithms", skills: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation"], courses: ["AI & Machine Learning Fundamentals"], duration: "10-12 weeks" },
      { title: "Deep Learning", description: "Neural networks and deep learning", skills: ["Neural Networks", "CNNs", "RNNs", "Transformers"], courses: [], duration: "10-12 weeks" },
      { title: "AI Projects & Deployment", description: "Build and deploy AI systems", skills: ["MLOps", "Model Serving", "AI Ethics", "Production ML"], courses: [], duration: "Ongoing" },
    ],
  },
  data: {
    title: "Data Analyst",
    color: "from-green-500 to-emerald-500",
    icon: "📊",
    steps: [
      { title: "Python Basics", description: "Learn Python for data analysis", skills: ["Python", "Pandas", "NumPy", "Data Manipulation"], courses: ["Python for Beginners"], duration: "4-6 weeks" },
      { title: "Data Visualization", description: "Create compelling visualizations", skills: ["Matplotlib", "Seaborn", "Plotly", "Dashboard Design"], courses: [], duration: "4-6 weeks" },
      { title: "SQL & Databases", description: "Query and manage data", skills: ["SQL", "PostgreSQL", "Data Modeling", "ETL"], courses: [], duration: "4-6 weeks" },
      { title: "Statistics & Analytics", description: "Statistical analysis and insights", skills: ["Descriptive Stats", "Inferential Stats", "Hypothesis Testing", "A/B Testing"], courses: [], duration: "6-8 weeks" },
      { title: "Business Intelligence", description: "Drive decisions with data", skills: ["Tableau", "Power BI", "Reporting", "Storytelling"], courses: [], duration: "Ongoing" },
    ],
  },
  gamedev: {
    title: "Game Developer",
    color: "from-red-500 to-red-700",
    icon: "🎮",
    steps: [
      { title: "Programming Basics", description: "Learn programming fundamentals", skills: ["C#", "Variables", "OOP", "Data Structures"], courses: ["Python for Beginners"], duration: "4-6 weeks" },
      { title: "Game Engine Basics", description: "Get started with Unity", skills: ["Unity Interface", "GameObjects", "Scenes", "Physics"], courses: ["Game Development with Unity"], duration: "6-8 weeks" },
      { title: "2D Game Development", description: "Build 2D games", skills: ["Sprites", "Tilemaps", "Animations", "UI"], courses: [], duration: "6-8 weeks" },
      { title: "3D Game Development", description: "Move to 3D games", skills: ["3D Models", "Lighting", "Terrain", "Shaders"], courses: [], duration: "10-12 weeks" },
      { title: "Publish Your Game", description: "Release on app stores", skills: ["Optimization", "Testing", "Marketing", "Monetization"], courses: [], duration: "Ongoing" },
    ],
  },
  freelancer: {
    title: "Freelancer",
    color: "from-amber-500 to-amber-700",
    icon: "💼",
    steps: [
      { title: "Choose Your Skill", description: "Pick a marketable skill to offer", skills: ["Web Dev", "Design", "Writing", "Video"], courses: ["Freelancing & Making Money Online"], duration: "2-4 weeks" },
      { title: "Build Portfolio", description: "Create sample work and showcase it", skills: ["Portfolio Site", "Case Studies", "GitHub"], courses: ["HTML & CSS Fundamentals"], duration: "2-4 weeks" },
      { title: "Platform Mastery", description: "Set up profiles on freelancing platforms", skills: ["Fiverr", "Upwork", "Proposals", "Pricing"], courses: ["Freelancing & Making Money Online"], duration: "2-4 weeks" },
      { title: "Client Management", description: "Work with clients professionally", skills: ["Communication", "Contracts", "Time Management", "Invoicing"], courses: ["Soft Skills for Tech"], duration: "4-6 weeks" },
      { title: "Scale & Grow", description: "Build a sustainable freelance business", skills: ["Niche Down", "Raise Rates", "Repeat Clients", "Passive Income"], courses: [], duration: "Ongoing" },
    ],
  },
  cybersec: {
    title: "Cybersecurity Specialist",
    color: "from-slate-500 to-slate-700",
    icon: "🔒",
    steps: [
      { title: "IT & Networking Basics", description: "Understand how networks and systems work", skills: ["TCP/IP", "DNS", "Firewalls", "Linux"], courses: [], duration: "6-8 weeks" },
      { title: "Security Fundamentals", description: "Learn core cybersecurity concepts", skills: ["CIA Triad", "Threats", "Encryption", "Authentication"], courses: ["Cybersecurity Fundamentals"], duration: "6-8 weeks" },
      { title: "Ethical Hacking", description: "Learn penetration testing basics", skills: ["Nmap", "Wireshark", "Burp Suite", "OWASP"], courses: ["Cybersecurity Fundamentals"], duration: "8-10 weeks" },
      { title: "Certifications", description: "Get industry certifications", skills: ["CompTIA Security+", "CEH", "OSCP"], courses: [], duration: "12-16 weeks" },
      { title: "Professional Practice", description: "Start your security career", skills: ["Bug Bounty", "SOC Analyst", "Incident Response", "Consulting"], courses: [], duration: "Ongoing" },
    ],
  },
  contentcreator: {
    title: "Content Creator",
    color: "from-rose-500 to-rose-700",
    icon: "✍️",
    steps: [
      { title: "Content Fundamentals", description: "Understand platforms and content types", skills: ["Social Media", "Audience Research", "Niche Selection"], courses: ["Content Creation"], duration: "2-4 weeks" },
      { title: "Script & Storytelling", description: "Write compelling content", skills: ["Script Writing", "Hooks", "Storytelling", "Copywriting"], courses: ["Content Creation"], duration: "4-6 weeks" },
      { title: "Video Production", description: "Create and edit videos", skills: ["Filming", "Editing", "Thumbnails", "Audio"], courses: ["Content Creation"], duration: "4-6 weeks" },
      { title: "Growth & Strategy", description: "Build and grow your audience", skills: ["Analytics", "SEO", "Consistency", "Collaboration"], courses: [], duration: "6-8 weeks" },
      { title: "Monetization", description: "Turn your content into income", skills: ["Sponsorships", "Products", "Affiliate", "Courses"], courses: ["Freelancing & Making Money Online"], duration: "Ongoing" },
    ],
  },
};

export default function RoadmapsPage() {
  const { t } = useLocale();
  const [activeRoadmap, setActiveRoadmap] = useState("webdev");

  const roadmap = roadmaps[activeRoadmap];

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-2xl font-bold">{t("roadmaps.title")}</h1>

      {/* Roadmap Selector */}
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Object.entries(roadmaps).map(([key, rm]) => (
          <button
            key={key}
            onClick={() => setActiveRoadmap(key)}
            className={`rounded-xl border p-4 text-left transition-all ${
              activeRoadmap === key
                ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                : "border-gray-200 hover:border-gray-300 dark:border-gray-800"
            }`}
          >
            <span className="text-2xl">{rm.icon}</span>
            <h3 className="mt-2 font-semibold">{rm.title}</h3>
            <p className="text-xs text-gray-500">{rm.steps.length} steps</p>
          </button>
        ))}
      </div>

      {/* Roadmap Steps */}
      <div className={`rounded-xl bg-gradient-to-r ${roadmap.color} p-6 text-white`}>
        <h2 className="text-xl font-bold">{roadmap.icon} {roadmap.title} Path</h2>
        <p className="mt-1 text-sm text-white/80">Follow this structured path to become a {roadmap.title}</p>
      </div>

      <div className="space-y-4">
        {roadmap.steps.map((step, idx) => (
          <Card key={idx}>
            <CardContent className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  {idx + 1}
                </div>
                {idx < roadmap.steps.length - 1 && (
                  <div className="mt-2 h-full w-0.5 bg-gray-200 dark:bg-gray-700" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <Badge variant="info">{step.duration}</Badge>
                </div>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {step.skills.map((skill) => (
                    <Badge key={skill} variant="default">{skill}</Badge>
                  ))}
                </div>
                {step.courses.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-medium text-gray-500">Related courses:</p>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {step.courses.map((course) => (
                        <Badge key={course} variant="success">{course}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
