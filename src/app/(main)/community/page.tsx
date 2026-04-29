"use client";

import { useState } from "react";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { MessageSquare, Heart, Plus, Search } from "lucide-react";

interface Post {
  id: string;
  author: string;
  avatar: string | null;
  title: string;
  content: string;
  category: string;
  likes: number;
  replies: number;
  time: string;
}

const samplePosts: Post[] = [
  {
    id: "1", author: "Ahmed Hassan", avatar: null,
    title: "How to start with Machine Learning?",
    content: "I finished the Python course and want to move to ML. Any recommendations for what to learn first?",
    category: "question", likes: 12, replies: 5, time: "2h ago",
  },
  {
    id: "2", author: "Sarah Johnson", avatar: null,
    title: "My first portfolio website",
    content: "Just completed the HTML/CSS course and built my first portfolio! Check it out and give feedback.",
    category: "project", likes: 24, replies: 8, time: "5h ago",
  },
  {
    id: "3", author: "Mohamed Ali", avatar: null,
    title: "JavaScript vs Python for beginners",
    content: "Which language should a complete beginner start with? I've heard arguments for both.",
    category: "discussion", likes: 18, replies: 15, time: "1d ago",
  },
  {
    id: "4", author: "Lisa Mueller", avatar: null,
    title: "Tips for solving C++ pointer problems",
    content: "I've been struggling with pointers in C++. Here are some tips that helped me understand them better.",
    category: "discussion", likes: 31, replies: 7, time: "2d ago",
  },
];

export default function CommunityPage() {
  const { t } = useLocale();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [showNewPost, setShowNewPost] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const categories = [
    { value: "all", label: t("courses.all") },
    { value: "discussion", label: t("community.discussions") },
    { value: "question", label: t("community.questions") },
    { value: "project", label: t("community.projects") },
  ];

  const filtered = samplePosts.filter((p) => {
    const matchesCat = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("community.title")}</h1>
        <Button onClick={() => setShowNewPost(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          {t("community.newPost")}
        </Button>
      </div>

      {/* New Post Form */}
      {showNewPost && (
        <Card>
          <CardContent className="space-y-4 pt-6">
            <Input
              label={t("community.postTitle")}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter your post title..."
            />
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("community.postContent")}
              </label>
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-800"
                rows={4}
                placeholder="Write your post..."
              />
            </div>
            <div className="flex gap-2">
              <Button size="sm">{t("community.publish")}</Button>
              <Button size="sm" variant="secondary" onClick={() => setShowNewPost(false)}>
                {t("common.cancel")}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("common.search")}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={activeCategory === cat.value ? "primary" : "secondary"}
              size="sm"
              onClick={() => setActiveCategory(cat.value)}
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filtered.map((post) => (
          <Card key={post.id} className="cursor-pointer transition-all hover:shadow-md">
            <CardContent className="flex gap-4">
              <Avatar name={post.author} />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold hover:text-blue-600">{post.title}</h3>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {post.author} &middot; {post.time}
                    </p>
                  </div>
                  <Badge variant={post.category === "question" ? "warning" : post.category === "project" ? "success" : "default"}>
                    {post.category}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2 dark:text-gray-400">
                  {post.content}
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                  <button className="flex items-center gap-1 hover:text-red-500">
                    <Heart className="h-3.5 w-3.5" />
                    {post.likes} {t("community.likes")}
                  </button>
                  <button className="flex items-center gap-1 hover:text-blue-500">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {post.replies} {t("community.replies")}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
