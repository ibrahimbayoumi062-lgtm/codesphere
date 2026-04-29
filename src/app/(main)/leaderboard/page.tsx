"use client";

import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Zap } from "lucide-react";

interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  level: number;
  badges: number;
  avatar: string | null;
}

const sampleLeaderboard: LeaderboardUser[] = [
  { rank: 1, name: "Ahmed Hassan", xp: 2450, level: 25, badges: 12, avatar: null },
  { rank: 2, name: "Sarah Johnson", xp: 2100, level: 22, badges: 10, avatar: null },
  { rank: 3, name: "Mohamed Ali", xp: 1800, level: 19, badges: 8, avatar: null },
  { rank: 4, name: "Lisa Mueller", xp: 1650, level: 17, badges: 7, avatar: null },
  { rank: 5, name: "Carlos Rodriguez", xp: 1500, level: 16, badges: 6, avatar: null },
  { rank: 6, name: "Fatima Zahra", xp: 1350, level: 14, badges: 5, avatar: null },
  { rank: 7, name: "David Kim", xp: 1200, level: 13, badges: 5, avatar: null },
  { rank: 8, name: "Emma Wilson", xp: 1050, level: 11, badges: 4, avatar: null },
  { rank: 9, name: "Omar Khaled", xp: 900, level: 10, badges: 3, avatar: null },
  { rank: 10, name: "Anna Schmidt", xp: 750, level: 8, badges: 3, avatar: null },
];

export default function LeaderboardPage() {
  const { t } = useLocale();

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-orange-500" />;
    return <span className="text-sm font-bold text-gray-400">#{rank}</span>;
  };

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-2xl font-bold">{t("leaderboard.title")}</h1>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4">
        {[1, 0, 2].map((idx) => {
          const user = sampleLeaderboard[idx];
          const isFirst = idx === 0;
          return (
            <Card
              key={user.rank}
              className={`text-center ${isFirst ? "border-yellow-300 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20" : ""}`}
            >
              <CardContent className={`py-6 ${isFirst ? "py-8" : ""}`}>
                <div className="mb-3 flex justify-center">{getRankIcon(user.rank)}</div>
                <Avatar name={user.name} size={isFirst ? "lg" : "md"} className="mx-auto" />
                <h3 className="mt-3 font-semibold">{user.name}</h3>
                <div className="mt-2 flex items-center justify-center gap-1 text-blue-600">
                  <Zap className="h-4 w-4" />
                  <span className="font-bold">{user.xp} XP</span>
                </div>
                <p className="mt-1 text-xs text-gray-500">Level {user.level}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Full Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">{t("leaderboard.rank")}</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">{t("leaderboard.name")}</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">{t("leaderboard.xp")}</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">{t("leaderboard.level")}</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">{t("leaderboard.badges")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {sampleLeaderboard.map((user) => (
                <tr key={user.rank} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-6 py-4">{getRankIcon(user.rank)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <span className="font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-blue-600">{user.xp}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="info">{user.level}</Badge>
                  </td>
                  <td className="px-6 py-4">{user.badges}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
