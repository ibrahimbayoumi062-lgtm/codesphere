"use client";

import { useState } from "react";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, ExternalLink, GitBranch } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
}

const sampleProjects: Project[] = [
  {
    id: "1", title: "Portfolio Website",
    description: "A responsive personal portfolio built with HTML, CSS, and JavaScript.",
    category: "html-css", liveUrl: "#", repoUrl: "#",
  },
  {
    id: "2", title: "Todo App",
    description: "A full-featured task management app with React and localStorage.",
    category: "javascript", liveUrl: "#", repoUrl: "#",
  },
  {
    id: "3", title: "Data Visualizer",
    description: "Python script that visualizes COVID-19 data using matplotlib.",
    category: "python", repoUrl: "#",
  },
  {
    id: "4", title: "Chat Bot",
    description: "A simple AI chatbot built with Python and natural language processing.",
    category: "ai-engineering", repoUrl: "#",
  },
];

const suggestedProjects = [
  { title: "Calculator App", description: "Build a calculator with HTML, CSS, and JavaScript", difficulty: "beginner", category: "javascript" },
  { title: "Weather Dashboard", description: "Fetch and display weather data from an API", difficulty: "intermediate", category: "javascript" },
  { title: "Snake Game", description: "Build the classic Snake game using Python", difficulty: "beginner", category: "python" },
  { title: "Image Classifier", description: "Build an ML model to classify images", difficulty: "advanced", category: "ai-engineering" },
];

export default function ProjectsPage() {
  const { t } = useLocale();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("nav.projects")}</h1>
        <Button onClick={() => setShowAdd(!showAdd)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </div>

      {/* Add Project Form */}
      {showAdd && (
        <Card>
          <CardContent className="space-y-4 pt-6">
            <Input label="Project Title" placeholder="My awesome project..." />
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
              <textarea className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-800" rows={3} placeholder="Describe your project..." />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Live URL" placeholder="https://..." />
              <Input label="Repository URL" placeholder="https://github.com/..." />
            </div>
            <div className="flex gap-2">
              <Button size="sm">Save Project</Button>
              <Button size="sm" variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Your Projects */}
      <div>
        <h2 className="mb-4 text-lg font-bold">{t("profile.portfolio")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sampleProjects.map((project) => (
            <Card key={project.id} className="transition-all hover:shadow-md">
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold">{project.title}</h3>
                  <Badge variant="info">{project.category}</Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{project.description}</p>
                <div className="flex gap-2">
                  {project.liveUrl && (
                    <Button size="sm" variant="outline" className="gap-1">
                      <ExternalLink className="h-3.5 w-3.5" /> Live
                    </Button>
                  )}
                  {project.repoUrl && (
                    <Button size="sm" variant="ghost" className="gap-1">
                      <GitBranch className="h-3.5 w-3.5" /> Code
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Suggested Projects */}
      <div>
        <h2 className="mb-4 text-lg font-bold">Suggested Projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {suggestedProjects.map((project) => (
            <Card key={project.title} className="transition-all hover:shadow-md">
              <CardContent className="flex items-center gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{project.description}</p>
                  <div className="mt-2 flex gap-2">
                    <Badge variant={project.difficulty === "beginner" ? "success" : project.difficulty === "intermediate" ? "warning" : "danger"}>
                      {project.difficulty}
                    </Badge>
                  </div>
                </div>
                <Button size="sm" variant="outline">Start</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
