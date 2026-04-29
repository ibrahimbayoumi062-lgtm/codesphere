"use client";

import { useState } from "react";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Zap, Trophy, Flame } from "lucide-react";

function getInitialProfile() {
  const defaults = { name: "Learner", email: "learner@example.com", xp: 250, level: 3, streak: 5 };
  if (typeof window === "undefined") return defaults;
  const userData = localStorage.getItem("codesphere-user");
  if (userData) {
    const parsed = JSON.parse(userData);
    return { ...defaults, ...parsed };
  }
  return defaults;
}

export default function ProfilePage() {
  const { t } = useLocale();
  const [user] = useState(getInitialProfile);

  const badges = [
    { name: "First Steps", icon: "🚀", description: "Complete your first lesson" },
    { name: "Quick Learner", icon: "⚡", description: "Complete 10 lessons" },
    { name: "Code Warrior", icon: "⚔️", description: "Reach 500 XP" },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-2xl font-bold">{t("profile.title")}</h1>

      {/* Profile Header */}
      <Card>
        <CardContent className="flex flex-col items-center gap-6 py-8 sm:flex-row">
          <Avatar name={user.name} size="lg" className="h-24 w-24 text-2xl" />
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-6 sm:justify-start">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500">XP</p>
                  <p className="font-bold">{user.xp}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-500">Level</p>
                  <p className="font-bold">{user.level}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="text-sm text-gray-500">Streak</p>
                  <p className="font-bold">{user.streak} days</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Level Progress */}
      <Card>
        <CardContent>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-medium">Level {user.level}</span>
            <span className="text-sm text-gray-500">{user.xp % 100}/100 XP to Level {user.level + 1}</span>
          </div>
          <ProgressBar value={(user.xp % 100)} color="purple" />
        </CardContent>
      </Card>

      {/* Badges */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-bold">{t("profile.achievements")}</h2>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {badges.map((badge) => (
              <div key={badge.name} className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <span className="text-2xl">{badge.icon}</span>
                <div>
                  <h3 className="font-medium">{badge.name}</h3>
                  <p className="text-xs text-gray-500">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
